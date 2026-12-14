"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { autoresponderOn, sendEnquiry } from "@/lib/web3forms";
import { LEGAL_UPDATED } from "@/lib/legal";

// The enquiry form for the real site. One form, used by every page and by /request-samples.
//
// Fields are the client's 15 Nov brief: name, company, business email and the request. Quantity and the
// specification upload are optional, and `interests` adds an optional row of whatever the page is about.
// The long concept form (shared/EnquiryForm.jsx) also asked for role, markets and annual volume; the brief
// asks for a short form. That form stays where it is for the frozen concept pages — do not point the real
// pages back at it.
//
// DELIVERY: Web3Forms, via lib/web3forms.js — the enquiry to the client, a confirmation to the visitor.
// Read that file before changing anything here. It must never be a mailto: — that puts the destination
// address back in the page source, which the client asked us not to do. Web3Forms keeps the address in
// their dashboard, so only the (deliberately public) access key is in the bundle.
//
// The email field must stay named `email`: that is the field Web3Forms' autoresponder reads to find the
// visitor. The interest row is sent under its own label so the notification reads as a sentence.
//
// THE LOOK IS V1'S, and only V1's. The form is a stack of hairline rows: a mono micro-label in a fixed
// left column, the answer in large type on the right, a rule under each one that goes brass while the row
// has focus. That is the same row the menu, the About list and the supply-route list are built from.
// Interests are "+ name" / "— name" text toggles, exactly as Layers.jsx marks its two routes.
//
// What this replaced, and why — the client called it AI slop and he was right:
//   · numbered "01 Who you are / 02 What you need" group headings — form-wizard furniture, not V1.
//   · rounded pill chips — a component from nowhere; V1 has no pills except its one button.
//   · a translucent bordered card with backdrop-blur floating over the section's video, which left every
//     field sitting on moving city lights and unreadable. The form now sits on its own ground.
//
// No <fieldset>/<legend> anywhere: Preflight is off site-wide (to keep /original exact) and the .concept
// reset does not cover them, so the browser's own groove border and notched legend draw a box round the
// group. Use a div with role="group" instead.

const ROW = "grid grid-cols-1 gap-x-8 gap-y-2 border-t border-bone/15 py-4 sm:py-6 transition-colors duration-300 focus-within:border-brass sm:grid-cols-[150px_1fr] sm:items-baseline";
const KEY = "font-mono text-[10px] uppercase tracking-[.16em] text-ash";
const INPUT = "w-full border-0 bg-transparent p-0 m-lead text-[clamp(18px,1.6vw,22px)] [font-family:inherit] font-medium [font-stretch:112%] text-bone outline-none placeholder:font-normal placeholder:[font-stretch:100%] placeholder:text-bone/20";

function Row({ k, hint, children }) {
  return (
    <label className={ROW}>
      <span className={KEY}>{k}{hint && <span className="normal-case tracking-normal text-dusk"> ({hint})</span>}</span>
      {children}
    </label>
  );
}

export default function SiteEnquiryForm({
  interests = [],
  interestLabel = "Materials",
  subjectLabel = "Website enquiry",
  requestPlaceholder = "The application, the performance you need, and whether you would like samples or a quotation.",
  // 29 Nov mail: "Each sample button should carry the relevant product category into the enquiry form."
  // A product page passes its own category; /request-samples takes it from ?category= so a sample
  // button anywhere on the site lands on a form that already knows what it is about. It is shown to the
  // visitor (never a hidden field they cannot see) and sent with the enquiry.
  category = null,
}) {
  const pathname = usePathname();
  const [picked, setPicked] = useState([]);
  const [agreed, setAgreed] = useState(false);
  const [state, setState] = useState("idle");   // idle | sending | sent | error
  const [error, setError] = useState("");
  const [sent, setSent] = useState({ email: "", attached: true });

  const toggle = (name) => setPicked((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name]));

  const onSubmit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const company = String(f.get("company") || "").trim();
    const email = String(f.get("email") || "").trim();
    const spec = f.get("spec");
    const file = spec instanceof File && spec.size > 0 ? spec : null;

    setState("sending"); setError("");
    try {
      const out = await sendEnquiry({
        file,
        fields: {
          // Reserved Web3Forms names.
          subject: [category || subjectLabel, company].filter(Boolean).join(" — "),
          from_name: "Shinho Global website",
          replyto: email,
          // The enquiry. `email` keeps its name so the autoresponder can find the visitor.
          name: f.get("name"),
          company,
          email,
          request: f.get("request"),
          quantity: f.get("quantity"),
          // The category first, so the notification reads as "Furniture Films — the following codes".
          ...(category ? { "Product category": category } : null),
          codes: f.get("codes"),
          [interestLabel]: picked,
          page: pathname,
          // A record of the tick, in the notification itself.
          consent: `Agreed to the Terms & Conditions and Privacy Policy (version of ${LEGAL_UPDATED})`,
        },
      });
      setSent({ email, attached: out.attached || !file });
      setState("sent");
    } catch (err) {
      setError(err?.message || "Could not send just now. Please try again."); setState("error");
    }
  };

  if (state === "sent") {
    return (
      <div className="flex min-h-[340px] flex-col justify-center gap-6">
        <span className="font-mono text-[11px] uppercase tracking-[.16em] text-brass">Enquiry received</span>
        <p className="max-w-[22ch] m-head text-[clamp(30px,3.6vw,56px)] leading-[1.02] font-medium [font-stretch:115%] tracking-[-.03em] text-bone">
          Thank you. A specialist will come back to you.
        </p>
        {/* Only promised when the Web3Forms autoresponder is switched on for this form. */}
        {autoresponderOn && sent.email && (
          <p className="max-w-[40ch] text-[14px] leading-[1.6] text-ash">
            A confirmation is on its way to <span className="text-mist">{sent.email}</span>. If it does not
            arrive, please check your junk folder.
          </p>
        )}
        {!sent.attached && (
          <p className="max-w-[40ch] text-[14px] leading-[1.6] text-ash">
            Your enquiry was sent, but the specification file could not be attached — we will ask for it in
            our reply.
          </p>
        )}
      </div>
    );
  }

  return (
    // Every row draws its own top rule. The first one is dropped: inside the panel it doubles the
    // panel border and the two together read as a cut.
    <form onSubmit={onSubmit} className="flex flex-col [&>:first-child]:border-t-0">
      {/* What the sample button carried in. A row like every other, so the visitor can see what the
          enquiry is about before they send it — and so it is never a hidden field. */}
      {category && (
        <div className={ROW}>
          <span className={KEY}>Product</span>
          <span className="m-lead text-[clamp(18px,1.6vw,22px)] font-medium [font-stretch:112%] text-brass">{category}</span>
        </div>
      )}
      <Row k="Name"><input required name="name" autoComplete="name" className={INPUT} /></Row>
      <Row k="Company"><input required name="company" autoComplete="organization" className={INPUT} /></Row>
      <Row k="Email"><input required type="email" name="email" autoComplete="email" className={INPUT} /></Row>

      {interests.length > 0 && (
        <div className={ROW}>
          <span className={KEY} id="enq-int">{interestLabel}<span className="normal-case tracking-normal text-dusk"> (optional)</span></span>
          {/* Text toggles with the +/— marker the supply-route rows use — not pills. */}
          <div role="group" aria-labelledby="enq-int" className="flex flex-wrap gap-x-7 gap-y-3">
            {interests.map((n) => {
              const on = picked.includes(n);
              return (
                <button key={n} type="button" aria-pressed={on} onClick={() => toggle(n)}
                  className="group flex items-baseline gap-2.5 text-left text-[clamp(15px,1.3vw,18px)] [font-stretch:110%] transition-colors duration-300"
                  style={{ color: on ? "var(--color-brass)" : "rgba(242,239,233,.72)" }}>
                  <span className="font-mono text-[11px] text-brass">{on ? "—" : "+"}</span>
                  <span className="transition-transform duration-500 ease-cine group-hover:translate-x-1">{n}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <Row k="Request">
        <textarea required name="request" rows={3} placeholder={requestPlaceholder} className={`${INPUT} resize-none leading-[1.45]`} />
      </Row>
      {/* 29 Nov mail: "with space for customers to enter design codes." The catalogue page already tells
          people to send the codes they like; until now there was nowhere to put them and they had to go
          in the request box. A textarea, not an input: a shortlist is usually several codes. */}
      <Row k="Design codes" hint="optional">
        <textarea name="codes" rows={2} placeholder="The codes you would like, from the catalogue or the samples" className={`${INPUT} resize-none leading-[1.45]`} />
      </Row>
      <Row k="Quantity" hint="optional">
        <input name="quantity" placeholder="If you already know it" className={INPUT} />
      </Row>
      <Row k="Specification" hint="optional">
        <input type="file" name="spec"
          className="w-full border-0 bg-transparent p-0 text-[13px] [font-family:inherit] text-ash outline-none file:mr-4 file:border-0 file:bg-bone/10 file:px-4 file:py-2 file:text-[11px] file:[font-family:inherit] file:tracking-[.14em] file:text-bone file:uppercase" />
      </Row>

      {/* Consent. A required tick, not fine print: the enquiry carries a `consent` field so the
          notification records that it was given, with the version date from lib/legal.js. Native
          checkbox — Preflight is off site-wide, so it draws itself; accent-color is the only styling,
          and it is the brass the rest of the form uses. */}
      <div className="flex items-start gap-3.5 border-t border-bone/15 py-5">
        <input required type="checkbox" name="consent" id="enq-consent" checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-[3px] h-[15px] w-[15px] shrink-0 cursor-pointer"
          style={{ accentColor: "var(--color-brass)" }} />
        <label htmlFor="enq-consent" className="max-w-[56ch] cursor-pointer text-[13px] leading-[1.6] text-ash">
          I have read the{" "}
          <Link href="/privacy-policy" className="text-mist underline decoration-bone/30 underline-offset-[3px] transition-colors duration-300 hover:text-brass hover:decoration-brass">Privacy Policy</Link>
          {" "}and agree to the{" "}
          <Link href="/terms" className="text-mist underline decoration-bone/30 underline-offset-[3px] transition-colors duration-300 hover:text-brass hover:decoration-brass">Terms &amp; Conditions</Link>.
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-bone/15 pt-8">
        <span className="max-w-[34ch] text-[13px] leading-[1.6] text-ash" role={state === "error" ? "alert" : undefined}>
          {state === "error" ? <span className="text-[#d4473a]">{error}</span> : "Your details are used only to respond to this enquiry."}
        </span>
        <button type="submit" disabled={state === "sending"}
          className="group inline-flex items-center gap-4 rounded-full bg-bone px-8 py-4 text-[15px] font-medium text-ink transition-colors duration-300 hover:bg-brass disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send enquiry"}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </div>
    </form>
  );
}
