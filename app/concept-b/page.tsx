import { Home } from "@/components/b/Home";
import { b } from "@/content/b";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = () => pageMeta(b.homeTitle, b.homeText);

export default function Page() {
  return <Home />;
}
