import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { AskQuestion } from "@/components/ask-question";
import { BuyBox } from "@/components/buy-box";
import { CATEGORY_LABELS, formatINR, getProduct, PRODUCTS } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  return product
    ? { title: product.name, description: product.description }
    : { title: "Not found" };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const pairs = product.pairsWith
    .map(getProduct)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-20">
      <nav className="mb-8 text-xs uppercase tracking-[0.16em] text-muted-foreground">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/${product.category}`} className="hover:text-foreground">
          {CATEGORY_LABELS[product.category]}
        </Link>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <ProductGallery product={product} />

        <div className="md:pt-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            {CATEGORY_LABELS[product.category]} · {product.colorway}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{formatINR(product.price)}</p>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <BuyBox product={product} />

          <div className="mt-10 divide-y divide-border border-y border-border text-sm">
            <details className="group py-4" open>
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-medium">
                Fabric &amp; fit
                <span aria-hidden="true" className="shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <div className="mt-3 space-y-1.5 text-muted-foreground">
                <p>{product.style} · Made in India</p>
                <p>
                  Unisex, oversized fit — see the{" "}
                  <Link href="/size-guide" className="underline underline-offset-4 hover:text-foreground">size guide</Link>
                </p>
              </div>
            </details>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-medium">
                Care
                <span aria-hidden="true" className="shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">
                Cold wash, inside out, no tumble dry —{" "}
                <Link href="/care" className="underline underline-offset-4 hover:text-foreground">full instructions</Link>
              </p>
            </details>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 font-medium">
                Shipping &amp; returns
                <span aria-hidden="true" className="shrink-0 text-muted-foreground transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">
                Free India-wide delivery in 5–10 business days · not returnable —{" "}
                <Link href="/shipping-returns" className="underline underline-offset-4 hover:text-foreground">details</Link>
              </p>
            </details>
          </div>

          <AskQuestion product={product} />
        </div>
      </div>

      {pairs.length > 0 && (
        <section className="mt-24">
          <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Pairs well with
          </h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:max-w-xl md:gap-x-8">
            {pairs.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
