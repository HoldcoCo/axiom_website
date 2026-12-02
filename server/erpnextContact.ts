export interface ContactSubmission {
  name: string;
  email: string;
  company: string;
  phone: string;
  reason: string;
  message: string;
}

export interface ErpNextConfig {
  baseUrl: string;
  apiKey: string;
  apiSecret: string;
  leadSource: string;
  company: string;
  opportunityType: string;
}

export interface ContactApiResponse {
  ok: boolean;
  message: string;
  leadName?: string;
  opportunityName?: string;
}

export interface ContactHandlerResult {
  status: number;
  body: ContactApiResponse | { error: string };
}

interface ErpNextApiResponse {
  data?: {
    name?: string;
  };
  message?: string;
  exception?: string;
  exc_type?: string;
  _server_messages?: string;
}

interface ErpNextListResponse {
  data?: Array<{ name?: string }>;
}

interface CreateLeadResult {
  ok: boolean;
  name?: string;
  duplicateLeadName?: string;
  message?: string;
}

interface CreateOpportunityResult {
  ok: boolean;
  name?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LEAD_NAME_PATTERN = /CRM-LEAD-\d{4}-\d+/i;

/** Load ERPNext credentials from server environment variables. */
export function getErpNextConfig(): ErpNextConfig | null {
  const baseUrl = process.env.ERPNEXT_BASE_URL;
  const apiKey = process.env.ERPNEXT_API_KEY;
  const apiSecret = process.env.ERPNEXT_API_SECRET;
  const leadSource = process.env.ERPNEXT_LEAD_SOURCE ?? "Website";
  const company = process.env.ERPNEXT_COMPANY ?? "";
  const opportunityType = process.env.ERPNEXT_OPPORTUNITY_TYPE ?? "";

  if (
    typeof baseUrl !== "string" ||
    baseUrl.trim().length === 0 ||
    typeof apiKey !== "string" ||
    apiKey.trim().length === 0 ||
    typeof apiSecret !== "string" ||
    apiSecret.trim().length === 0
  ) {
    return null;
  }

  return {
    baseUrl: baseUrl.trim().replace(/\/$/, ""),
    apiKey: apiKey.trim(),
    apiSecret: apiSecret.trim(),
    leadSource: leadSource.trim(),
    company: company.trim(),
    opportunityType: opportunityType.trim(),
  };
}

/** Validate and normalize a contact form payload from the client. */
export function parseContactSubmission(
  body: unknown,
): ContactSubmission | null {
  if (typeof body !== "object" || body === null) {
    return null;
  }

  const record = body as Record<string, unknown>;

  const name = readString(record.name, 200);
  const email = readString(record.email, 254);
  const company = readString(record.company, 200);
  const reason = readString(record.reason, 100);
  const message = readString(record.message, 5000);
  const phone = readOptionalString(record.phone, 50);

  if (
    name === null ||
    email === null ||
    company === null ||
    reason === null ||
    message === null ||
    phone === null
  ) {
    return null;
  }

  if (!EMAIL_PATTERN.test(email)) {
    return null;
  }

  return { name, email, company, phone, reason, message };
}

function readString(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();

  if (trimmed.length === 0 || trimmed.length > maxLength) {
    return null;
  }

  return trimmed;
}

function readOptionalString(value: unknown, maxLength: number): string | null {
  if (value === undefined || value === null) {
    return "";
  }

  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();

  if (trimmed.length > maxLength) {
    return null;
  }

  return trimmed;
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.split(/\s+/).filter((part) => part.length > 0);
  const firstName = parts[0] ?? fullName;
  const lastName = parts.slice(1).join(" ");

  return { firstName, lastName };
}

function collectErrorTexts(responseBody: ErpNextApiResponse): string[] {
  const texts: string[] = [];

  if (typeof responseBody.message === "string") {
    texts.push(responseBody.message);
  }

  if (typeof responseBody.exception === "string") {
    texts.push(responseBody.exception);
  }

  if (typeof responseBody._server_messages === "string") {
    texts.push(responseBody._server_messages);

    try {
      const messages = JSON.parse(responseBody._server_messages) as unknown[];

      for (const entry of messages) {
        if (typeof entry === "string") {
          texts.push(entry);

          try {
            const parsedEntry = JSON.parse(entry) as { message?: string };
            if (typeof parsedEntry.message === "string") {
              texts.push(parsedEntry.message);
            }
          } catch {
            // Ignore nested JSON parse failures.
          }
        }
      }
    } catch {
      // Ignore server message JSON parse failures.
    }
  }

  return texts;
}

function extractLeadNameFromDuplicateEmailError(
  responseBody: ErpNextApiResponse,
): string | null {
  const texts = collectErrorTexts(responseBody);

  for (const text of texts) {
    const hrefMatch = text.match(/\/lead\/(CRM-LEAD-\d{4}-\d+)/i);
    if (hrefMatch && typeof hrefMatch[1] === "string") {
      return hrefMatch[1];
    }

    const nameMatch = text.match(LEAD_NAME_PATTERN);
    if (nameMatch && typeof nameMatch[0] === "string") {
      return nameMatch[0];
    }
  }

  return null;
}

function isDuplicateEmailError(responseBody: ErpNextApiResponse): boolean {
  const texts = collectErrorTexts(responseBody);
  return texts.some((text) =>
    text.toLowerCase().includes("email address must be unique"),
  );
}

function parseErpNextError(responseBody: ErpNextApiResponse): string {
  const isAuthError =
    responseBody.exc_type === "AuthenticationError" ||
    (typeof responseBody.exception === "string" &&
      responseBody.exception.includes("AuthenticationError"));

  if (isAuthError) {
    return [
      "ERPNext rejected the API credentials.",
      "Regenerate API Key + Secret on the same site as ERPNEXT_BASE_URL",
      "(User → Settings → API Access → Generate Keys), copy the full secret from the popup,",
      "update .env, and restart the dev server.",
      "If you use a separate ERPNext site (e.g. axiom.holdco.co), set ERPNEXT_BASE_URL to that URL.",
    ].join(" ");
  }

  const serverMessages = collectErrorTexts(responseBody);
  for (const message of serverMessages) {
    const stripped = message.replace(/<[^>]+>/g, "").trim();
    if (stripped.length > 0 && !stripped.startsWith("{")) {
      return stripped;
    }
  }

  if (
    typeof responseBody.message === "string" &&
    responseBody.message.length > 0
  ) {
    return responseBody.message.replace(/<[^>]+>/g, "").trim();
  }

  if (
    typeof responseBody.exception === "string" &&
    responseBody.exception.length > 0
  ) {
    return responseBody.exception;
  }

  return "ERPNext rejected the request. Please try again or email info@axiomerp.co.";
}

async function erpNextFetch(
  config: ErpNextConfig,
  path: string,
  init: RequestInit,
): Promise<Response> {
  const url = `${config.baseUrl}${path}`;
  const tokenAuth = `token ${config.apiKey}:${config.apiSecret}`;
  const basicAuth = `Basic ${Buffer.from(`${config.apiKey}:${config.apiSecret}`).toString("base64")}`;

  const response = await sendErpNextRequest(url, init, tokenAuth);

  if (response.status !== 401) {
    return response;
  }

  return sendErpNextRequest(url, init, basicAuth);
}

async function sendErpNextRequest(
  url: string,
  init: RequestInit,
  authorization: string,
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("Authorization", authorization);
  headers.set("Accept", "application/json");

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  return fetch(url, {
    ...init,
    headers,
  });
}

/** Find an existing Lead by email address. */
async function findLeadByEmail(
  config: ErpNextConfig,
  email: string,
): Promise<string | null> {
  const filters = encodeURIComponent(
    JSON.stringify([["email_id", "=", email]]),
  );
  const fields = encodeURIComponent(JSON.stringify(["name"]));
  const response = await erpNextFetch(
    config,
    `/api/resource/Lead?filters=${filters}&fields=${fields}&limit_page_length=1`,
    { method: "GET" },
  );

  if (!response.ok) {
    return null;
  }

  const body = (await response.json()) as ErpNextListResponse;
  const leadName = body.data?.[0]?.name;

  return typeof leadName === "string" && leadName.length > 0 ? leadName : null;
}

/** Resolve the ERPNext company used when creating Opportunities. */
async function resolveCompanyName(
  config: ErpNextConfig,
): Promise<string | null> {
  if (config.company.length > 0) {
    return config.company;
  }

  const fields = encodeURIComponent(JSON.stringify(["name"]));
  const response = await erpNextFetch(
    config,
    `/api/resource/Company?fields=${fields}&limit_page_length=1`,
    { method: "GET" },
  );

  if (!response.ok) {
    return null;
  }

  const body = (await response.json()) as ErpNextListResponse;
  const companyName = body.data?.[0]?.name;

  return typeof companyName === "string" && companyName.length > 0
    ? companyName
    : null;
}

/** Create a new Lead in ERPNext. */
async function createLead(
  config: ErpNextConfig,
  payload: ContactSubmission,
): Promise<CreateLeadResult> {
  const { firstName, lastName } = splitName(payload.name);

  const response = await erpNextFetch(config, "/api/resource/Lead", {
    method: "POST",
    body: JSON.stringify({
      lead_name: payload.name,
      first_name: firstName,
      last_name: lastName,
      email_id: payload.email,
      company_name: payload.company,
      mobile_no: payload.phone.length > 0 ? payload.phone : undefined,
      source: config.leadSource,
      request_type: payload.reason,
    }),
  });

  const body = (await response.json()) as ErpNextApiResponse;

  if (!response.ok) {
    if (isDuplicateEmailError(body)) {
      const duplicateLeadName = extractLeadNameFromDuplicateEmailError(body);
      if (duplicateLeadName !== null) {
        return { ok: true, name: duplicateLeadName };
      }
    }

    return {
      ok: false,
      message: parseErpNextError(body),
    };
  }

  const leadName = body.data?.name;

  if (typeof leadName !== "string" || leadName.length === 0) {
    return {
      ok: false,
      message: "Lead was not created in ERPNext. Please try again.",
    };
  }

  return { ok: true, name: leadName };
}

/** Create an Opportunity linked to an existing Lead. */
async function createOpportunity(
  config: ErpNextConfig,
  leadName: string,
  payload: ContactSubmission,
  companyName: string,
): Promise<CreateOpportunityResult> {
  const opportunityPayload: Record<string, string> = {
    naming_series: "CRM-OPP-.YYYY.-",
    opportunity_from: "Lead",
    party_name: leadName,
    status: "Open",
    company: companyName,
    contact_email: payload.email,
    customer_name: payload.company,
  };

  if (payload.phone.length > 0) {
    opportunityPayload.contact_mobile = payload.phone;
  }

  if (config.opportunityType.length > 0) {
    opportunityPayload.opportunity_type = config.opportunityType;
  }

  const response = await erpNextFetch(config, "/api/resource/Opportunity", {
    method: "POST",
    body: JSON.stringify(opportunityPayload),
  });

  const body = (await response.json()) as ErpNextApiResponse;

  if (!response.ok) {
    return {
      ok: false,
      message: parseErpNextError(body),
    };
  }

  const opportunityName = body.data?.name;

  if (typeof opportunityName !== "string" || opportunityName.length === 0) {
    return {
      ok: false,
      message: "Opportunity was not created in ERPNext. Please try again.",
    };
  }

  return { ok: true, name: opportunityName };
}

/** Attach the inquiry details as a comment on the Lead. */
async function addLeadComment(
  config: ErpNextConfig,
  leadName: string,
  payload: ContactSubmission,
  opportunityName: string,
): Promise<void> {
  const commentContent = [
    `Inquiry type: ${payload.reason}`,
    `Opportunity: ${opportunityName}`,
    "",
    payload.message,
  ].join("\n");

  const commentParams = new URLSearchParams({
    reference_doctype: "Lead",
    reference_name: leadName,
    content: commentContent,
    comment_email: payload.email,
  });

  await erpNextFetch(config, "/api/method/frappe.desk.form.utils.add_comment", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: commentParams.toString(),
  });
}

/**
 * First submission: create Lead + Opportunity.
 * Repeat submission with same email: reuse Lead and create a new Opportunity only.
 */
export async function submitContactToErpNext(
  payload: ContactSubmission,
  config: ErpNextConfig,
): Promise<ContactHandlerResult> {
  const companyName = await resolveCompanyName(config);

  if (companyName === null) {
    return {
      status: 500,
      body: {
        ok: false,
        message:
          "ERPNext company is not configured. Set ERPNEXT_COMPANY in your environment.",
      },
    };
  }

  let leadName = await findLeadByEmail(config, payload.email);
  const isReturningContact = leadName !== null;

  if (leadName === null) {
    const leadResult = await createLead(config, payload);

    if (!leadResult.ok || typeof leadResult.name !== "string") {
      return {
        status: 502,
        body: {
          ok: false,
          message:
            leadResult.message ??
            "Lead was not created in ERPNext. Please try again.",
        },
      };
    }

    leadName = leadResult.name;
  }

  const opportunityResult = await createOpportunity(
    config,
    leadName,
    payload,
    companyName,
  );

  if (!opportunityResult.ok || typeof opportunityResult.name !== "string") {
    return {
      status: 502,
      body: {
        ok: false,
        message:
          opportunityResult.message ??
          "Opportunity was not created in ERPNext. Please try again.",
      },
    };
  }

  await addLeadComment(config, leadName, payload, opportunityResult.name);

  return {
    status: 200,
    body: {
      ok: true,
      leadName,
      opportunityName: opportunityResult.name,
      message: isReturningContact
        ? "Thank you for your follow-up inquiry. Our team will get back to you within one business day."
        : "Thank you for reaching out. Our team will get back to you within one business day.",
    },
  };
}

/** Shared handler for Vercel and local Vite dev middleware. */
export async function handleContactRequest(
  body: unknown,
): Promise<ContactHandlerResult> {
  const config = getErpNextConfig();

  if (config === null) {
    return {
      status: 500,
      body: {
        ok: false,
        message:
          "Contact form is not configured. Set ERPNEXT_BASE_URL, ERPNEXT_API_KEY, and ERPNEXT_API_SECRET.",
      },
    };
  }

  const payload = parseContactSubmission(body);

  if (payload === null) {
    return {
      status: 400,
      body: {
        ok: false,
        message: "Please fill in all required fields with valid values.",
      },
    };
  }

  return submitContactToErpNext(payload, config);
}
