"use client";

import { useState, type FormEvent } from "react";
import { SHOP_EMAIL, composeMail } from "@/lib/mailto";

type Status = "idle" | "sent";

const field =
  "w-full border border-input bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-foreground";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.location.href = composeMail({
      subject: "Hagers enquiry",
      name: String(d.get("name")),
      email: String(d.get("email")),
      message: String(d.get("message")),
    });
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="mt-12 border border-border bg-card p-8">
        <p className="text-sm font-medium">Your mail app should have opened.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Send the message from there and we&rsquo;ll reply to it. If nothing opened, write to{" "}
          <a href={`mailto:${SHOP_EMAIL}`} className="underline underline-offset-4">
            {SHOP_EMAIL}
          </a>
          .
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
        className="bg-foreground px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-background transition-opacity hover:opacity-85"
      >
        Send message
      </button>
      <p className="text-sm text-muted-foreground">
        Opens your mail app. Prefer to write directly?{" "}
        <a href={`mailto:${SHOP_EMAIL}`} className="underline underline-offset-4">
          {SHOP_EMAIL}
        </a>
      </p>
    </form>
  );
}
