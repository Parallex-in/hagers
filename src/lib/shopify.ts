import type { CartItem } from "@/lib/cart";
import type { Size } from "@/lib/products";

/**
 * Headless CHECKOUT only. products.ts stays the design source (copy, imagery,
 * pairings); Shopify owns price, stock and payment. Flipping SHOPIFY_ENABLED on
 * switches BOTH the displayed price and the pay button — never one without the
 * other, or the customer sees one number and is charged another.
 */
const DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN;
const TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN;

export const SHOPIFY_ENABLED =
  process.env.NEXT_PUBLIC_SHOPIFY_ENABLED === "1" && !!DOMAIN && !!TOKEN;

export type ShopifyEntry = {
  handle: string;
  /** Shopify's price — authoritative when SHOPIFY_ENABLED */
  price: number;
  /** true → colourway match with our catalogue is a guess, not confirmed by the client */
  unconfirmed?: boolean;
  variants: Partial<Record<Size, string>>;
};

const V = "gid://shopify/ProductVariant/";

/** Generated from the live Storefront catalogue 2026-08-09. Re-check with
 *  `node scripts/check-shopify-map.mjs` — GIDs change if a product is recreated. */
export const SHOPIFY_VARIANTS: Record<string, ShopifyEntry> = {
  "tee-black": {
    handle: "classic-heavyweight-black-crewneck-t-shirt",
    price: 799,
    variants: {
      XS: V + "52300710805794", S: V + "52300710838562", M: V + "52300710969634",
      L: V + "52300710936866", XL: V + "52300710904098", "2XL": V + "52300710871330",
    },
  },
  "tee-white": {
    handle: "classic-heavyweight-white-crewneck-t-shirt",
    price: 799,
    variants: {
      XS: V + "52300713001250", S: V + "52300712968482", M: V + "52300712935714",
      L: V + "52300712902946", XL: V + "52300712870178", "2XL": V + "52300712837410",
    },
  },
  "tee-brown": {
    handle: "heavyweight-chocolate-brown-oversized-crewneck-t-shirt",
    price: 799,
    variants: {
      XS: V + "52300721684770", S: V + "52300721652002", M: V + "52300721619234",
      L: V + "52300721586466", XL: V + "52300721553698", "2XL": V + "52300721520930",
    },
  },
  // Confirmed 2026-08-10, not by elimination: the Storefront image on his
  // "Pearl Blue" listing is byte-for-byte the same navy studio shot we ship as
  // tee-navy.jpg. Same garment, he just named it oddly in his admin. Our
  // display name stays "Navy Blue" — it's what the photo actually is.
  "tee-navy": {
    handle: "heavyweight-pearl-blue-oversized-crewneck-t-shirt",
    price: 799,
    variants: {
      XS: V + "52300720734498", S: V + "52300720701730", M: V + "52300720668962",
      L: V + "52300720636194", XL: V + "52300720603426", "2XL": V + "52300720570658",
    },
  },
  "hoodie-black": {
    handle: "gauge-black-oversized-hoodie",
    price: 1499,
    variants: {
      XS: V + "52300634816802", S: V + "52300634849570", M: V + "52300634882338",
      L: V + "52300634915106", XL: V + "52300634947874", "2XL": V + "52300634980642",
    },
  },
  "hoodie-dark-green": {
    handle: "gauge-dark-green-fleece-hoodie",
    price: 1499,
    variants: {
      XS: V + "52300637536546", S: V + "52300637569314", M: V + "52300637602082",
      L: V + "52300637634850", XL: V + "52300637667618", "2XL": V + "52300637700386",
    },
  },
  "hoodie-sky-blue": {
    handle: "gauge-sky-blue-oversized-hoodie",
    price: 1499,
    variants: {
      XS: V + "52300638028066", S: V + "52300638060834", M: V + "52300638191906",
      L: V + "52300638159138", XL: V + "52300638126370", "2XL": V + "52300638093602",
    },
  },
  // Confirmed 2026-08-10: his Storefront images for this listing are the same
  // white-hoodie set he sent us on 08-08/08-10, so the fourth hoodie is White,
  // not the Aqua Green we had from his 08-04 photo. Catalogue renamed to match.
  "hoodie-white": {
    handle: "gauge-white-oversized-hoodie",
    price: 1499,
    variants: {
      XS: V + "52300634095906", S: V + "52300634063138", M: V + "52300634030370",
      L: V + "52300633997602", XL: V + "52300633964834", "2XL": V + "52300633932066",
    },
  },
  "pants-black": {
    handle: "gauge-black-cuffed-sweatpants",
    price: 1299,
    variants: {
      XS: V + "52300631769378", S: V + "52300631736610", M: V + "52300631703842",
      L: V + "52300631671074", XL: V + "52300631638306",
    },
  },
  "pants-slate-grey": {
    handle: "gauge-charcoal-grey-straight-hem-sweatpants",
    price: 1299,
    variants: {
      XS: V + "52300631965986", S: V + "52300632064290", M: V + "52300632097058",
      L: V + "52300632031522", XL: V + "52300631998754",
    },
  },
  "pants-off-white": {
    handle: "off-white-sweatpants",
    price: 1299,
    variants: {
      XS: V + "52300630753570", S: V + "52300630786338", M: V + "52300630819106",
      L: V + "52300630851874", XL: V + "52300630884642",
    },
  },
  "pants-brown": {
    handle: "gauge-chocolate-brown-cuffed-jogger-sweatpants",
    price: 1399,
    variants: {
      XS: V + "52300632490274", S: V + "52300632523042", M: V + "52300632555810",
      L: V + "52300632588578", XL: V + "52300632621346",
    },
  },
};

const CART_CREATE = `mutation($lines:[CartLineInput!]!){
  cartCreate(input:{lines:$lines}){
    cart{ checkoutUrl }
    userErrors{ field message }
  }
}`;

/** Builds a Shopify cart and returns the hosted checkout URL to redirect to. */
export async function createCheckout(items: CartItem[]): Promise<string> {
  if (!SHOPIFY_ENABLED) throw new Error("Shopify checkout is not enabled.");

  const lines = items.map((item) => {
    const entry = SHOPIFY_VARIANTS[item.id];
    const merchandiseId = entry?.variants[item.size];
    if (!entry || !merchandiseId)
      throw new Error(`No Shopify variant for ${item.id} in size ${item.size}.`);
    if (entry.unconfirmed)
      throw new Error(`${item.id} is not confirmed against the Shopify catalogue yet.`);
    return { merchandiseId, quantity: item.qty };
  });
  if (lines.length === 0) throw new Error("Cart is empty.");

  const res = await fetch(`https://${DOMAIN}/api/2024-10/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": TOKEN!,
    },
    body: JSON.stringify({ query: CART_CREATE, variables: { lines } }),
  });
  if (!res.ok) throw new Error(`Shopify returned ${res.status}.`);

  const body = await res.json();
  const errors = body.errors ?? body.data?.cartCreate?.userErrors;
  if (errors?.length) throw new Error(errors[0].message ?? "Shopify rejected the cart.");

  const url = body.data?.cartCreate?.cart?.checkoutUrl;
  if (!url) throw new Error("Shopify did not return a checkout URL.");
  return url;
}
