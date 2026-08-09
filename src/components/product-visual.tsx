import { GarmentPlate } from "@/components/garment-plate";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/products";

/**
 * Real product photo when we have one, GarmentPlate SVG placeholder otherwise.
 * object-cover in a fixed frame keeps every grid cell uniformly filled —
 * no stretching, no gaps (client feedback R2).
 */
export function ProductVisual({ product, className }: { product: Product; className?: string }) {
  if (!product.image) return <GarmentPlate product={product} className={className} />;
  return (
    <img
      src={product.image}
      alt={product.name}
      loading="lazy"
      className={cn("object-cover", className)}
    />
  );
}
