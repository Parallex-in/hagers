"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CATEGORY_HEROES } from "@/lib/nav";
import type { Category } from "@/lib/products";

/**
 * Full-bleed banner for a category page — the gucci.com pattern the client
 * referenced (`assets/client-2026-08-04/ref-gucci-category-scroll.png`): a
 * moving banner, then the category name, then the products.
 *
 * The stock video clips are gone (2026-08-10). He rejected them twice — "this
 * video looks so randone", "put smth with ppl in it" — because empty drone
 * footage of a hillside has nobody wearing anything. These are three crops of
 * the lifestyle frame he sent as his own reference, one per garment, which is
 * the first version of this banner that shows the product being worn.
 *
 * CONTRAST: cream type over a 0.45 ink scrim. The crops run luma 60-150; a
 * 150-luma area composites to ~110, which is 4.7:1 against cream. Don't
 * lighten the scrim further.
 */
export function CategoryHero({
  category,
  label,
  line,
}: {
  category: Category;
  label: string;
  line: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const { image, alt } = CATEGORY_HEROES[category];

  return (
    <section ref={ref} className="relative h-[64svh] overflow-hidden bg-foreground md:h-[78svh]">
      <motion.div style={{ y }} className="absolute inset-0 scale-[1.06]">
        <img src={image} alt={alt} className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-foreground/45" />
      <div className="relative flex h-full flex-col items-center justify-center px-5 text-center text-cream">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="text-5xl font-semibold uppercase tracking-[0.14em] md:text-8xl md:tracking-[0.2em]"
        >
          {label}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="mt-5 max-w-md text-sm leading-relaxed opacity-90 md:text-[15px]"
        >
          {line}
        </motion.p>
      </div>
    </section>
  );
}
