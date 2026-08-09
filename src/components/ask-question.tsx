"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";

/**
 * "Ask a question" box on the PDP — the client's ask (2026-08-06), the amazon
 * seller-question pattern.
 *
 * Posts to the existing /api/contact route rather than adding a second mail
 * path: it already sends the customer a receipt and the shop a copy, with the
 * header-injection guards in place. The only difference here is that the
 * product is stamped into the message body, so a question that arrives at
 * hagers.shop@gmail.com says which piece it is about.
 */
export function AskQuestion({ product }: { product: Product }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: `Question about ${product.name} (${product.id}):\n\n${form.get("message")}`,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="mt-10 border border-border bg-secondary/40 p-6">
        <p className="text-sm">
          Thanks — your question is with us. We&rsquo;ll reply by email, usually within a day.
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
        disabled={status === "sending"}
        className="mt-4 bg-foreground px-8 py-3 text-xs font-medium uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85 disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send question"}
      </button>
      {status === "error" && (
        <p className="mt-3 text-sm text-muted-foreground">
          That didn&rsquo;t send. Email us at hagers.shop@gmail.com and we&rsquo;ll pick it up.
        </p>
      )}
    </form>
  );
}
