// EVERY DOWNLOAD THE SITE OFFERS, IN ONE PLACE.
//
// The client's 29 November mail lists one document per product:
//   Furniture films        a furniture-film PDF                       NOT SUPPLIED YET
//   Architectural films    the ECOTURE catalogue                      NOT SUPPLIED YET
//   Cast films             the CFTECH presentation, once the website version is agreed
//                          (today we serve the cleaned deck we already have)
//   Flooring               brochure, images and product information   NOT SUPPLIED YET
//
// HOW TO ADD ONE WHEN IT ARRIVES — this is the whole job:
//   1. Read the PDF first. Rule 1 of the client's brief: no supplier names, no customer names, no logos,
//      no identifying product codes — in the text, in the file name, or in the document metadata. The
//      cast deck had to be cleaned before it could be published (HANDOFF-SITE §18).
//   2. Put the cleaned file in `public/` with a neutral name: SHINHO_GLOBAL_<Product>.pdf
//   3. Fill `file`, `title` and `meta` below. Nothing else changes: every download button, the catalogue
//      list and the product pages read this file, and a product with `file: null` simply shows no button.
//   4. Keep the SOURCE file out of `public/` — it belongs in `reference/`, which is not served.
//
// `meta` is shown next to the button and must describe the actual document, so nobody downloads a
// cast-film deck expecting the furniture foils.
export const DOWNLOADS = {
  architectural: {
    file: null,
    title: "ECOTURE catalogue",
    meta: "PDF",
  },
  "furniture-foils": {
    file: null,
    title: "Furniture films",
    meta: "PDF",
  },
  cast: {
    file: "/SHINHO_GLOBAL_Cast_Films.pdf",
    title: "Cast films — product overview",
    meta: "PDF · 15 pages",
  },
  flooring: {
    file: null,
    title: "Flooring brochure",
    meta: "PDF",
  },
  custom: {
    file: null,
    title: "Custom finishes",
    meta: "PDF",
  },
};

// The download for a product, or null while the client has not supplied it. Callers render nothing
// rather than a dead button — point 13 of the 15 Nov brief: no placeholder links.
export const downloadFor = (id) => {
  const d = DOWNLOADS[id];
  return d && d.file ? d : null;
};

// What a page says in place of the button while the document is still to come. Honest, and it points at
// the route that does work.
export const NO_DOWNLOAD = "Product documentation is sent with the samples.";
