import { SHOPIFY_ENABLED, SHOPIFY_VARIANTS } from "@/lib/shopify";

export type Category = "t-shirts" | "hoodies" | "pants";
export type Size = "XS" | "S" | "M" | "L" | "XL" | "2XL";

/** Available sizes differ per garment — matches the client's size charts */
export const CATEGORY_SIZES: Record<Category, Size[]> = {
  "t-shirts": ["XS", "S", "M", "L", "XL", "2XL"],
  hoodies: ["S", "M", "L", "XL", "2XL"],
  pants: ["S", "M", "L", "XL"],
};

export type Product = {
  id: string;
  name: string;
  category: Category;
  colorway: string;
  swatch: string;
  /** true → light silhouette stroke on a dark swatch */
  darkSwatch: boolean;
  /** fit/style descriptor — data for future outfit-pairing features */
  style: string;
  price: number;
  /** real product photo under /public; falls back to the GarmentPlate SVG.
      Kept human-free (the client's ask): the lead shot is the garment alone. */
  image?: string;
  /** extra views shown under the lead shot — worn and fabric-detail frames */
  gallery?: string[];
  description: string;
  pairsWith: string[];
};

export const PRODUCTS: Product[] = [
  {
    id: "tee-black",
    name: "Oversized Tee — Black",
    category: "t-shirts",
    colorway: "Black",
    swatch: "#1b1b1e",
    darkSwatch: true,
    style: "oversized · drop-shoulder",
    price: 799,
    image: "/images/products/tee-black.jpg",
    gallery: [
      "/images/products/tee-black-2.jpg",
      "/images/products/tee-black-3.jpg",
      "/images/products/tee-black-4.jpg",
      "/images/products/tee-black-5.jpg",
    ],
    description: "The one you'll reach for daily. Heavyweight 260 GSM combed cotton in a deep black, cut boxy with drop shoulders and a collar that keeps its shape.",
    pairsWith: ["pants-black", "hoodie-black"],
  },
  {
    id: "tee-brown",
    name: "Oversized Tee — Chocolate Brown",
    category: "t-shirts",
    colorway: "Chocolate Brown",
    swatch: "#52302e",
    darkSwatch: true,
    style: "oversized · drop-shoulder",
    price: 799,
    image: "/images/products/tee-brown.jpg",
    gallery: [
      "/images/products/tee-brown-2.jpg",
      "/images/products/tee-brown-3.jpg",
      "/images/products/tee-brown-4.jpg",
      "/images/products/tee-brown-5.jpg",
      "/images/products/tee-brown-6.jpg",
    ],
    description: "A deep chocolate brown that reads expensive without trying. Heavyweight 260 GSM combed cotton, same oversized cut — warm against sand, stone and black.",
    pairsWith: ["pants-brown", "hoodie-dark-green"],
  },
  {
    id: "tee-white",
    name: "Oversized Tee — White",
    category: "t-shirts",
    colorway: "White",
    swatch: "#f2f1ee",
    darkSwatch: false,
    style: "oversized · drop-shoulder",
    price: 799,
    image: "/images/products/tee-white.jpg",
    gallery: [
      "/images/products/tee-white-2.jpg",
      "/images/products/tee-white-3.jpg",
      "/images/products/tee-white-4.jpg",
      "/images/products/tee-white-5.jpg",
      "/images/products/tee-white-6.jpg",
    ],
    description: "The hardest colour to get right. Heavyweight 260 GSM combed cotton, dense enough to hold its shape and opaque enough to wear on its own.",
    pairsWith: ["pants-slate-grey", "hoodie-black"],
  },
  {
    id: "tee-navy",
    name: "Oversized Tee — Navy Blue",
    category: "t-shirts",
    colorway: "Navy Blue",
    swatch: "#2b3140",
    darkSwatch: true,
    style: "oversized · drop-shoulder",
    price: 799,
    image: "/images/products/tee-navy.jpg",
    // Gallery filled 2026-08-10 from his own Shopify listing, which had six
    // on-model frames we'd never been sent. Navy was the last colourway with no
    // worn shots at all.
    gallery: [
      "/images/products/tee-navy-2.jpg",
      "/images/products/tee-navy-3.jpg",
      "/images/products/tee-navy-4.jpg",
      "/images/products/tee-navy-5.jpg",
      "/images/products/tee-navy-6.jpg",
    ],
    description: "Navy blue, the quiet alternative to black. Heavyweight 260 GSM combed cotton with the same drop-shoulder cut.",
    pairsWith: ["pants-off-white", "hoodie-sky-blue"],
  },
  {
    id: "hoodie-black",
    name: "Oversized Hoodie — Black",
    category: "hoodies",
    colorway: "Black",
    swatch: "#1b1b1e",
    darkSwatch: true,
    style: "oversized · brushed fleece",
    price: 1499,
    image: "/images/products/hoodie-black.jpg",
    gallery: [
      "/images/products/hoodie-black-2.jpg",
      "/images/products/hoodie-black-3.jpg",
      "/images/products/hoodie-black-4.jpg",
      "/images/products/hoodie-black-5.jpg",
      "/images/products/hoodie-black-6.jpg",
    ],
    description: "Heavyweight brushed fleece in a deep black. Boxy through the body, dropped shoulder, ribbed cuff and hem.",
    pairsWith: ["tee-black", "pants-black"],
  },
  {
    id: "hoodie-dark-green",
    name: "Oversized Hoodie — Dark Green",
    category: "hoodies",
    colorway: "Dark Green",
    swatch: "#2f3a30",
    darkSwatch: true,
    style: "oversized · brushed fleece",
    price: 1499,
    image: "/images/products/hoodie-dark-green.jpg",
    gallery: [
      "/images/products/hoodie-dark-green-2.jpg",
      "/images/products/hoodie-dark-green-3.jpg",
      "/images/products/hoodie-dark-green-4.jpg",
      "/images/products/hoodie-dark-green-5.jpg",
      "/images/products/hoodie-dark-green-6.jpg",
    ],
    description: "A muted forest green that sits somewhere between olive and ink. Same heavyweight brushed fleece and boxy cut.",
    pairsWith: ["tee-black", "pants-black"],
  },
  {
    id: "hoodie-sky-blue",
    name: "Oversized Hoodie — Sky Blue",
    category: "hoodies",
    colorway: "Sky Blue",
    swatch: "#9fb6c8",
    darkSwatch: false,
    style: "oversized · brushed fleece",
    price: 1499,
    image: "/images/products/hoodie-sky-blue.jpg",
    gallery: [
      "/images/products/hoodie-sky-blue-2.jpg",
      "/images/products/hoodie-sky-blue-3.jpg",
      "/images/products/hoodie-sky-blue-4.jpg",
      "/images/products/hoodie-sky-blue-5.jpg",
      "/images/products/hoodie-sky-blue-6.jpg",
    ],
    description: "A soft, washed sky blue — the lightest weight in the range visually, the same substance in hand.",
    pairsWith: ["tee-black", "pants-black"],
  },
  {
    // Was "Aqua Green" off the client's 2026-08-04 photo. His Shopify catalogue
    // lists this fourth hoodie as White and his 08-08/08-10 imagery is white, so
    // the mint photo was the odd one out. Old id redirects in next.config.ts.
    id: "hoodie-white",
    name: "Oversized Hoodie — White",
    category: "hoodies",
    colorway: "White",
    swatch: "#f3f2ef",
    darkSwatch: false,
    style: "oversized · brushed fleece",
    price: 1499,
    image: "/images/products/hoodie-white.jpg",
    gallery: [
      "/images/products/hoodie-white-2.jpg",
      "/images/products/hoodie-white-3.jpg",
      "/images/products/hoodie-white-4.jpg",
      "/images/products/hoodie-white-5.jpg",
      "/images/products/hoodie-white-6.jpg",
    ],
    description: "Clean white brushed fleece. Quiet enough to wear with everything in the range.",
    pairsWith: ["tee-black", "pants-black"],
  },
  {
    id: "pants-black",
    name: "Relaxed Sweatpants — Black",
    category: "pants",
    colorway: "Black",
    swatch: "#1b1b1e",
    darkSwatch: true,
    style: "relaxed · tapered",
    price: 1299,
    image: "/images/products/pants-black.jpg",
    gallery: [
      "/images/products/pants-black-2.jpg",
      "/images/products/pants-black-3.jpg",
      "/images/products/pants-black-4.jpg",
      "/images/products/pants-black-5.jpg",
      "/images/products/pants-black-6.jpg",
    ],
    description: "Relaxed through the thigh, tapered to a ribbed cuff. Brushed fleece with a drawcord waist.",
    pairsWith: ["tee-white", "hoodie-black"],
  },
  {
    id: "pants-slate-grey",
    name: "Relaxed Sweatpants — Slate Grey",
    category: "pants",
    colorway: "Slate Grey",
    swatch: "#6f7376",
    darkSwatch: true,
    style: "relaxed · tapered",
    price: 1299,
    image: "/images/products/pants-slate-grey.jpg",
    gallery: [
      "/images/products/pants-slate-grey-2.jpg",
      "/images/products/pants-slate-grey-3.jpg",
      "/images/products/pants-slate-grey-4.jpg",
      "/images/products/pants-slate-grey-5.jpg",
      "/images/products/pants-slate-grey-6.jpg",
    ],
    description: "A cool mid grey that works against every colour in the range. Same relaxed cut and ribbed cuff.",
    pairsWith: ["tee-white", "hoodie-black"],
  },
  {
    id: "pants-off-white",
    name: "Relaxed Sweatpants — Off White",
    category: "pants",
    colorway: "Off White",
    swatch: "#e8e4dc",
    darkSwatch: false,
    style: "relaxed · tapered",
    price: 1299,
    image: "/images/products/pants-off-white.jpg",
    gallery: [
      "/images/products/pants-off-white-2.jpg",
      "/images/products/pants-off-white-3.jpg",
      "/images/products/pants-off-white-4.jpg",
      "/images/products/pants-off-white-5.jpg",
      "/images/products/pants-off-white-6.jpg",
    ],
    description: "Off white with a warm cast, not stark. Dense enough to keep its shape through the leg.",
    pairsWith: ["tee-white", "hoodie-black"],
  },
  {
    id: "pants-brown",
    name: "Relaxed Sweatpants — Brown",
    category: "pants",
    colorway: "Brown",
    swatch: "#4a3a30",
    darkSwatch: true,
    style: "relaxed · tapered",
    price: 1399,
    image: "/images/products/pants-brown.jpg",
    gallery: [
      "/images/products/pants-brown-2.jpg",
      "/images/products/pants-brown-3.jpg",
      "/images/products/pants-brown-4.jpg",
      "/images/products/pants-brown-5.jpg",
      "/images/products/pants-brown-6.jpg",
    ],
    description: "A deep earth brown. Relaxed through the thigh, tapered to a ribbed cuff.",
    pairsWith: ["tee-white", "hoodie-black"],
  },
];

// When Shopify checkout is live, Shopify is the price authority — overlay its
// prices so the displayed number matches what checkout actually charges.
if (SHOPIFY_ENABLED) {
  for (const p of PRODUCTS) {
    const entry = SHOPIFY_VARIANTS[p.id];
    if (entry) p.price = entry.price;
  }
}

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function formatINR(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  "t-shirts": "T-Shirts",
  hoodies: "Hoodies",
  pants: "Sweatpants",
};
