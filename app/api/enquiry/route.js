// Superseded by Web3Forms (lib/web3forms.js, components/concepts/shared/SiteEnquiryForm.jsx).
//
// The client chose Web3Forms, so the form now POSTs from the browser straight to api.web3forms.com:
// the enquiry reaches the inbox that owns the access key and Web3Forms' autoresponder confirms to the
// visitor. Nothing in the app posts here any more.
//
// This handler is kept, and answers 410, only so a stale cached bundle fails loudly instead of dropping
// an enquiry silently — which is what the old stub did. Do NOT route the form back here: Web3Forms' own
// API reference says server-side use needs a paid plan plus server IP whitelisting, which a serverless
// host's rotating IPs cannot give, and their autoresponder does not fire for localhost origins.

export async function POST() {
  return Response.json(
    { ok: false, error: "This endpoint has been replaced. Please reload the page and send the form again." },
    { status: 410 },
  );
}
