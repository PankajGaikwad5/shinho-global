import ProductPage from "@/components/concepts/products/ProductPage";
import { PRODUCT_PAGES } from "@/lib/products";

const P = PRODUCT_PAGES["furniture-foils"];

export const metadata = { title: P.title, description: P.description };

// Furniture films — 29 Nov mail. Everything on the page comes from PRODUCT_PAGES in lib/products.js and
// the download from lib/downloads.js; read the headers of both before changing anything here.
export default function FurnitureFilms() {
  return <ProductPage p={P} route="/materials/furniture-films" />;
}
