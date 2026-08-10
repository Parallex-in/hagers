"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HgMark } from "@/components/logo";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/lib/cart";
import {
  CATEGORY_ROUTES,
  DARK_HERO_ROUTES,
  HERO_ROUTES,
  SCRIM_HERO_ROUTES,
  SERVICE_LINKS,
} from "@/lib/nav";

/**
 * Gucci-pattern top bar: "+ Contact Us" left, stacked monogram + wordmark
 * dead-centre, Menu + Cart right. Transparent over page heroes, solid once
 * scrolled. Cart is hidden on the landing page (client decision) — it appears
 * once you're shopping.
 *
 * R3: the Menu used to be a full-screen overlay with a second fabric shader
 * filling its right column. The client asked for a small right-hand sidebar
 * and no side animation, so it's now a Sheet (base-ui Dialog). That also
 * brings the focus trap, Escape-to-close, role="dialog", click-outside and
 * scroll lock that the hand-rolled overlay never had.
 */
export function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // The drawer slides in UNDER a stationary cursor, so whichever link lands
  // beneath it takes :hover and reads as selected — the client reported exactly
  // this ("even if my cursor is not on em, it's like getting opted to that
  // option"). Hover styling stays disarmed until the pointer actually moves
  // inside the panel.
  const [hoverArmed, setHoverArmed] = useState(false);

  // No `&& !open` any more: the full-screen overlay is gone, so the bar no
  // longer needs to go solid — doing so would flash it under the backdrop
  // while the drawer slides in.
  const overHero = HERO_ROUTES.includes(pathname) && !scrolled;
  // cream nav, no scrim — the category video banners are dark by design
  const darkHero = overHero && DARK_HERO_ROUTES.includes(pathname);
  const showShopLinks = pathname !== "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Base UI can't see route changes, so this stays. Body scroll locking is
  // now handled by the Sheet's modal behaviour — the old manual effect is gone.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (open) setHoverArmed(false);
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          overHero
            ? "border-b border-transparent bg-transparent"
            : "border-b border-border bg-background/92 backdrop-blur"
        } ${darkHero ? "text-cream" : ""}`}
      >
        {/* Over a hero the bar is transparent with ink text, which is only safe
            while whatever is underneath stays light. R3 darkened the
            /collections panels and the centre mark dropped to 1.8:1 — the nav
            was effectively invisible. This scrim guarantees a light bed for the
            ink regardless of the photography behind it, here and on the
            full-bleed home hero. */}
        {overHero && SCRIM_HERO_ROUTES.includes(pathname) && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/85 via-background/45 to-transparent"
          />
        )}
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center px-5 py-3 md:px-8">
          <div className="flex items-center">
            <Link
              href="/contact"
              className="text-[13px] font-medium tracking-[0.08em] transition-opacity hover:opacity-60 md:text-[14px]"
            >
              <span aria-hidden="true">+&ensp;</span>
              <span className="hidden sm:inline">Contact Us</span>
              <span className="sm:hidden">Contact</span>
            </Link>
          </div>

          {/* Lockup stepped down ~20% (client, 2026-08-06: "make the size of
              this a little more small"). No `text-foreground` on dark heroes —
              it has to inherit the cream set on <header>. */}
          <Link
            href="/"
            className={`flex flex-col items-center gap-1 ${darkHero ? "" : "text-foreground"}`}
          >
            <HgMark
              className={`transition-all duration-300 ${scrolled ? "text-[15px]" : "text-[19px] md:text-[20px]"}`}
            />
            <span
              className={`font-semibold uppercase leading-none tracking-[0.34em] transition-all duration-300 ${
                scrolled ? "text-[10px]" : "text-[11px] md:text-[12px]"
              }`}
            >
              Hagers
            </span>
          </Link>

          <div className="flex items-center justify-end gap-4 md:gap-7">
            {showShopLinks && (
              <>
                <Link
                  href="/size-guide"
                  className="text-[13px] font-medium tracking-[0.08em] transition-opacity hover:opacity-60 md:text-[14px]"
                >
                  <span className="hidden md:inline">Size Guide</span>
                  <span className="md:hidden">Sizes</span>
                </Link>
                <Link
                  href="/cart"
                  className="text-[13px] font-medium tracking-[0.08em] transition-opacity hover:opacity-60 md:text-[14px]"
                >
                  Cart{count > 0 ? ` (${count})` : ""}
                </Link>
              </>
            )}
            <SheetTrigger
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex items-center gap-2.5 text-[13px] font-medium tracking-[0.08em] transition-opacity hover:opacity-60 md:text-[14px]"
            >
              <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0.5 h-px w-5 bg-current transition-transform duration-300 ${
                    open ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[11px] h-px w-5 bg-current transition-transform duration-300 ${
                    open ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </SheetTrigger>
          </div>
        </div>
      </header>

      {/* The drawer portals above the header, so the trigger underneath it is
          unreachable while open — hence its own Close control. showCloseButton
          is off because the shadcn default (ghost Button + lucide X) is a
          different visual language from this header's typographic controls. */}
      <SheetContent side="right" showCloseButton={false} className="bg-background px-7 pb-8 pt-24">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetClose className="absolute right-5 top-5 text-[13px] font-medium tracking-[0.08em] transition-opacity hover:opacity-60 md:text-[14px]">
          Close
        </SheetClose>
        <nav
          className={`flex flex-col ${hoverArmed ? "nav-hover-armed" : ""}`}
          onPointerMove={() => setHoverArmed(true)}
        >
          <Link
            href="/collections"
            className="mb-5 w-fit text-[11px] uppercase tracking-[0.3em] text-muted-foreground transition-colors"
          >
            Shop — all collections
          </Link>
          {CATEGORY_ROUTES.map(({ slug, label }) => (
            <Link
              key={slug}
              href={`/${slug}`}
              className="block py-1.5 text-3xl font-semibold tracking-[-0.02em] transition-opacity"
            >
              {label}
            </Link>
          ))}
          <div className="mt-9 flex flex-col gap-3 text-sm text-muted-foreground">
            <Link href="/world" className="w-fit transition-colors">
              World of Hagers
            </Link>
            {SERVICE_LINKS.map(([label, href]) => (
              <Link key={href} href={href} className="w-fit transition-colors">
                {label}
              </Link>
            ))}
            <Link href="/contact" className="w-fit transition-colors">
              Contact
            </Link>
            <Link href="/cart" className="w-fit transition-colors">
              Cart{count > 0 ? ` (${count})` : ""}
            </Link>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
