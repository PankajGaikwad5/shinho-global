// Web3Forms delivery for the site enquiry form.
//
// The client chose Web3Forms, so a submission is POSTed from the visitor's browser straight to
// api.web3forms.com. One submission produces two emails:
//
//   1. THE ENQUIRY → the client. It goes to the inbox that owns the access key, set in the Web3Forms
//      dashboard. The destination address is never in our source or in the page, which is what the
//      client asked for; the access key is public by design (it only lets a sender post to that form).
//      `replyto` is set to the visitor, so the client can reply straight from the notification.
//
//   2. THE CONFIRMATION → the visitor. Sent by Web3Forms' own autoresponder, which looks for the field
//      named exactly `email` — that is why the field keeps that name. The autoresponder is a Web3Forms
//      PRO feature, is configured per form in their dashboard (from name, subject, intro, logo, whether
//      to quote the submission), and does NOT fire on localhost. See docs/web3forms.md.
//
// Browser-side on purpose: Web3Forms' API reference recommends it and says server-side use needs a paid
// plan plus server IP whitelisting, which a serverless host's rotating IPs cannot provide.

const ENDPOINT = "https://api.web3forms.com/submit";
const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

// Both are compile-time inlined by Next, so they are plain booleans in the bundle.
export const web3formsReady = Boolean(KEY);

// Only claim a confirmation email when the PRO autoresponder is actually switched on for this form —
// otherwise the page would promise a mail that Web3Forms never sends.
export const autoresponderOn = process.env.NEXT_PUBLIC_WEB3FORMS_AUTORESPONDER === "true";

// multipart, not JSON: it is the shape Web3Forms was built around, and it is the only one that can carry
// the optional specification file (`attachment`, also PRO).
function build(fields, file) {
  const body = new FormData();
  body.append("access_key", KEY);
  for (const [k, v] of Object.entries(fields)) {
    const value = Array.isArray(v) ? v.join(", ") : v == null ? "" : String(v).trim();
    if (value) body.append(k, value);
  }
  body.append("botcheck", "");   // Web3Forms' own spam trap: a bot that fills every field trips it.
  if (file) body.append("attachment", file, file.name);
  return body;
}

async function post(body) {
  const res = await fetch(ENDPOINT, { method: "POST", body });
  let out = null;
  try { out = await res.json(); } catch { /* non-JSON error page */ }
  const message = out?.message || out?.body?.message || "";
  return { ok: res.ok && out?.success !== false, status: res.status, message };
}

/**
 * Send one enquiry. Resolves with { attached } — `attached` is false when a file was chosen but
 * Web3Forms would not take it (attachments are PRO), so the form can say so instead of losing it.
 * Rejects with an Error whose message is safe to show the visitor.
 */
export async function sendEnquiry({ fields, file = null }) {
  if (!KEY) throw new Error("The enquiry form is not configured yet. Please try again shortly.");

  let r = await post(build(fields, file));

  // A rejected attachment must not cost us the enquiry: resend the fields alone.
  if (!r.ok && file && [400, 413, 415].includes(r.status)) {
    const retry = await post(build(fields, null));
    if (retry.ok) return { attached: false };
    r = retry;
  }

  if (!r.ok) {
    if (r.status === 429) throw new Error("Too many submissions just now. Please try again in a few minutes.");
    throw new Error(r.message || "Could not send just now. Please try again.");
  }
  return { attached: Boolean(file) };
}
