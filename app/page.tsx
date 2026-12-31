import { Review } from "@/components/review/Review";
import { review } from "@/content/review";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = () => pageMeta(review.title, review.intro);

export default function Page() {
  return <Review />;
}
