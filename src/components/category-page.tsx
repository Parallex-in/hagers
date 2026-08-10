import Link from "next/link";
import { CategoryHero } from "@/components/category-hero";
import { ProductCard } from "@/components/product-card";
import { CATEGORY_ROUTES } from "@/lib/nav";
import { PRODUCTS, formatINR, type Category } from "@/lib/products";

export const CATEGORY_COPY: Record<Category, { line: string; facts: string[] }> = {
  "t-shirts": {
    line: "260 GSM cotton, cut oversized. The piece everything else is built on.",
    facts: [
      "260 GSM combed cotton",
      "Drop-shoulder, boxy cut",
      "Unisex · XS–2XL",
    ],
  },
  hoodies: {
    // NB: the client confirmed 260 GSM for the tees (his comparison was against
    // 140 GSM, a t-shirt weight). He has not given a fleece weight, so no GSM
    // figure is claimed here rather than inventing one for a live shop.
    line: "Brushed fleece with real structure. Warmth, without the noise.",
    facts: [
      "Heavyweight brushed fleece",
      "Boxy cut, ribbed cuff and hem",
      "Unisex · S–2XL",
    ],
  },
  pants: {
    line: "Relaxed through the thigh, tapered to a ribbed cuff. Utility, quietly.",
    facts: [
      "Brushed fleece, drawcord waist",
      "Relaxed & tapered cut",
      "Unisex · S–XL",
    ],
  },
};

/** Shared body for /t-shirts, /hoodies, /pants. */
/** Cross-link tile art — a real garment per category, replacing the shader. */
const CROSSLINK_IMAGE: Record<Category, string> = {
  "t-shirts": "/images/products/tee-black.jpg",
  hoodies: "/images/products/hoodie-dark-green.jpg",
  pants: "/images/products/pants-slate-grey.jpg",
};

export function CategoryPage({ category }: { category: Category }) {
  const { label } = CATEGORY_ROUTES.find((c) => c.slug === category)!;
  const { line, facts } = CATEGORY_COPY[category];
  const items = PRODUCTS.filter((p) => p.category === category);
  // Derived, never typed in. These read out as a price the customer will be
  // charged, so a hardcoded range goes stale the moment the catalogue moves —
  // which is exactly what happened when the client's real prices landed.
  const lo = Math.min(...items.map((p) => p.price));
  const hi = Math.max(...items.map((p) => p.price));
  const priceFact = lo === hi ? formatINR(lo) : `${formatINR(lo)} – ${formatINR(hi)}`;
  const others = CATEGORY_ROUTES.filter((c) => c.slug !== category);

  return (
    <>
      <CategoryHero category={category} label={label} line={line} />

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        {/* "when you click a section like example hoodies ... there is not back
            option" (client, 2026-08-06). Better than browser-back: you can reach
            /hoodies from the menu, the home CTA and a cross-link tile, and this
            always returns to the chooser. */}
        <Link
          href="/collections"
          className="mb-6 inline-flex w-fit items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <span aria-hidden="true">←</span> All collections
        </Link>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            {label} — {items.length} pieces
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:grid-cols-2 md:grid-cols-4 md:py-16">
          {[...facts, priceFact].map((f) => (
            <p key={f} className="text-[13px] uppercase tracking-[0.14em] text-muted-foreground">
              {f}
            </p>
          ))}
        </div>
      </section>

      <section className="grid gap-2 p-2 md:grid-cols-2">
        {others.map(({ slug, label: l }) => {
          const src = CROSSLINK_IMAGE[slug];
          return (
            /* Was a 208/288px-tall banner with object-cover, which sliced the
               garment down to a torso — "the shirts are not in full size",
               "the sleeves cannot be seen for hoodie". A portrait frame plus
               object-contain shows the whole piece, and matches the two-tile
               gucci.com reference he sent (ref-gucci-two-tiles.png). The blurred
               copy underneath fills the letterbox bars without a seam. */
            <Link
              key={slug}
              href={`/${slug}`}
              className="group relative block aspect-[4/5] overflow-hidden md:aspect-[3/4]"
            >
              <img
                src={src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
              />
              <img
                src={src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* sibling of the img so it does not scale on hover; 0.45 ink keeps
                  cream type >=4.5:1 over the lightest studio backdrop */}
              <div className="absolute inset-0 bg-foreground/45" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="text-lg font-semibold uppercase tracking-[0.22em] text-cream transition-all duration-500 group-hover:tracking-[0.3em]"
                >
                  Explore {l}
                </span>
              </div>
            </Link>
          );
        })}
      </section>
    </>
  );
}
