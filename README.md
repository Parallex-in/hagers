# Hagers — brand + shop site (Rxventures client #1)

Frontend-only e-commerce site. Scope + decisions: `../CLIENT_BRIEF.md`.
Stack cloned from `~/SI-26/website/rxventure` per the pilot playbook.

## Run
```bash
npm install
npm run build && ./node_modules/.bin/next start -p 3599   # or: docker compose up -d (:3202)
```

## Env (`.env.local`)
- `RESEND_API_KEY` — contact form (sends via verified rxventures.in domain, notifies hagers.shop@gmail.com)
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` — client's Razorpay key. Unset → cart shows the
  order-by-email/Instagram fallback. Set → client-side Razorpay checkout
  (no order_id/verification yet; add a server order endpoint when a backend exists).

## Swapping in real product photos
Product imagery is the `GarmentPlate` component (line-art silhouette on the
colorway swatch) — replace its usage in `product-card.tsx`, `product/[id]/page.tsx`,
and `cart/page.tsx` with `<Image>` once the client sends photography.
Catalog lives in `src/lib/products.ts`.
