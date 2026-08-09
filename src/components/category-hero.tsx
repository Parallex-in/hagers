"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { CATEGORY_VIDEOS } from "@/lib/nav";
import type { Category } from "@/lib/products";

/**
 * Full-bleed cinematic banner for a category page — the gucci.com pattern the
 * client referenced (`assets/client-2026-08-04/ref-gucci-category-scroll.png`):
 * a moving banner, then the category name, then the products.
 *
 * Video is safe HERE in a way it was not in the home hero. R2's hero broke
 * because mobile blocks autoplay until a tap and the page had nothing else to
 * show; here the poster frame is a legitimate still banner, so a blocked
 * autoplay degrades instead of failing.
 *
 * CONTRAST: cream type over a 0.5 ink scrim. These clips run luma 59-107, and
 * even a 200-luma highlight composites to 110 — 4.7:1 against cream. Typical is
 * 10:1. Don't lighten the scrim.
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
  const { src, poster } = CATEGORY_VIDEOS[category];

  return (
    <section ref={ref} className="relative h-[64svh] overflow-hidden bg-foreground md:h-[78svh]">
      <motion.div style={{ y }} className="absolute inset-0 scale-[1.06]">
        <video
          className="h-full w-full object-cover"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      </motion.div>
      <div className="absolute inset-0 bg-foreground/50" />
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
