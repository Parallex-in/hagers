import Link from "next/link";
import { HgMark } from "@/components/logo";
import { CATEGORY_ROUTES, SERVICE_LINKS } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1fr_auto_auto_auto] md:gap-20">
        <div>
          <div className="flex items-center gap-2.5">
            <HgMark className="text-[19px]" />
            <span className="text-sm font-semibold uppercase tracking-[0.28em]">Hagers</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            No logos. Just quality. Premium oversized essentials for the everyday.
          </p>
        </div>
        <nav className="flex flex-col gap-3 text-sm text-muted-foreground" aria-label="Shop">
          <span className="text-[11px] uppercase tracking-[0.2em]">Shop</span>
          {CATEGORY_ROUTES.map(({ slug, label }) => (
            <Link key={slug} href={`/${slug}`} className="hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
        <nav className="flex flex-col gap-3 text-sm text-muted-foreground" aria-label="Services">
          <span className="text-[11px] uppercase tracking-[0.2em]">Services</span>
          {SERVICE_LINKS.map(([label, href]) => (
            <Link key={href} href={href} className="hover:text-foreground">
              {label}
            </Link>
          ))}
          <Link href="/contact" className="hover:text-foreground">Contact</Link>
        </nav>
        <nav className="flex flex-col gap-3 text-sm text-muted-foreground" aria-label="Connect">
          <span className="text-[11px] uppercase tracking-[0.2em]">Connect</span>
          <Link href="/world" className="hover:text-foreground">World of Hagers</Link>
          <a
            href="https://instagram.com/Hagers_shop"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            Instagram — @Hagers_shop
          </a>
          <a href="mailto:hagers.shop@gmail.com" className="hover:text-foreground">
            hagers.shop@gmail.com
          </a>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-5 text-xs text-muted-foreground">
          <span>© 2026 Hagers</span>
          <span>Oversized essentials · Unisex · XS–2XL</span>
        </div>
      </div>
    </footer>
  );
}
