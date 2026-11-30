import { Lines, Reveal } from "../shared/Reveal";
import { DownloadPill } from "./Download";
import { samplesHref } from "@/lib/products";

// The opening of a simple product page: one picture, the eyebrow, the heading, the short explanation,
// and the two buttons the client asked for — the PDF download and the sample enquiry.
//
// This is the site's own opening band (changes/AboutPage.jsx section 01, castfilms/Hero's foot): a
// full-bleed surface, the same pair of gradients over it, type at the foot, the same two pills. The one
// difference is a still instead of footage, because no approved film exists for these products — and a
// still is also the cheapest thing to load on a phone, which the client asked us to watch.
//
// The caption names what the picture is. Client rule 3: imagery is illustrative and must never read as
// a completed customer project.
export default function ProductIntro({ p }) {
  return (
    <section id={p.id} className="relative flex min-h-[560px] flex-col justify-end overflow-hidden bg-ink text-bone" style={{ height: "100svh" }}>
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${p.hero})` }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(11,11,12,.70) 0%,rgba(11,11,12,.42) 38%,rgba(11,11,12,.95) 100%)" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 45%,rgba(0,0,0,0) 45%,rgba(0,0,0,.6) 100%)" }} />

      <div className="relative mx-auto flex w-full max-w-[1360px] flex-col gap-7 px-[clamp(20px,4vw,56px)] pb-[clamp(56px,8vh,110px)]">
        <span className="font-mono text-[11px] uppercase tracking-[.14em] text-brass">{p.eyebrow}</span>
        <Lines as="h1" lines={p.lines} className="text-[clamp(30px,7.4vw,118px)] leading-[.9] font-medium [font-stretch:122%] tracking-[-.04em]" />
        <Reveal as="p" delay={0.15} className="max-w-[760px] text-[clamp(17px,1.7vw,24px)] leading-[1.45] [font-stretch:108%] tracking-[-.01em] text-mist [text-wrap:pretty]">
          {p.intro}
        </Reveal>
        <Reveal delay={0.25} className="mt-1 flex flex-wrap items-center gap-3.5">
          {/* The sample button carries this product's category into the form (29 Nov mail). */}
          <a href={samplesHref(p.category)} className="inline-flex items-center gap-3 rounded-full bg-bone px-[30px] py-[15px] text-[15px] font-medium text-ink transition-colors duration-300 hover:bg-brass">
            Request samples <span aria-hidden="true">→</span>
          </a>
          {/* Nothing at all until the client's PDF is in lib/downloads.js — never a dead button. */}
          <DownloadPill id={p.id} />
        </Reveal>
        {p.heroCaption && (
          <span className="font-mono text-[10px] uppercase tracking-[.1em] text-bone/55">{p.heroCaption}</span>
        )}
      </div>
    </section>
  );
}
