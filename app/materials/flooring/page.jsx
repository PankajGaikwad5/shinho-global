import ProductPage from "@/components/concepts/products/ProductPage";
import { PRODUCT_PAGES } from "@/lib/products";

const P = PRODUCT_PAGES.flooring;

export const metadata = { title: P.title, description: P.description };

// Specialist flooring — 29 Nov mail. The client's brochure, images and product information are still to
// come: until they land this page carries only sentences they have already written. See the header above
// PRODUCT_PAGES in lib/products.js for what to replace.
export default function Flooring() {
  return <ProductPage p={P} route="/materials/flooring" />;
}
