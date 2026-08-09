import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";

// Pilot URL; move to the client's own domain (likely hagers.shop) when they register one
const BASE_URL = "https://hagers.rxventures.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: BASE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/collections`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...(["t-shirts", "hoodies", "pants"] as const).map((slug) => ({
      url: `${BASE_URL}/${slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...PRODUCTS.map((p) => ({
      url: `${BASE_URL}/product/${p.id}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: `${BASE_URL}/world`, lastModified, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE_URL}/size-guide`, lastModified, changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${BASE_URL}/care`, lastModified, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE_URL}/shipping-returns`, lastModified, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${BASE_URL}/contact`, lastModified, changeFrequency: "monthly" as const, priority: 0.5 },
  ];
}
