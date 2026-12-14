import Link from "next/link";

import ConceptShell from "./ConceptShell";
import SiteNav from "./SiteNav";
import Logo from "./Logo";
import { Lines, Reveal } from "./Reveal";
import { LEGAL_UPDATED } from "@/lib/legal";

// One layout for both legal pages (/privacy-policy, /terms). Content comes from lib/legal.js.
//
// Nothing new is invented here. It is the numbered hairline row the enquiry section's "what happens next"
// list is built from — mono index in a fixed left column, heading and prose on the right, a rule above
// each one — set on flat ink with no video behind it. A policy is the one page on this site that should
// be quiet and readable: no footage, no reveal on every paragraph, a measure capped at ~72 characters.
//
// These pages are deliberately NOT in SiteNav: the client's 15 Nov menu is the five items it lists.
// They are reached from the footer and from the consent line on the enquiry form.
export default function LegalPage({ doc, current }) {
  return (
    <ConceptShell switcher={false} letterbox={false}>
      <SiteNav current={current} />

      <main className="min-h-screen bg-ink px-[clamp(20px,4vw,56px)] pt-[clamp(110px,14vw,200px)] pb-24 text-bone">
        <div className="mx-auto max-w-[1360px]">
          <span className="font-mono text-[11px] uppercase tracking-[.14em] text-ash">Legal</span>
          <Lines lines={doc.lines} className="mt-7 text-[clamp(40px,7vw,112px)] leading-[.92] font-medium [font-stretch:122%] tracking-[-.045em]" />

          <div className="mt-[clamp(48px,6vw,88px)] grid grid-cols-1 gap-[clamp(40px,5vw,96px)] lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
            <Reveal className="flex flex-col gap-6">
              <p className="max-w-[46ch] text-base leading-[1.65] text-mist [text-wrap:pretty]">{doc.intro}</p>
              <div className="flex flex-col gap-2 border-t border-bone/15 pt-5">
                <span className="font-mono text-[10px] uppercase tracking-[.16em] text-ash">Last updated</span>
                <span className="text-[15px] text-mist">{LEGAL_UPDATED}</span>
              </div>
            </Reveal>

            <div className="flex flex-col">
              {doc.sections.map((s) => (
                <section key={s.k} className="grid grid-cols-[40px_1fr] gap-x-4 gap-y-2 border-t border-bone/15 py-[clamp(22px,2.4vw,34px)] sm:grid-cols-[56px_1fr]">
                  <span className="row-span-2 font-mono text-[11px] text-brass">{s.k}</span>
                  <h2 className="text-[clamp(19px,1.8vw,24px)] font-medium [font-stretch:112%] tracking-[-.01em]">{s.t}</h2>
                  <div className="flex flex-col gap-3.5">
                    {s.b.map((p, i) => (
                      <p key={i} className="max-w-[72ch] text-[15px] leading-[1.68] text-ash [text-wrap:pretty]">{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>

          <footer className="mt-[clamp(80px,10vw,150px)] flex flex-wrap items-end justify-between gap-x-16 gap-y-8 border-t border-bone/15 pt-9">
            <Logo tone="light" height={40} />
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-fog">
              <Link href="/">Home</Link>
              <Link href={current === "/terms" ? "/privacy-policy" : "/terms"}>
                {current === "/terms" ? "Privacy Policy" : "Terms & Conditions"}
              </Link>
              <Link href="/request-samples">Enquiries</Link>
            </div>
            <span className="basis-full font-mono text-[10px] uppercase tracking-[.08em] text-dusk">
              © 2026 SHINHO GLOBAL · Korean OEM manufacturing for your brand
            </span>
          </footer>
        </div>
      </main>
    </ConceptShell>
  );
}
