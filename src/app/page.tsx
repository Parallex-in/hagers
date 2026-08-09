import { HomeHero } from "@/components/home-hero";

// Home = hero only. Reverted to the pre-R3 shader hero at the client's request
// (2026-08-05), and the Hoodies/Sweatpants tiles below the fold were removed
// with it. Matches his round-1 instruction: nothing below the hero on `/`.
export default function Home() {
  return <HomeHero />;
}
