import type { Category } from "@/lib/products";

/** category slug = route segment */
export const CATEGORY_ROUTES: { slug: Category; label: string }[] = [
  { slug: "t-shirts", label: "T-Shirts" },
  { slug: "hoodies", label: "Hoodies" },
  { slug: "pants", label: "Sweatpants" },
];

/** Cinematic banner per category (R5, gucci.com pattern). Clips are Mixkit
    free-licence, trimmed to 8s / 1440w / ~700KB with a poster frame each. */
/**
 * Category banner stills. Tees and hoodies are the images the client shot for
 * these pages — "when you click Explore the collection, then you'll click for the
 * T-shirt, the T-shirt page will pop up, and I meant a picture for that"
 * (2026-08-11). The watermark plate was trimmed off the bottom of the tee file.
 *
 * Sweatpants is still a crop of his coast frame: the sweatpants file he sent is a
 * mockup of a whole page, with our header and the word SWEATPANTS baked across
 * the models, so it cannot be used until he re-exports it without text.
 *
 * These replaced the stock environment clips he rejected twice for having nobody
 * wearing the product in them.
 */
export const CATEGORY_HEROES: Record<Category, { image: string; alt: string }> = {
  "t-shirts": {
    image: "/images/hero/cat-t-shirts.jpg",
    alt: "Two people in Hagers oversized tees against a textured wall",
  },
  hoodies: {
    image: "/images/hero/cat-hoodies.jpg",
    alt: "Two people in black Hagers hoodies against a concrete wall",
  },
  pants: {
    image: "/images/hero/cat-pants.jpg",
    alt: "Relaxed Hagers sweatpants and shorts, seated on a rocky coastline",
  },
};

/** per-category fabric tints for the shader panels */
export const CATEGORY_TINTS: Record<Category, [string, string]> = {
  "t-shirts": ["#ddd6c6", "#f3efe4"],
  hoodies: ["#9a988f", "#c6c4bc"],
  pants: ["#63664a", "#8d906e"],
};

/** routes that open with a full-bleed hero (transparent header over them) */
export const HERO_ROUTES = ["/", "/collections", "/t-shirts", "/hoodies", "/pants", "/world"];

/**
 * Hero routes whose banner is DARK (the category video under a 0.5 ink scrim).
 * The header's light scrim exists to keep ink nav legible over pale photography;
 * over these it read as a grey smear across the top of the video — the client's
 * "that white shady part above doesn't look good remove it" (2026-08-06). On
 * these routes the nav goes cream and the scrim is dropped entirely.
 */
export const DARK_HERO_ROUTES = ["/t-shirts", "/hoodies", "/pants"];

/**
 * Hero routes that still need the header's light scrim. Home came off this list
 * on 2026-08-10 — "remove the white shade in topbar in the home" — once its
 * cover became a photograph. It is not a dark-hero route either: the top band
 * of that frame is a pale sky, so cream nav would vanish into it. Ink nav on
 * the sky measures 8:1, so it needs neither the scrim nor cream type.
 * /collections and /world keep the scrim: their beds are genuinely light.
 */
export const SCRIM_HERO_ROUTES = ["/collections", "/world"];

export const SERVICE_LINKS: [string, string][] = [
  ["Size Guide", "/size-guide"],
  ["Care", "/care"],
  ["Shipping & Returns", "/shipping-returns"],
];
