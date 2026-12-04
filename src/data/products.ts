// Clean version: no sample items. The shop is hidden (SHOW_SHOP = false in src/config.ts).
// The types are kept so the shared components still compile.

export interface Category {
  slug: string;
  name: string;
  /** Key of the icon used in the Shop section */
  icon: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  description: string;
  priceUgx: number;
  compareAtUgx: number | null;
  stock: number;
  featured: boolean;
}

export const CATEGORIES: Category[] = [];

export const PRODUCTS: Product[] = [];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
