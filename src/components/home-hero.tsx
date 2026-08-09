"use client";

import Link from "next/link";
import { FabricCanvas } from "@/components/fabric-canvas";

/**
 * Full-screen silk cover. R2: the stock video died on mobile (autoplay is
 * blocked until a tap — it only played after navigating), so the hero now
 * runs the same WebGL fabric shader as the rest of the site: no autoplay
 * policy, always animating, tuned slower/warmer for the cover.
 */
export function HomeHero() {
  return (
    <section className="relative h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <FabricCanvas c1="#d8d2c0" c2="#f4f0e5" speed={0.5} />
      </div>
      {/* scrim: keeps the ink header + type readable over the silk */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-transparent to-background/60" />

      <div className="relative flex h-full flex-col items-center justify-center px-5 text-center">
        <p className="rise text-[11px] uppercase tracking-[0.34em] text-foreground/70">
          Oversized essentials · Unisex
        </p>
        <h1
          className="rise mt-6 max-w-[16ch] text-4xl font-semibold leading-[1.04] tracking-[-0.03em] md:text-7xl"
          style={{ animationDelay: "120ms" }}
        >
          Quiet luxury. Built for the everyday.
        </h1>
      </div>

      <div className="absolute inset-x-0 bottom-24 flex justify-center md:bottom-28">
        <Link
          href="/collections"
          className="rise inline-flex items-center border border-foreground/80 bg-background/40 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] backdrop-blur-sm transition-colors hover:bg-foreground hover:text-background"
          style={{ animationDelay: "240ms" }}
        >
          Explore the collections
        </Link>
      </div>
    </section>
  );
}
