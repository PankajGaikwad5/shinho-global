# Enquiry form delivery — Web3Forms

One form serves the whole site: `components/concepts/shared/SiteEnquiryForm.jsx`, used by the homepage
sections, `/materials/architectural-films`, `/oem-partnerships`, `/cast-films`, `/changes/*` and
`/changes/request-samples`. Delivery lives in `lib/web3forms.js`. Nothing else sends mail.

## What one submission produces

| Email | To | Sent by | Needs |
|---|---|---|---|
| The enquiry | the inbox that owns the access key | Web3Forms notification | nothing (works on the free plan) |
| The confirmation | the visitor | Web3Forms **autoresponder** | **PRO plan + switched on in the dashboard** |

The client's address is never in our code or in the page: Web3Forms holds it against the access key.
The access key is public by design — it only permits posting to this one form. `replyto` is set to the
visitor, so the client replies straight from the notification.

## Fields we send

Reserved Web3Forms names: `access_key`, `subject` (`"<label> — <company>"`), `from_name`
(`"Shinho Global website"`), `replyto`, `botcheck` (their hidden spam trap, always submitted empty),
and `attachment` when a specification file was chosen.

Enquiry fields, forwarded to the email under these labels: `name`, `company`, `email`, `request`,
`quantity`, the page's interest row (`Materials` / `Films of interest`) and `page` (the path it was
sent from). **`email` must keep that exact name** — it is the field the autoresponder reads to find the
visitor, and it is also what Web3Forms uses as the default reply-to.

## Setup checklist (Web3Forms dashboard, https://app.web3forms.com)

1. The form that owns key `NEXT_PUBLIC_WEB3FORMS_KEY` must be set to deliver to the client's inbox
   (hadley@shinho-global.com until another inbox is tested). Confirm that address there, not in code.
2. **Subscribe to PRO** — required for the visitor confirmation, and also for file attachments.
3. Form Settings → **Autoresponder**: switch on and fill in From Name (Shinho Global), subject, intro
   text, logo URL (https, PNG), and "show a copy of their submission".
4. Set `NEXT_PUBLIC_WEB3FORMS_AUTORESPONDER=true` in the deploy environment. Until that is `true` the
   success screen does not promise a confirmation email, so the page never claims a mail nobody sent.
5. Add the production domain in the Web3Forms dashboard if domain restriction is used.

## Gotchas

- **The autoresponder does not fire on localhost or on some preview environments.** Confirmation can
  only be tested on the production domain. The client notification does work locally.
- **Attachments are PRO.** If Web3Forms refuses the file (400/413/415) the helper resends the fields
  alone, and the success screen tells the visitor the file could not be attached — the enquiry is never
  lost to a rejected upload.
- **Browser-side on purpose.** Web3Forms' API reference says server-side use needs a paid plan plus
  server IP whitelisting, which a serverless host's rotating IPs cannot give. Do not move the POST into
  a route handler.
- `app/api/enquiry/route.js` is superseded and answers `410`. It only exists so a stale cached bundle
  fails loudly instead of dropping an enquiry.
- Rate limiting is Web3Forms' own; a `429` is shown to the visitor as "try again in a few minutes".

## Pre-launch test

On the production domain, send one enquiry from desktop and one from a phone, with and without a file.
Check: the client's inbox has the enquiry with the right subject and a working reply-to; the visitor's
inbox (use a real address) has the confirmation; the junk folder if either is missing.
