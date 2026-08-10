"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { SHOP_EMAIL, composeMail } from "@/lib/mailto";

/**
 * "Ask a question" box on the PDP — the client's ask (2026-08-06), the amazon
 * seller-question pattern.
 *
 * Shares the mailto path with the contact form rather than adding a second one.
 * The product is stamped into the subject, so a question landing in the shop's
 * inbox says which piece it is about.
 */
export function AskQuestion({ product }: { product: Product }) {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.location.href = composeMail({
      subject: `Question about ${product.name}`,
      name: String(d.get("name")),
      email: String(d.get("email")),
      message: String(d.get("message")),
    });
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="mt-10 border border-border bg-secondary/40 p-6">
        <p className="text-sm">
          Your mail app should have opened — send it from there and we&rsquo;ll reply, usually
          within a day. If nothing opened, write to{" "}
          <a href={`mailto:${SHOP_EMAIL}`} className="underline underline-offset-4">
            {SHOP_EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 border border-border bg-secondary/40 p-6">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">Ask about this piece</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Sizing, fabric, delivery — ask and we&rsquo;ll answer by email.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <input
          name="name"
          required
          placeholder="Your name"
          className="border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-foreground"
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Your email"
          className="border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-foreground"
        />
      </div>
      <textarea
        name="message"
        required
        rows={3}
        placeholder={`What would you like to know about the ${product.colorway.toLowerCase()}?`}
        className="mt-3 w-full resize-y border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-foreground"
      />
      <button
        type="submit"
        className="mt-4 bg-foreground px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85"
      >
        Send question
      </button>
    </form>
  );
}
