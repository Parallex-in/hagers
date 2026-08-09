/**
 * Verifies every variant GID in src/lib/shopify.ts still resolves on the live
 * store, and that our displayed price matches Shopify's. GIDs change whenever a
 * product is recreated — a stale map means checkout fails at the money step.
 *
 *   node scripts/check-shopify-map.mjs        (reads .env.local)
 */
import { readFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n")
    .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
    .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()])
);

const DOMAIN = env.NEXT_PUBLIC_SHOPIFY_DOMAIN;
const TOKEN = env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN;
if (!DOMAIN || !TOKEN) {
  console.error("Missing NEXT_PUBLIC_SHOPIFY_DOMAIN / _STOREFRONT_TOKEN in .env.local");
  process.exit(1);
}

// The map is TS; pull the GIDs out textually rather than adding a build step.
const src = readFileSync(new URL("../src/lib/shopify.ts", import.meta.url), "utf8");
const entries = [];
for (const block of src.split(/^  "/m).slice(1)) {
  const id = block.slice(0, block.indexOf('"'));
  const price = Number(block.match(/price:\s*(\d+)/)?.[1]);
  const unconfirmed = /unconfirmed:\s*true/.test(block);
  for (const [, size, gid] of block.matchAll(/"?(XS|2XL|XL|S|M|L)"?:\s*V \+ "(\d+)"/g)) {
    entries.push({ id, size, price, unconfirmed, gid: `gid://shopify/ProductVariant/${gid}` });
  }
  // A regex that silently under-reads the map is a check that passes while
  // testing nothing — every GID in the block must have been claimed by a size.
  const total = [...block.matchAll(/V \+ "\d+"/g)].length;
  const parsed = entries.filter((e) => e.id === id).length;
  if (parsed !== total) {
    console.error(`Parser missed variants in "${id}": read ${parsed} of ${total} GIDs.`);
    process.exit(1);
  }
}

const res = await fetch(`https://${DOMAIN}/api/2024-10/graphql.json`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": TOKEN },
  body: JSON.stringify({
    query: `query($ids:[ID!]!){ nodes(ids:$ids){ ... on ProductVariant {
      id title availableForSale price{amount} product{title} } } }`,
    variables: { ids: entries.map((e) => e.gid) },
  }),
});
const body = await res.json();
if (body.errors) {
  console.error("Storefront API error:", JSON.stringify(body.errors));
  process.exit(1);
}

const byGid = new Map(body.data.nodes.filter(Boolean).map((n) => [n.id, n]));
const problems = [];

for (const e of entries) {
  const node = byGid.get(e.gid);
  if (!node) {
    problems.push(`${e.id}/${e.size}: GID no longer exists on the store`);
    continue;
  }
  if (!node.title.endsWith(`/ ${e.size}`))
    problems.push(`${e.id}/${e.size}: Shopify calls this "${node.title}" — size mismatch`);
  if (Number(node.price.amount) !== e.price)
    problems.push(`${e.id}/${e.size}: we show ₹${e.price}, Shopify charges ₹${node.price.amount}`);
}

console.log(`Checked ${entries.length} variants across ${new Set(entries.map((e) => e.id)).size} products.`);

const unconfirmed = [...new Set(entries.filter((e) => e.unconfirmed).map((e) => e.id))];
if (unconfirmed.length) {
  console.log(`\nUNCONFIRMED colourway match (checkout refuses these): ${unconfirmed.join(", ")}`);
  console.log("  Ask the client which Shopify product each really is, then drop the flag.");
}

const oos = entries.filter((e) => byGid.get(e.gid)?.availableForSale === false);
if (oos.length) console.log(`\nOut of stock: ${oos.map((e) => `${e.id}/${e.size}`).join(", ")}`);

if (problems.length) {
  console.error(`\n${problems.length} PROBLEM(S):`);
  for (const p of problems) console.error("  " + p);
  process.exit(1);
}
console.log("\nMap is in sync with the live store.");
