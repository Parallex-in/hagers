import type { Metadata } from "next";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Questions about an order, sizing, or the brand — write to Hagers.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Contact</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-[-0.02em]">Write to us.</h1>
      <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
        Orders, sizing, returns, or anything else — send a message and we&rsquo;ll reply
        by email. For the fastest answer, DM{" "}
        <a
          href="https://instagram.com/Hagers_shop"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          @Hagers_shop
        </a>{" "}
        on Instagram.
      </p>
      <ContactForm />
    </div>
  );
}
