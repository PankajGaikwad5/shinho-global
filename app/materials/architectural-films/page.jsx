import ConceptShell from "@/components/concepts/shared/ConceptShell";
import SiteNav from "@/components/concepts/shared/SiteNav";
import Layers from "@/components/concepts/architectural/Layers";
import Showroom from "@/components/concepts/architectural/Showroom";
import TechnicalNote from "@/components/concepts/products/TechnicalNote";
import EnquirySection from "@/components/concepts/shared/EnquirySection";
import SiteEnquiryForm from "@/components/concepts/shared/SiteEnquiryForm";
import { FAMILIES } from "@/lib/brief";
import { RANGE, TECHNICAL, RANGE_LINKS } from "@/lib/products";

export const metadata = {
  title: "Architectural Interior Films & Top Layers — SHINHO GLOBAL",
  description: "Wood, stone, mineral and textile surfaces with protective top layers, for interior architecture and furniture.",
};

const ARCH = FAMILIES[0];
// The client menu wording for this product, so the enquiry names the category they use.
const ARCH_CATEGORY = RANGE.find((r) => r.id === "architectural").name;

// What the client asked for on this page, and only that:
//   point 6 — the layer diagram, with the two supply routes, inside this page (not a separate tab).
//   point 7 — a short Applications section in the V12 showroom spirit.
//
// It used to also carry V1's About and V1's Materials with this family's content. Both are homepage
// sections, so the page read as the homepage again with different words — the client's words were that it
// was "a duplicate of home page 1:1". They are gone. Do not add homepage sections back here: if this page
// needs something more, it should be something the client asked for.
export default function ArchitecturalFilms() {
  return (
    <ConceptShell switcher={false} letterbox={false}>
      <SiteNav current="/materials/architectural-films" />

      {/* Point 6 — the layer story opens the page. The client says "inside the page" without saying where. */}
      <Layers />

      {/* Point 7 — the V12 showroom as a short Applications section: three interior examples. */}
      <Showroom />

      {/* Point 10 asks every product page for "available technical information". This page had none.
          A statement, not a table: we have no figures for this product and the client's rule is that a
          figure belongs to the grade it came from. */}
      <TechnicalNote t={TECHNICAL} />

      <EnquirySection links={RANGE_LINKS}
        logo="light"
        form={<SiteEnquiryForm
          category={ARCH_CATEGORY}
          interests={ARCH.mats.map((m) => m.name)}
          interestLabel="Finishes of interest"
          requestPlaceholder="The interior application, the surfaces involved, and whether you need the finished film or the face film only."
        />}
      />
    </ConceptShell>
  );
}
