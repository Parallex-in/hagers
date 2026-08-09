import type { Category } from "@/lib/products";

/** category slug = route segment */
export const CATEGORY_ROUTES: { slug: Category; label: string }[] = [
  { slug: "t-shirts", label: "T-Shirts" },
  { slug: "hoodies", label: "Hoodies" },
  { slug: "pants", label: "Sweatpants" },
];

/** Cinematic banner per category (R5, gucci.com pattern). Clips are Mixkit
    free-licence, trimmed to 8s / 1440w / ~700KB with a poster frame each. */
export const CATEGORY_VIDEOS: Record<Category, { src: string; poster: string }> = {
  "t-shirts": { src: "/videos/env-fabric-web.mp4", poster: "/videos/env-fabric-poster.jpg" },
  hoodies: { src: "/videos/env-mountain-web.mp4", poster: "/videos/env-mountain-poster.jpg" },
  pants: { src: "/videos/env-city-web.mp4", poster: "/videos/env-city-poster.jpg" },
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

export const SERVICE_LINKS: [string, string][] = [
  ["Size Guide", "/size-guide"],
  ["Care", "/care"],
  ["Shipping & Returns", "/shipping-returns"],
];
