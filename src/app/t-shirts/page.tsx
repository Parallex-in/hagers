import { CategoryPage, CATEGORY_COPY } from "@/components/category-page";

export const metadata = {
  title: "T-Shirts",
  description: CATEGORY_COPY["t-shirts"].line,
};

export default function TShirtsPage() {
  return <CategoryPage category="t-shirts" />;
}
