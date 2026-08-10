/**
 * Contact goes straight to the shop's inbox via the visitor's own mail client.
 *
 * This replaced the Resend-backed /api/contact route on 2026-08-10: the client
 * now hosts the site himself, and our Resend key (which sends as rxventures.in)
 * can't travel with it. A mailto needs no server, no key and no third party, so
 * it keeps working wherever the site is deployed.
 *
 * Trade-off worth knowing: if the visitor has no mail client configured, nothing
 * opens — so every caller must also show SHOP_EMAIL as plain text.
 */
export const SHOP_EMAIL = "hagers.shop@gmail.com";

export function composeMail(opts: {
  subject: string;
  name: string;
  email: string;
  message: string;
}) {
  const body = `${opts.message}\n\n—\n${opts.name}\n${opts.email}`;
  return `mailto:${SHOP_EMAIL}?subject=${encodeURIComponent(opts.subject)}&body=${encodeURIComponent(body)}`;
}
