import { CategoryPage, CATEGORY_COPY } from "@/components/category-page";

export const metadata = {
  title: "Pants",
  description: CATEGORY_COPY.pants.line,
};

export default function PantsPage() {
  return <CategoryPage category="pants" />;
}
