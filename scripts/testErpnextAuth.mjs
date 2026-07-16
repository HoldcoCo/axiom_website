import { loadEnv } from "vite";

const env = loadEnv("development", process.cwd(), "");
const baseUrl = env.ERPNEXT_BASE_URL?.replace(/\/$/, "");
const apiKey = env.ERPNEXT_API_KEY;
const apiSecret = env.ERPNEXT_API_SECRET;

if (!baseUrl || !apiKey || !apiSecret) {
  console.error("Missing ERPNEXT_BASE_URL, ERPNEXT_API_KEY, or ERPNEXT_API_SECRET in .env");
  process.exit(1);
}

async function testAuth(label, url, authorization) {
  const response = await fetch(`${url}/api/method/frappe.auth.get_logged_user`, {
    headers: {
      Authorization: authorization,
      Accept: "application/json",
    },
  });

  const body = await response.text();
  console.log(`\n${label}`);
  console.log(`  URL: ${url}`);
  console.log(`  Status: ${response.status}`);

  if (response.ok) {
    console.log(`  Result: ${body}`);
    return true;
  }

  if (body.includes("AuthenticationError")) {
    console.log("  Result: AuthenticationError (invalid API key/secret for this site)");
  } else {
    console.log(`  Result: ${body.slice(0, 160)}`);
  }

  return false;
}

console.log("ERPNext auth diagnostic");
console.log(`Configured base URL: ${baseUrl}`);
console.log(`API key length: ${apiKey.length}`);
console.log(`API secret length: ${apiSecret.length}`);

const tokenAuth = `token ${apiKey}:${apiSecret}`;
const basicAuth = `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`;

const hosts = Array.from(
  new Set([baseUrl, "https://axiom.holdco.co", "https://holdco.co"]),
);

let success = false;

for (const host of hosts) {
  try {
    const ping = await fetch(`${host}/api/method/ping`);
    if (!ping.ok) {
      console.log(`\nSkipping ${host} (ping failed: ${ping.status})`);
      continue;
    }

    if (await testAuth("Token auth", host, tokenAuth)) {
      success = true;
      break;
    }

    if (await testAuth("Basic auth", host, basicAuth)) {
      success = true;
      if (host !== baseUrl) {
        console.log(`\nAuth works on ${host} but ERPNEXT_BASE_URL is ${baseUrl}.`);
        console.log("Update ERPNEXT_BASE_URL in .env to match the working site.");
      }
      break;
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.log(`\nSkipping ${host} (${message})`);
  }
}

if (!success) {
  console.log("\nNo working auth found.");
  console.log("Next steps:");
  console.log("1. Log into ERPNext in your browser and copy the exact site URL.");
  console.log("2. Open the API user → Settings → API Access → Generate Keys.");
  console.log("3. Copy the FULL API Secret from the popup (shown only once).");
  console.log("4. Update .env and run: pnpm run test:erpnext-auth");
  process.exit(1);
}

console.log("\nAuth OK. Contact form should work with the matching ERPNEXT_BASE_URL.");
