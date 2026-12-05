// Example catalogue shown on the shop section. These are placeholder items and prices
// (UGX) for preview only. Replace them with the real China Town stock when ready.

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

export const CATEGORIES: Category[] = [
  { slug: "electronics", name: "Electronics", icon: "Smartphone" },
  { slug: "fashion", name: "Fashion", icon: "Shirt" },
  { slug: "home-kitchen", name: "Home & Kitchen", icon: "CookingPot" },
  { slug: "beauty", name: "Beauty", icon: "Sparkles" },
  { slug: "accessories", name: "Accessories", icon: "Watch" },
  { slug: "kids-toys", name: "Kids & Toys", icon: "Baby" },
];

export const PRODUCTS: Product[] = [
  {
    slug: "wireless-earbuds-pro",
    name: "Wireless Earbuds Pro",
    category: "electronics",
    description: "True wireless earbuds with clear calls, deep bass and a pocket charging case. 24 hours of total playback.",
    priceUgx: 85000,
    compareAtUgx: 110000,
    stock: 40,
    featured: true,
  },
  {
    slug: "smart-watch-s5",
    name: "Smart Watch S5",
    category: "electronics",
    description: "Fitness tracking, heart-rate monitor, message alerts and a bright AMOLED screen. Water resistant.",
    priceUgx: 120000,
    compareAtUgx: 150000,
    stock: 25,
    featured: true,
  },
  {
    slug: "canvas-sneakers-red",
    name: "Canvas Sneakers, Red Accent",
    category: "fashion",
    description: "Lightweight everyday sneakers with a cushioned sole and red heel detail. Sizes 38 to 45.",
    priceUgx: 65000,
    compareAtUgx: null,
    stock: 60,
    featured: true,
  },
  {
    slug: "leather-handbag-red",
    name: "Leather Handbag, Red",
    category: "fashion",
    description: "Structured handbag in soft faux leather with gold-tone hardware and a detachable strap.",
    priceUgx: 95000,
    compareAtUgx: 120000,
    stock: 18,
    featured: true,
  },
  {
    slug: "non-stick-cookware-set",
    name: "Non-Stick Cookware Set (5 pcs)",
    category: "home-kitchen",
    description: "Five-piece non-stick set with heat-resistant red handles. Works on gas, electric and induction.",
    priceUgx: 140000,
    compareAtUgx: 175000,
    stock: 15,
    featured: true,
  },
  {
    slug: "electric-kettle-17l",
    name: "Electric Kettle 1.7L",
    category: "home-kitchen",
    description: "Stainless steel kettle with auto shut-off, boil-dry protection and a cool-touch body. 1.7 litre.",
    priceUgx: 55000,
    compareAtUgx: null,
    stock: 30,
    featured: false,
  },
  {
    slug: "perfume-gold-edition",
    name: "Gold Edition Eau de Parfum",
    category: "beauty",
    description: "Warm, long-lasting fragrance in a gold and red glass bottle. 100 ml.",
    priceUgx: 75000,
    compareAtUgx: null,
    stock: 22,
    featured: true,
  },
  {
    slug: "premium-phone-case",
    name: "Premium Matte Phone Case",
    category: "accessories",
    description: "Slim matte-finish case with shock-absorbing corners. Available for most popular Android and iPhone models.",
    priceUgx: 15000,
    compareAtUgx: 25000,
    stock: 120,
    featured: false,
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
