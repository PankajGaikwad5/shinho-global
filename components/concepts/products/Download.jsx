import { downloadFor, NO_DOWNLOAD } from "@/lib/downloads";

// The download for a product, in the two shapes the site already uses.
//
// The band is the cast-film page's own download row (castfilms/Enquiry.jsx): a hairline band, the
// document named on the left, the site's one pill on the right. Nothing new is drawn here.
//
// A product with no file yet renders the honest line instead of a dead button — the client's point 13.

export function DownloadBand({ id, className = "" }) {
  const d = downloadFor(id);
  if (!d) {
    return (
      <p className={`border-t border-b border-bone/15 py-6 text-[15px] leading-[1.6] text-ash ${className}`}>{NO_DOWNLOAD}</p>
    );
  }
  return (
    <a href={d.file} download
      className={`group flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 border-t border-b border-bone/15 py-6 transition-colors duration-500 hover:border-bone/40 ${className}`}>
      <span className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <span className="text-[clamp(24px,2.4vw,34px)] font-medium [font-stretch:115%] tracking-[-.02em] transition-transform duration-500 ease-cine group-hover:translate-x-3">{d.title}</span>
        <span className="font-mono text-[11px] uppercase tracking-[.14em] text-ash">{d.meta}</span>
      </span>
      <span className="inline-flex items-center gap-3 rounded-full bg-bone px-7 py-3.5 text-[15px] font-medium text-ink transition-colors duration-300 group-hover:bg-brass">
        Download PDF
        <span aria-hidden="true" className="transition-transform duration-500 ease-cine group-hover:translate-y-1">↓</span>
      </span>
    </a>
  );
}

// The pill, for the row of buttons at the top of a page. Renders nothing while there is no file.
export function DownloadPill({ id }) {
  const d = downloadFor(id);
  if (!d) return null;
  return (
    <a href={d.file} download
      className="inline-flex items-center gap-3 rounded-full border border-bone/30 px-[30px] py-[15px] text-[15px] font-medium text-bone transition-colors duration-300 hover:border-bone/70">
      Download PDF <span aria-hidden="true">↓</span>
    </a>
  );
}
