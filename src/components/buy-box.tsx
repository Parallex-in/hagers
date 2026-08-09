"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { CATEGORY_SIZES, type Product, type Size } from "@/lib/products";

export function BuyBox({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState<Size | null>(null);
  const [added, setAdded] = useState(false);
  const [needSize, setNeedSize] = useState(false);

  const handleAdd = () => {
    if (!size) {
      setNeedSize(true);
      return;
    }
    add(product.id, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="mt-8">
      <div className="flex items-baseline justify-between">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Size</p>
        {needSize && !size && (
          <p className="text-xs text-destructive">Select a size first</p>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Select size">
        {CATEGORY_SIZES[product.category].map((s) => (
          <button
            key={s}
            onClick={() => {
              setSize(s);
              setNeedSize(false);
            }}
            aria-pressed={size === s}
            className={`h-11 w-12 border text-sm transition-colors ${
              size === s
                ? "border-foreground bg-foreground text-background"
                : "border-input hover:border-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <button
        onClick={handleAdd}
        className="mt-6 w-full max-w-md bg-foreground px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85"
      >
        {added ? "Added to cart ✓" : "Add to cart"}
      </button>
      {added && (
        <p className="mt-3 text-sm text-muted-foreground">
          <Link href="/cart" className="underline underline-offset-4 hover:text-foreground">
            View cart
          </Link>{" "}
          or keep browsing.
        </p>
      )}
    </div>
  );
}
