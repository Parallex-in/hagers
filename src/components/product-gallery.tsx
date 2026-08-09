"use client";

import { useCallback, useRef, useState } from "react";
import { ProductVisual } from "@/components/product-visual";
import type { Product } from "@/lib/products";

/**
 * Product image slider. The lead frame is the garment alone (no model) — the
 * client's ask — followed by the worn and fabric-detail views.
 *
 * Scroll-snap rather than a transform/index state machine: it gives native
 * touch and trackpad swiping for free, keeps the buttons to a one-line
 * scrollBy, and degrades to a plain scrollable strip if JS never runs.
 */
export function ProductGallery({ product }: { product: Product }) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const images = product.image ? [product.image, ...(product.gallery ?? [])] : [];

  const go = useCallback((dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  }, []);

  const onScroll = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  // thumbnail rail jumps straight to a frame (the amazon pattern the client asked
  // for); the scroller stays the single source of truth, onScroll syncs `index`
  const jump = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }, []);

  // no photography for this product yet — fall back to the SVG plate
  if (images.length === 0) {
    return <ProductVisual product={product} className="aspect-[4/5] h-auto w-full" />;
  }

  return (
    <div>
      {/* the arrows and counter anchor to THIS box, not the whole component —
          otherwise adding the thumbnail rail below drags them off the image */}
      <div className="relative">
      <div
        ref={ref}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* contain, not cover: these frames are a mix of 4:5 mains and
            near-square detail crops, and cover was cutting the garment (and the
            model's head) out of the square ones — "the images are so blurry we
            can't even see the ppl". The blurred copy fills the letterbox bars so
            they don't read as flat grey slabs beside the garment. */}
        {images.map((src, i) => (
          <div
            key={src}
            className="relative aspect-[4/5] w-full flex-none snap-center overflow-hidden bg-secondary"
          >
            <img
              src={src}
              alt=""
              aria-hidden="true"
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
            />
            <img
              src={src}
              alt={i === 0 ? product.name : `${product.name} — view ${i + 1}`}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-background/85 text-lg backdrop-blur transition-opacity hover:bg-background disabled:pointer-events-none disabled:opacity-0"
          >
            <span aria-hidden="true">&#8249;</span>
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={index >= images.length - 1}
            aria-label="Next image"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-background/85 text-lg backdrop-blur transition-opacity hover:bg-background disabled:pointer-events-none disabled:opacity-0"
          >
            <span aria-hidden="true">&#8250;</span>
          </button>
          <span className="absolute bottom-3 right-3 bg-background/85 px-2 py-1 text-[10px] tracking-[0.14em] backdrop-blur">
            {index + 1} / {images.length}
          </span>
        </>
      )}
      </div>

      {/* Thumbnail rail — client's ask (2026-08-06): "add those box to see other
          images like you see in amazon". Buttons, not a second scroller, so
          keyboard and screen readers get a real control per frame. */}
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => jump(i)}
              aria-label={`Show image ${i + 1} of ${images.length}`}
              aria-current={i === index}
              className={`relative aspect-[4/5] w-16 flex-none overflow-hidden border bg-secondary transition-colors md:w-20 ${
                i === index ? "border-foreground" : "border-border hover:border-foreground/40"
              }`}
            >
              <img
                src={src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
