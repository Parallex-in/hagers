import type { Metadata } from "next";
import { Archivo, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/header";
import { SiteShell } from "@/components/site-shell";
import { SITE_URL } from "@/lib/site";

const archivo = Archivo({
  variable: "--font-sans",
  subsets: ["latin"],
});

// the H|G brand mark's serif
const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  weight: "500",
  subsets: ["latin"],
});

const SITE_DESCRIPTION =
  "Premium oversized essentials — heavyweight fabrics, clean silhouettes, no loud logos. Unisex, XS to 2XL.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hagers — Quiet Luxury. Built for the Everyday.",
    template: "%s — Hagers",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Hagers",
    title: "Hagers — Quiet Luxury. Built for the Everyday.",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hagers — Quiet Luxury. Built for the Everyday.",
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${cormorant.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        <CartProvider>
          <Header />
          <SiteShell>{children}</SiteShell>
        </CartProvider>
      </body>
    </html>
  );
}
