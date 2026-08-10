import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Delivery timelines, returns, and exchanges for Hagers orders across India.",
};

/*
 * Delivery window and the no-returns policy confirmed by the client 2026-08-10.
 * They replaced the draft defaults this page shipped with (5–7 days, 7-day
 * returns), which were ours, not his.
 *
 * Shipping cost is read off the live store, not invented: his Shopify has one
 * rate, "Standard" at ₹0, verified against an Indian address. If he ever adds a
 * paid rate, this line has to change with it — the number here and the number
 * at checkout must agree.
 */

const FAQS: [string, string][] = [
  [
    "Where do you deliver?",
    "Across India. Orders typically arrive in 5–10 business days, depending on your pincode.",
  ],
  [
    "What does shipping cost?",
    "Nothing — shipping is free on every order, anywhere in India.",
  ],
  [
    "Can I return a piece?",
    "No. Pieces aren't returnable once delivered, so please check the size guide before ordering — it has exact garment measurements. If your order arrives damaged or isn't what you ordered, write to hagers.shop@gmail.com and we'll put it right.",
  ],
  [
    "How do I get the right size?",
    "Our pieces are cut oversized by design — take your usual size for the intended fit, or size down for something closer to regular. The size guide has exact garment measurements.",
  ],
  [
    "How do I care for heavyweight cotton and fleece?",
    "Cold wash, inside out, no tumble dry. The care page covers each fabric in detail.",
  ],
  [
    "How do I pay?",
    "Checkout is online and secure — card and UPI, handled by Shopify. You'll get an order confirmation by email as soon as it goes through.",
  ],
];

export default function ShippingReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Services</p>
      <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.02em] md:text-5xl">
        Shipping &amp; returns
      </h1>
      <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
        Every order is packed with the same care the pieces are made with. The short
        version: free India-wide delivery in 5&ndash;10 business days. Pieces aren&rsquo;t
        returnable, so check the size guide before you order.
      </p>

      <div className="mt-12 divide-y divide-border border-y border-border">
        {FAQS.map(([q, a]) => (
          <details key={q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 text-[15px] font-medium">
              {q}
              <span
                aria-hidden="true"
                className="shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>

      <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
        Anything else —{" "}
        <Link href="/contact" className="underline underline-offset-4 hover:text-foreground">
          contact us
        </Link>{" "}
        or write to{" "}
        <a href="mailto:hagers.shop@gmail.com" className="underline underline-offset-4 hover:text-foreground">
          hagers.shop@gmail.com
        </a>
        . Policies take effect from launch.
      </p>
    </div>
  );
}
