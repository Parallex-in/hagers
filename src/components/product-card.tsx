import Link from "next/link";
import { ProductVisual } from "@/components/product-visual";
import { formatINR, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="overflow-hidden bg-secondary">
        <ProductVisual
          product={product}
          className="aspect-[4/5] h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-medium">{product.name}</h3>
        <span className="shrink-0 text-sm text-muted-foreground">{formatINR(product.price)}</span>
      </div>
      <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        {product.colorway}
      </p>
    </Link>
  );
}
