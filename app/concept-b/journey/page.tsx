import { Journey } from "@/components/b/Journey";
import { b } from "@/content/b";

import { pageMeta } from "@/lib/meta";

export const generateMetadata = () => pageMeta(b.journeyTitle, b.journeyText);

export default function Page() {
  return <Journey />;
}
