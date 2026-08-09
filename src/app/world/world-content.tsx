"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const STORY = [
  "Hagers was founded on a simple conviction: that exceptional quality and thoughtful design should not be reserved for the few.",
  "Born from the frustration of seeing students and young professionals forced to choose between affordability and style, Hagers exists to bridge that gap. We offer premium oversized essentials — crafted with high-grade fabrics, clean silhouettes, and no loud logos. Just honest construction and timeless aesthetic.",
  "Hagers is not a trend. It is a commitment to craftsmanship, accessibility, and quiet confidence.",
];

const VALUES: [string, string][] = [
  ["No logos", "Nothing to signal, nothing to date. The piece speaks through cut and cloth, not branding."],
  // GSM belongs here — he asked for it on this page (2026-08-06). Only the tee
  // figure is stated: 260 GSM is the number he confirmed, against the 140 GSM he
  // named as the comparison. He has not given a fleece weight, so the hoodies and
  // sweatpants get no figure rather than an invented one.
  ["260 GSM", "The tees are 260 GSM combed cotton — close to double the 140 GSM most basics are cut from. You feel it the first time you pick one up."],
  ["Premium fabric", "Heavyweight combed cotton and brushed fleece — chosen for drape and durability, not for a label."],
  ["Fair price", "₹1,099–2,499. Luxury-level make, priced for students and young professionals."],
];

const rise = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const },
};

export function WorldContent() {
  return (
    <>
      <section className="relative flex h-[56svh] items-end overflow-hidden md:h-[64svh]">
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            src="/videos/env-fabric-web.mp4"
            poster="/videos/env-fabric-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-transparent to-background" />
        </div>
        <div className="relative mx-auto w-full max-w-4xl px-5 pb-14">
          <motion.p {...rise} className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            World of Hagers
          </motion.p>
          <motion.h1
            {...rise}
            transition={{ ...rise.transition, delay: 0.1 }}
            className="mt-4 max-w-[16ch] text-3xl font-semibold leading-tight tracking-[-0.02em] md:text-5xl"
          >
            Not a trend. A commitment.
          </motion.h1>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 md:py-24">
        <div className="space-y-10">
          {STORY.map((para) => (
            <motion.p
              key={para.slice(0, 24)}
              {...rise}
              className="max-w-3xl text-xl leading-relaxed tracking-[-0.01em] md:text-2xl"
            >
              {para}
            </motion.p>
          ))}
        </div>
      </section>

      {/* craft strip — real footage */}
      <section className="grid gap-2 px-2 md:grid-cols-2">
        {[
          ["/videos/craft-sewing.mp4", "Every seam, considered."],
          ["/videos/craft-cutting.mp4", "Cut with intention."],
        ].map(([src, caption], i) => (
          <motion.figure
            key={src}
            {...rise}
            transition={{ ...rise.transition, delay: i * 0.12 }}
            className="relative h-64 overflow-hidden md:h-96"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
              src={src}
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/50 to-transparent px-6 pb-5 pt-16 text-sm font-medium tracking-[0.08em] text-cream">
              {caption}
            </figcaption>
          </motion.figure>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        {/* 2 up, not 3 — the GSM entry makes four, and 3 columns left an orphan */}
        <div className="grid gap-10 border-t border-border pt-12 md:grid-cols-2">
          {VALUES.map(([title, body], i) => (
            <motion.div key={title} {...rise} transition={{ ...rise.transition, delay: i * 0.1 }}>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </motion.div>
          ))}
        </div>
        <motion.div {...rise} className="mt-16">
          <Link
            href="/t-shirts"
            className="inline-block bg-foreground px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85"
          >
            Shop the collection
          </Link>
        </motion.div>
      </section>
    </>
  );
}
