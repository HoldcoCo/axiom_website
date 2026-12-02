export interface ContactFormPayload {
  name: string;
  email: string;
  company: string;
  phone: string;
  reason: string;
  message: string;
}

export interface ContactFormResult {
  ok: boolean;
  message: string;
}

interface ContactApiBody {
  ok?: boolean;
  message?: string;
  error?: string;
}

/**
 * Submit the contact form to the server-side ERPNext proxy at /api/contact.
 * ERPNext credentials are stored in server env vars (never exposed to the browser).
 */
export async function submitContactForm(
  payload: ContactFormPayload,
): Promise<ContactFormResult> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  let responseBody: ContactApiBody = {};

  try {
    responseBody = (await response.json()) as ContactApiBody;
  } catch {
    return {
      ok: false,
      message:
        "Unable to send your message. Please try again or email info@axiomerp.co.",
    };
  }

  if (!response.ok) {
    const errorMessage =
      typeof responseBody.message === "string" &&
      responseBody.message.length > 0
        ? responseBody.message
        : typeof responseBody.error === "string" &&
            responseBody.error.length > 0
          ? responseBody.error
          : "Unable to send your message. Please try again or email info@axiomerp.co.";

    return { ok: false, message: errorMessage };
  }

  if (responseBody.ok !== true) {
    return {
      ok: false,
      message:
        typeof responseBody.message === "string" &&
        responseBody.message.length > 0
          ? responseBody.message
          : "Unable to send your message. Please try again or email info@axiomerp.co.",
    };
  }

  return {
    ok: true,
    message:
      typeof responseBody.message === "string" &&
      responseBody.message.length > 0
        ? responseBody.message
        : "Thank you for reaching out. Our team will get back to you within one business day.",
  };
}
