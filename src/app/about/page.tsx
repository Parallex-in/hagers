import { redirect } from "next/navigation";

/** /about became /world in the v2 Gucci-structure redesign. */
export default function AboutPage() {
  redirect("/world");
}
