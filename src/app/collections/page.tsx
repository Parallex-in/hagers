import type { Metadata } from "next";
import { CollectionsContent } from "./collections-content";

export const metadata: Metadata = {
  title: "Collections",
  description: "T-Shirts, Hoodies, Pants — premium oversized essentials. Choose a collection.",
};

export default function CollectionsPage() {
  return <CollectionsContent />;
}
