"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-foreground";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="mt-12 border border-border bg-card p-8">
        <p className="text-sm font-medium">Message sent.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Check your inbox for a confirmation — we&rsquo;ll reply there.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-12 max-w-xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Name
          </span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Email
          </span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Message
        </span>
        <textarea name="message" required rows={5} className={field} />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-foreground px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85 disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className="text-sm text-destructive">
          That didn&rsquo;t send. Try again, or email hagers.shop@gmail.com directly.
        </p>
      )}
    </form>
  );
}
