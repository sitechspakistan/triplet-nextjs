// Server-only: the link with n8n, which keeps the Google Sheet of Christmas and New Year video leads
// and asks us to email each video a few minutes later (the "Christmas Gift leads" workflow).
import { createHash, timingSafeEqual } from "node:crypto";

const setting = (key) => (process.env[key] ?? "").trim();

/** Both sides send the shared N8N_SECRET in this header. */
const SECRET_HEADER = "x-santa-secret";

export const automationReady = () => Boolean(setting("N8N_WEBHOOK_URL") && setting("N8N_SECRET"));

/** Hands a lead to n8n. Throws when n8n doesn't accept it. */
export async function sendToN8n(lead) {
  const res = await fetch(setting("N8N_WEBHOOK_URL"), {
    method: "POST",
    headers: { "content-type": "application/json", [SECRET_HEADER]: setting("N8N_SECRET") },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`n8n answered with ${res.status}.`);
}

/** Whether a request carries our secret, so comes from our n8n. */
export function isFromN8n(request) {
  const secret = setting("N8N_SECRET");
  const hash = (value) => createHash("sha256").update(value).digest();
  return Boolean(secret) && timingSafeEqual(hash(request.headers.get(SECRET_HEADER) ?? ""), hash(secret));
}
