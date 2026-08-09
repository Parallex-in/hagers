import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Placeholder product imagery, by design: an ink-line garment silhouette on the
 * product's actual colorway swatch. Swap for photography by replacing this
 * component's usage with <Image> once the client sends real shots.
 */
export function GarmentPlate({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const stroke = product.darkSwatch ? "rgba(245,245,247,0.85)" : "rgba(20,20,20,0.72)";
  const cargo = product.style.includes("cargo");

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ background: product.swatch }}
      role="img"
      aria-label={`${product.name} — ${product.colorway}`}
    >
      <svg
        viewBox="0 0 200 250"
        className="absolute inset-0 h-full w-full p-[12%]"
        fill="none"
        stroke={stroke}
        strokeWidth={3}
        strokeLinejoin="round"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {product.category === "t-shirts" && (
          <>
            <path d="M78 36 Q100 48 122 36 L156 52 L170 92 L142 102 L138 82 L140 214 L60 214 L62 82 L58 102 L30 92 L44 52 Z" />
            <path d="M80 36 Q100 58 120 36" />
          </>
        )}
        {product.category === "hoodies" && (
          <>
            <path d="M70 46 Q100 22 130 46 L164 62 L178 150 L150 158 L146 108 L148 218 L52 218 L54 108 L50 158 L22 150 L36 62 Z" />
            <path d="M76 46 Q100 72 124 46" />
            <path d="M92 74 L90 96 M108 74 L110 96" />
            <path d="M72 170 L128 170 L136 206 L64 206 Z" />
          </>
        )}
        {product.category === "pants" && (
          <>
            <path d="M64 34 L136 34 L148 216 L108 216 L100 92 L92 216 L52 216 Z" />
            <path d="M65 50 L135 50" />
            <path d="M100 50 L100 68" />
            {cargo && <path d="M112 128 L140 130 L138 156 L110 154 Z" />}
          </>
        )}
      </svg>
    </div>
  );
}
