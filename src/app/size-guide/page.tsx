import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Size guide",
  description: "Hagers oversized fit measurements — unisex, XS to 2XL.",
};

const th = "py-3 px-4 text-center text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground first:pl-0 first:text-left";
const td = "py-3 px-4 text-center text-sm first:pl-0 first:text-left";

/** Client's charts, 2026-07-18: columns = sizes, rows = measurements (inches). */
function SizeTable({
  sizes,
  rows,
}: {
  sizes: string[];
  rows: [string, (string | number)[]][];
}) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-t border-border">
        <thead>
          <tr className="border-b border-border">
            <th className={th}>Sizes</th>
            {sizes.map((s) => (
              <th key={s} className={th}>{s}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, values]) => (
            <tr key={label} className="border-b border-border">
              <td className={`${td} font-medium`}>{label}</td>
              {values.map((v, i) => (
                <td key={i} className={td}>{v}&Prime;</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Fit</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.02em]">Size guide</h1>
      <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
        Everything we make is cut oversized on purpose — sized to be roomy, not sized up.
        All measurements are garment measurements, in inches.
      </p>

      <h2 className="mt-14 text-sm font-semibold uppercase tracking-[0.2em]">Oversized T-Shirts</h2>
      <SizeTable
        sizes={["XS", "S", "M", "L", "XL", "2XL"]}
        rows={[
          ["Chest", [41, 43, 45, 47, 49, 51]],
          ["Length", [27, 27.5, 28, 28.5, 29, 30]],
          ["Shoulder", [20, 21, 22, 22.5, 23, 24]],
          ["Sleeve", [7.75, 8, 8.5, 9, 9.5, 9.5]],
        ]}
      />

      <h2 className="mt-14 text-sm font-semibold uppercase tracking-[0.2em]">Oversized Hoodies</h2>
      <SizeTable
        sizes={["S", "M", "L", "XL", "2XL"]}
        rows={[
          ["Chest", [44, 46, 48, 50, 52]],
          ["Length", [26, 27, 28, 29, 30]],
          ["Sleeve", [22, 22.5, 23, 23.5, 24]],
          ["Shoulder", [21, 22, 23, 24, 25]],
        ]}
      />

      <h2 className="mt-14 text-sm font-semibold uppercase tracking-[0.2em]">Sweatpants</h2>
      <SizeTable
        sizes={["S", "M", "L", "XL"]}
        rows={[
          ["Waist", ["26–30", "30–32", "32–34", "34–36"]],
          ["Hips", [35, 38, 40, 41]],
          ["Length", [39.5, 40, 41, 41.5]],
        ]}
      />

      <p className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
        Tip: if you don&rsquo;t find an exact match, go for the next size. Measurements may
        vary 1&Prime; (+ or &minus;).
      </p>

      <p className="mt-8 text-sm text-muted-foreground">
        Between sizes, or between fits? Message us on{" "}
        <a
          href="https://instagram.com/Hagers_shop"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          Instagram
        </a>{" "}
        with your height and usual size — we&rsquo;ll tell you exactly which to pick.
      </p>
    </div>
  );
}
