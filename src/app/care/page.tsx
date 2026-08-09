import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Care",
  description: "How to care for Hagers heavyweight cotton and fleece pieces.",
};

const CARE: { title: string; items: string[] }[] = [
  {
    title: "T-Shirts — heavyweight cotton",
    items: [
      "Machine wash cold (30°C), inside out, with similar colours.",
      "Skip the dryer — hang or lay flat to dry. Heat is what shrinks heavy cotton.",
      "Iron inside out on medium if you need to; steam is gentler on the surface.",
      "Garment-dyed pieces (Vintage Black) fade slowly and evenly — that's the point.",
    ],
  },
  {
    title: "Hoodies — brushed fleece",
    items: [
      "Machine wash cold, inside out, zipped into a laundry bag if you have one.",
      "No fabric softener — it coats the fleece and kills the brushed feel.",
      "Dry flat. Hanging a wet hoodie stretches the shoulders.",
      "Pilling from wear can be removed with a fabric shaver; it's normal on fleece.",
    ],
  },
  {
    title: "Pants — cotton twill",
    items: [
      "Machine wash cold with the drawcord tied so it doesn't pull through.",
      "Hang to dry by the waistband to keep the crease line clean.",
      "Iron on medium-high for a sharper leg, or leave as-is for a softer look.",
    ],
  },
];

export default function CarePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Longevity</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.02em]">Care instructions</h1>
      <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
        Heavyweight fabric lasts years when it&rsquo;s washed right. Three rules cover
        almost everything: wash cold, wash inside out, stay away from the dryer.
      </p>

      {CARE.map(({ title, items }) => (
        <section key={title} className="mt-14">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">{title}</h2>
          <ul className="mt-4 space-y-3 border-t border-border pt-5">
            {items.map((item) => (
              <li key={item} className="text-sm leading-relaxed text-muted-foreground">
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
