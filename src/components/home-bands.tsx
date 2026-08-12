import Link from "next/link";

/**
 * The three category bands under the cover, built 2026-08-11 from the images the
 * client shot for exactly this ("I had custom home page pictures for Sweatpants,
 * for T-shirts, and for what I didn't put on before — can we put them on
 * properly").
 *
 * This reverses his 2026-08-05 instruction to keep the homepage to the cover
 * alone; the request to place these is the reversal, and his 08-10 reference
 * screenshot showed tiles under the hero too.
 *
 * Sweatpants is a stand-in. His sweatpants homepage file is a mockup of a whole
 * page — our own header, our own category line, and the word SWEATPANTS sitting
 * across the models — so it cannot be used until he re-exports it without text.
 * The crop here is from the same coast shoot, which keeps the three bands in one
 * visual family, and swapping it later is a one-file change.
 */
const BANDS = [
  {
    href: "/t-shirts",
    label: "T-Shirts",
    image: "/images/hero/band-tees.jpg",
    alt: "Two people in Hagers oversized tees against a textured wall",
  },
  {
    href: "/hoodies",
    label: "Hoodies",
    image: "/images/hero/band-hoodies.jpg",
    alt: "Two people in black Hagers hoodies against a concrete wall",
  },
  {
    href: "/pants",
    label: "Sweatpants",
    image: "/images/hero/band-pants.jpg",
    alt: "Hagers sweatpants worn on a rocky coastline",
  },
];

export function HomeBands() {
  return (
    <section aria-label="Shop by category">
      {BANDS.map(({ href, label, image, alt }) => (
        <Link key={href} href={href} className="group relative block overflow-hidden">
          <div className="relative h-[58svh] md:h-[74svh]">
            <img
              src={image}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
            />
            {/* bottom-weighted so the label sits on ink, not on the faces */}
            <div className="absolute inset-0 bg-gradient-to-b from-foreground/10 via-foreground/5 to-foreground/65" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 pb-[7vh]">
              <h2 className="text-[9vw] font-light uppercase leading-none tracking-[0.04em] text-background md:text-[5.5vw]">
                {label}
              </h2>
              <span className="border border-background/70 px-7 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-background transition-colors group-hover:bg-background group-hover:text-foreground">
                View the collection
              </span>
            </div>
          </div>
        </Link>
      ))}
    </section>
  );
}
