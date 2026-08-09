import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Delivery timelines, returns, and exchanges for Hagers orders across India.",
};

/*
 * NOTE: shipping rates, delivery windows, and the exchange policy below are
 * sensible DRAFT defaults — pending confirmation from the client before launch.
 */

const FAQS: [string, string][] = [
  [
    "Where do you deliver?",
    "Across India. Orders are dispatched from our warehouse within 48 hours and typically arrive in 5–7 working days, depending on your pincode.",
  ],
  [
    "What does shipping cost?",
    "₹99 flat. Free on orders above ₹1,999.",
  ],
  [
    "Can I return or exchange a piece?",
    "Yes — within 7 days of delivery, as long as it's unworn, unwashed, and has its tags. Size exchanges are free; write to us and we'll arrange pickup.",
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
    "I ordered by email or Instagram — how do I pay?",
    "We'll confirm your order and share payment details directly. Online checkout is coming soon.",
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
        version: India-wide delivery in 5–7 working days, and an easy 7-day exchange
        if the fit isn&rsquo;t right.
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
