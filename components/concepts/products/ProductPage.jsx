import ConceptShell from "../shared/ConceptShell";
import SiteNav from "../shared/SiteNav";
import About from "../v1/About";
import EnquirySection from "../shared/EnquirySection";
import SiteEnquiryForm from "../shared/SiteEnquiryForm";
import ProductIntro from "./ProductIntro";
import TechnicalNote from "./TechnicalNote";
import { DownloadBand } from "./Download";
import { RANGE_LINKS, TECHNICAL } from "@/lib/products";

// A SIMPLE PRODUCT PAGE, from content alone. 29 Nov mail: "their own simple pages using the existing
// design, with pictures, a short explanation, a PDF download and a sample enquiry button."
//
// Nothing here is a new treatment. Every band is a component the site already uses:
//   ProductIntro      the opening band About and the cast page open with — picture, heading, buttons
//   v1/About          the parallax frame, the statement, hairline rows and the drifting material reel
//   TechnicalNote     the client's rule that a figure belongs to the grade it came from
//   EnquirySection    the same closing enquiry every real page ends on
//
// It takes one entry from PRODUCT_PAGES in lib/products.js and nothing else, so a new product page is a
// content entry plus a four-line route file. Do not fork this per product.
export default function ProductPage({ p, route }) {
  return (
    <ConceptShell switcher={false} letterbox={false}>
      <SiteNav current={route} />

      <ProductIntro p={p} />

      {/* Pictures and the explanation, in V1's own section. */}
      <About
        id={`${p.id}-detail`}
        eyebrow={p.name}
        statement={p.statement}
        rows={p.rows}
        frameImg={p.frame}
        inset={null}
        caption={p.frameCaption}
        strip={p.strip}
        note={p.note}
      />

      {/* The specification statement, with this product's download sitting under it. */}
      <TechnicalNote t={TECHNICAL}>
        <DownloadBand id={p.id} />
      </TechnicalNote>

      <EnquirySection
        links={RANGE_LINKS}
        logo="light"
        form={<SiteEnquiryForm
          category={p.category}
          interests={p.strip.map((s) => s.label)}
          interestLabel="Finishes of interest"
          subjectLabel={`${p.name} enquiry`}
          requestPlaceholder="The application, the volumes you are planning, and whether you would like samples or a quotation."
        />}
      />
    </ConceptShell>
  );
}
