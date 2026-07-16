import type { VercelRequest, VercelResponse } from "@vercel/node";
/**
 * ESM on Vercel (package.json "type": "module") requires explicit .js
 * extensions for relative imports under NodeNext moduleResolution.
 */
import { handleContactRequest } from "../server/erpnextContact.js";

/**
 * Vercel serverless entry for contact form submissions.
 * Proxies validated payloads to ERPNext Lead/Opportunity creation.
 */
export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  try {
    if (req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }

    if (req.method !== "POST") {
      res.status(405).json({ error: "Method not allowed" });
      return;
    }

    const result = await handleContactRequest(req.body);
    res.status(result.status).json(result.body);
  } catch (error: unknown) {
    const detail =
      error instanceof Error ? error.message : "Unknown server error";
    console.error("[api/contact] Unhandled error:", detail);
    res.status(500).json({
      ok: false,
      message:
        "Unable to send your message. Please try again or email info@axiomerp.com.",
      error: "Internal server error",
    });
  }
}
