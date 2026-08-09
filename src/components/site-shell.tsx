"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/footer";
import { HERO_ROUTES } from "@/lib/nav";

/** Hero pages run full-bleed under the fixed header; others need clearance. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHero = HERO_ROUTES.includes(pathname);
  return (
    <>
      <main className={`flex-1 ${isHero ? "" : "pt-20 md:pt-24"}`}>{children}</main>
      <Footer />
    </>
  );
}
