"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CATEGORY_ROUTES } from "@/lib/nav";
import { formatINR, PRODUCTS, type Category } from "@/lib/products";

/**
 * The chooser the home CTA lands on. R3: the fabric-shader panels are gone —
 * the client wanted his own no-logo photography here.
 *
 * `light` is not decoration, it is the contrast switch. Measured luminance in
 * the label band decides ink-on-light vs cream-on-dark, and each panel's veil
 * pushes *towards* its own text colour rather than trading against it.
 * All three now use his own product photography on a light garment, matching
 * the T-shirts panel (his request, 2026-08-05). Re-measure before swapping:
 *   tee-white.jpg        band 218 -> ink, +25% light veil -> 14.1:1
 *   hoodie-sky-blue.jpg  band 203 -> ink, +25% light veil -> 12.6:1
 *   pants-off-white.jpg  band 226 -> ink, +25% light veil -> 14.9:1
 * A black hoodie here would need cream type instead (3.3:1 with ink).
 */
const PANELS: Record<Category, { src: string; alt: string; light: boolean }> = {
  "t-shirts": {
    src: "/images/products/tee-white.jpg",
    alt: "Oversized heavyweight tee in white, no logo",
    light: true,
  },
  hoodies: {
    src: "/images/products/hoodie-sky-blue.jpg",
    alt: "Oversized heavyweight hoodie in sky blue",
    light: true,
  },
  pants: {
    src: "/images/products/pants-off-white.jpg",
    alt: "Relaxed sweatpants in off white",
    light: true,
  },
};

export function CollectionsContent() {
  return (
    <section className="grid h-[100svh] grid-rows-3 gap-1 p-1 md:grid-cols-3 md:grid-rows-1">
      <h1 className="sr-only">Collections</h1>
      {CATEGORY_ROUTES.map(({ slug, label }, i) => {
        const items = PRODUCTS.filter((p) => p.category === slug);
        const from = Math.min(...items.map((p) => p.price));
        const { src, alt, light } = PANELS[slug];
        return (
          <motion.div
            key={slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.09, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
            className="min-h-0"
          >
            <Link href={`/${slug}`} className="group relative block h-full overflow-hidden">
              {/* Backdrop: the same photo, blurred and covering. Every studio
                  plate vignettes from bright at the head to dark at the foot, so
                  a flat or hand-sampled bed left a seam against one letterbox bar
                  or the other. Blurring the image itself always matches, and it
                  keeps matching when the photography is swapped. */}
              <img
                src={src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
              />
              {/* object-CONTAIN, not cover. These panels are a third of the
                  viewport wide and full height; cover was cutting the garment to
                  fit that column — the client reported it twice ("it is a zoomed
                  in", "make sure the whole pic is fitting in the image ... the
                  sleeves cannot be seen"). */}
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* sibling of the img, not a child — so it does not scale on hover */}
              <div
                className={`absolute inset-0 ${light ? "bg-background/25" : "bg-foreground/30"}`}
              />
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center ${
                  light ? "text-foreground" : "text-cream"
                }`}
              >
                <span className="text-2xl font-semibold uppercase tracking-[0.22em] transition-all duration-500 group-hover:tracking-[0.3em] md:text-4xl">
                  {label}
                </span>
                {/* 11px needs 4.5:1 — at opacity-70 this was 3.6:1 even against
                    the old shader. Do not lower it. */}
                <span className="mt-3 text-[11px] uppercase tracking-[0.2em] opacity-80 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-90">
                  {items.length} pieces · from {formatINR(from)}
                </span>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </section>
  );
}
