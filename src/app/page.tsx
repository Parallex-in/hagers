import { HomeHero } from "@/components/home-hero";

// Home = cover only. The client has now said this twice — 2026-08-05 ("only want
// this much like in the image for hompage") and again on 08-11 after a band
// experiment: "I meant a picture for that, not changing the whole homepage".
// His category images belong on the category pages, not here.
export default function Home() {
  return <HomeHero />;
}
