import { products, type CategoryTone, type PlaceholderMotif, type Product, type ProductImage } from "./catalog";

export type { CategoryTone, PlaceholderMotif, Product, ProductImage };

/** Sample items shown on the /styleguide preview card grid. */
export const styleguideSampleProducts: Product[] = products.slice(0, 3);
