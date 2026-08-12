import { HomeBands } from "@/components/home-bands";
import { HomeHero } from "@/components/home-hero";

// Cover, then a band per category. The bands went away on 2026-08-05 at the
// client's request ("only want this much like in the image for hompage") and
// came back on 08-11 when he asked for his own homepage images to be placed.
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeBands />
    </>
  );
}
