# Hagers — brand + shop site

Next.js storefront for Hagers. Built by Rxventures.

## Run
```bash
npm install
npm run dev                 # http://localhost:3000
npm run build && npm start  # or: docker compose up -d  (:3202)
```

## Env (`.env.local`)
- `RESEND_API_KEY` — contact form email delivery
- `NEXT_PUBLIC_SHOPIFY_DOMAIN` — `xxxxxx.myshopify.com`
- `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN` — Shopify Storefront API access token
- `NEXT_PUBLIC_SHOPIFY_ENABLED` — `1` turns on Shopify pricing + Shopify checkout

Shopify is off by default: the site shows the prices in `src/lib/products.ts` and
the cart falls back to order-by-email/Instagram. With it on, Shopify becomes the
source of truth for price and payment — `src/lib/shopify.ts` builds a cart and
redirects to Shopify's hosted checkout. `NEXT_PUBLIC_*` values are inlined at
**build** time, so flipping the flag needs a rebuild, not a restart.

Sanity-check the product → Shopify variant mapping:
```bash
node scripts/check-shopify-map.mjs
```

## Content
- Catalogue (names, prices, colourways, images): `src/lib/products.ts`
- Shopify variant IDs: `src/lib/shopify.ts`
- Product photography + video: `public/images`, `public/videos`
