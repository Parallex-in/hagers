"use client";

import { useState } from "react";
import Link from "next/link";
import { ProductVisual } from "@/components/product-visual";
import { useCart } from "@/lib/cart";
import { formatINR, getProduct } from "@/lib/products";

const RAZORPAY_KEY = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function CartPage() {
  const { items, remove, setQty, clear, total } = useCart();
  const [paidId, setPaidId] = useState<string | null>(null);

  const lines = items
    .map((i) => {
      const p = getProduct(i.id);
      return p ? `${p.name} — ${i.size} × ${i.qty} — ${formatINR(p.price * i.qty)}` : "";
    })
    .filter(Boolean);
  const summary = [...lines, `Total: ${formatINR(total)}`].join("\n");

  // ponytail: client-only Razorpay (no order_id / signature verification) — add a
  // server order-creation endpoint when the backend exists.
  const payWithRazorpay = () => {
    const launch = () => {
      new window.Razorpay!({
        key: RAZORPAY_KEY,
        amount: Math.round(total * 100),
        currency: "INR",
        name: "Hagers",
        description: `${items.reduce((n, i) => n + i.qty, 0)} items`,
        notes: { order: summary.slice(0, 500) },
        theme: { color: "#141414" },
        handler: (res: { razorpay_payment_id: string }) => {
          setPaidId(res.razorpay_payment_id);
          clear();
        },
      }).open();
    };
    if (window.Razorpay) return launch();
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = launch;
    document.body.appendChild(s);
  };

  if (paidId) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Order placed</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-[-0.02em]">Payment received.</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Reference {paidId}. We&rsquo;ll confirm your order and delivery details by email.
        </p>
        <Link
          href="/t-shirts"
          className="mt-10 inline-block bg-foreground px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background"
        >
          Back to the shop
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="text-3xl font-semibold tracking-[-0.02em]">Your cart is empty.</h1>
        <p className="mt-4 text-sm text-muted-foreground">The collection is one click away.</p>
        <Link
          href="/t-shirts"
          className="mt-10 inline-block bg-foreground px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background"
        >
          Shop the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:py-20">
      <h1 className="text-3xl font-semibold tracking-[-0.02em]">Cart</h1>

      <ul className="mt-10 divide-y divide-border border-y border-border">
        {items.map((item) => {
          const p = getProduct(item.id);
          if (!p) return null;
          return (
            <li key={`${item.id}-${item.size}`} className="flex gap-5 py-6">
              <Link href={`/product/${p.id}`} className="shrink-0">
                <ProductVisual product={p} className="h-28 w-[5.6rem]" />
              </Link>
              <div className="flex flex-1 flex-wrap items-start justify-between gap-4">
                <div>
                  <Link href={`/product/${p.id}`} className="text-sm font-medium hover:underline">
                    {p.name}
                  </Link>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {p.colorway} · Size {item.size}
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex items-center border border-input">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() => setQty(item.id, item.size, item.qty - 1)}
                        className="px-3 py-1.5 text-sm hover:bg-secondary"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm">{item.qty}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() => setQty(item.id, item.size, item.qty + 1)}
                        className="px-3 py-1.5 text-sm hover:bg-secondary"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => remove(item.id, item.size)}
                      className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <span className="text-sm">{formatINR(p.price * item.qty)}</span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 flex items-baseline justify-between">
        <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Total</span>
        <span className="text-xl font-semibold">{formatINR(total)}</span>
      </div>

      <div className="mt-10 max-w-md">
        {RAZORPAY_KEY ? (
          <button
            onClick={payWithRazorpay}
            className="w-full bg-foreground px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85"
          >
            Pay {formatINR(total)}
          </button>
        ) : (
          <div className="border border-border bg-card p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Card &amp; UPI checkout is switching on shortly. Until then, order in one
              message — your cart goes with it.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={`mailto:hagers.shop@gmail.com?subject=${encodeURIComponent(
                  "Order — Hagers"
                )}&body=${encodeURIComponent(`Hi Hagers,\n\nI'd like to order:\n\n${summary}\n\nName:\nDelivery address:\nPhone:`)}`}
                className="bg-foreground px-6 py-3.5 text-center text-xs font-medium uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85"
              >
                Order by email
              </a>
              <a
                href="https://instagram.com/Hagers_shop"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-foreground px-6 py-3.5 text-center text-xs font-medium uppercase tracking-[0.2em] transition-colors hover:bg-secondary"
              >
                Order via Instagram DM
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
