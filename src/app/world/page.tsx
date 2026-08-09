import type { Metadata } from "next";
import { WorldContent } from "./world-content";

export const metadata: Metadata = {
  title: "World of Hagers",
  description:
    "Hagers is a commitment to craftsmanship, accessibility, and quiet confidence — premium oversized essentials without the luxury price.",
};

export default function WorldPage() {
  return <WorldContent />;
}
