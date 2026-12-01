import { Reveal } from "../shared/Reveal";
import { CONTACT, FOUNDER, PLACEHOLDER } from "@/lib/company";

// The founder introduction and the company / contact details — 29 Nov mail. Both bands are the site's
// own vocabulary: a still beside prose (AboutPage section 03) and numbered hairline rows (v1/About, the
// spec table, the menu). Nothing new is drawn.
//
// THE COPY IS A PLACEHOLDER until the client sends their wording and photograph. While lib/company.js
// says PLACEHOLDER, the section says so on screen — a page the client may forward to someone must never
// let invented details read as real ones. Setting the flag to false removes every trace of the notice.
const K = "font-mono text-[11px] uppercase tracking-[.14em] text-brass";

function Notice() {
  if (!PLACEHOLDER) return null;
  return (
    <p className="mb-9 border border-dashed border-brass/50 px-5 py-3 font-mono text-[11px] leading-[1.6] tracking-[.1em] text-brass uppercase">
      Placeholder — awaiting your introduction, photograph and company details
    </p>
  );
}

export default function Founder() {
  return (
    <>
      {/* The introduction. Photograph left, words right. */}
      <section id="founder" className="bg-ink px-[clamp(20px,4vw,56px)] py-[clamp(80px,10vw,150px)] text-bone">
        <div className="mx-auto max-w-[1360px]">
          <Notice />
          <div className="grid grid-cols-1 items-start gap-[clamp(36px,5vw,80px)] lg:grid-cols-[minmax(0,.55fr)_minmax(0,1fr)]">
            <Reveal className="flex flex-col gap-3">
              {/* An empty frame, not a stock portrait: a stand-in face would be a lie about a real person. */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#1a1b1c]">
                {FOUNDER.photo
                  ? <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: `url(${FOUNDER.photo})` }} />
                  : <span className="absolute inset-0 flex items-center justify-center border border-dashed border-bone/20 font-mono text-[10px] uppercase tracking-[.16em] text-bone/35">Photograph</span>}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[.1em] text-ash">{FOUNDER.photoCaption}</span>
            </Reveal>

            <div className="flex flex-col lg:pt-[clamp(8px,2vw,32px)]">
              <span className={K}>{FOUNDER.eyebrow}</span>
              <Reveal as="p" className="mt-7 text-[clamp(28px,3.2vw,48px)] leading-[1.05] font-medium [font-stretch:116%] tracking-[-.03em]">
                {FOUNDER.name}
              </Reveal>
              <span className="mt-3 font-mono text-[11px] uppercase tracking-[.14em] text-ash">{FOUNDER.role}</span>
              {FOUNDER.paragraphs.map((t, i) => (
                <Reveal key={i} as="p" delay={0.08 * (i + 1)}
                  className="mt-[clamp(22px,2.6vw,36px)] max-w-[50ch] border-t border-bone/15 pt-7 m-body text-[17px] leading-[1.65] text-mist [text-wrap:pretty]">
                  {t}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The company details. The site's hairline rows, on bone so they read as reference rather than
          atmosphere — this is the one band on the site a visitor comes to in order to look something up. */}
      <section id="company" className="bg-bone px-[clamp(20px,4vw,56px)] py-[clamp(72px,9vw,130px)] text-[#151515]">
        <div className="mx-auto max-w-[1360px]">
          <div className="flex flex-wrap items-end justify-between gap-x-14 gap-y-6">
            <span className="font-mono text-[11px] uppercase tracking-[.14em] text-[#8a6b3a]">{CONTACT.eyebrow}</span>
            <Reveal as="p" className="text-[clamp(24px,2.6vw,38px)] leading-[1.15] font-medium [font-stretch:115%] tracking-[-.025em]">
              {CONTACT.company}
            </Reveal>
          </div>
          {/* Held to a column. Across the full 1360px the mono label and the value ended up at opposite
              edges of the screen with a metre of empty page between them, and the pair stopped reading
              as one row. */}
          <div className="mt-[clamp(32px,4vw,60px)] flex max-w-[760px] flex-col">
            {CONTACT.rows.map(([k, v], i) => (
              <Reveal key={k} delay={i * 0.06}
                className={`flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 border-t border-[rgba(21,21,21,.2)] py-5 ${i === CONTACT.rows.length - 1 ? "border-b" : ""}`}>
                <span className="font-mono text-[10px] uppercase tracking-[.16em] text-[#5d5a55]">{k}</span>
                {/* Never uppercased, and never a mailto until the client says the address is public. */}
                <span className="max-w-[560px] text-[clamp(16px,1.5vw,20px)] font-medium [font-stretch:110%]">{v}</span>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-[52ch] text-[15px] leading-[1.6] text-[#5d5a55]">{CONTACT.note}</p>
        </div>
      </section>
    </>
  );
}
