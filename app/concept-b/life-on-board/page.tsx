import { Life } from "@/components/b/Life";
import { b } from "@/content/b";

import { pageMeta } from "@/lib/meta";

export const generateMetadata = () => pageMeta(b.lifeTitle, b.lifeText);

export default function Page() {
  return <Life />;
}
