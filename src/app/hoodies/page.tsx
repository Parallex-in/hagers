import { CategoryPage, CATEGORY_COPY } from "@/components/category-page";

export const metadata = {
  title: "Hoodies",
  description: CATEGORY_COPY.hoodies.line,
};

export default function HoodiesPage() {
  return <CategoryPage category="hoodies" />;
}
