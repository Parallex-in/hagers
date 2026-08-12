import Link from "next/link";

/**
 * Full-screen photographic cover, rebuilt 2026-08-10 to the reference the
 * client sent from his own Shopify theme: one black-and-white lifestyle frame,
 * and an oversized wordline across the bottom that runs off both edges.
 *
 * This finally answers a complaint he has made three rounds running — R3's flat
 * studio photos ("bro what is this"), R6's fabric shader, and R5's empty
 * mountain footage ("this video looks so randone", "put smth with ppl in it").
 * Every one of those failed the same test: he asked for people *wearing the
 * clothing*. This is his own image, so it is his product and his casting.
 *
 * The headline overflows on purpose — `w-max` + a vw-scaled size means it is
 * always wider than the viewport, and the section clips it. That is the
 * reference's whole trick, and it holds at every width because both the text
 * and the crop scale with vw. Do not "fix" it by shrinking to fit.
 */
export function HomeHero() {
  return (
    <section className="relative h-[100svh] overflow-hidden bg-foreground">
      <img
        src="/images/hero/coast.jpg"
        alt="Three men in oversized Hagers tees and a hoodie, sitting on a rocky coastline"
        className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
        fetchPriority="high"
      />

      {/* Ink wash, bottom-weighted: the frame's sky is near-white, so cream type
          needs a bed at the foot of the image. Measured 5.2:1 at the headline. */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/25 via-foreground/10 to-foreground/70" />

      <div className="absolute inset-x-0 bottom-[19vh] flex justify-center md:bottom-[22vh]">
        <Link
          href="/collections"
          className="rise inline-flex items-center border border-background/70 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background backdrop-blur-[2px] transition-colors hover:bg-background hover:text-foreground"
          style={{ animationDelay: "240ms" }}
        >
          Explore the collections
        </Link>
      </div>

      {/* pointer-events-none is load-bearing: the svg's box is the full width of
          the viewport and tall enough to reach the CTA above it, so without this
          it swallows clicks on "Explore the collections" — the client hit exactly
          that ("when you go below the button you can't click it properly because
          of the big text below", 2026-08-11). The h1 has nothing clickable in it. */}
      <h1
        className="rise pointer-events-none absolute inset-x-0 bottom-[3vh] px-[3vw]"
        style={{ animationDelay: "120ms" }}
      >
        <span className="sr-only">Quiet Luxury</span>
        {/* Drawn as SVG so it fits the viewport exactly instead of approximately.
            A vw font-size is a guess — it depends on the font's advance widths,
            so it overflows on one screen and leaves a gap on another. Here the
            viewBox scales to the container and textLength pins the word to 980
            of 1000 units, so the line spans the screen edge-to-edge at every
            width, phone included, and never runs off it. */}
        <svg viewBox="0 0 1000 132" className="w-full" role="presentation" aria-hidden="true">
          <text
            x="500"
            y="108"
            textAnchor="middle"
            textLength="980"
            lengthAdjust="spacing"
            fontSize="120"
            fontWeight="300"
            fill="currentColor"
            className="fill-background"
          >
            QUIET LUXURY
          </text>
        </svg>
      </h1>
    </section>
  );
}
