import { VersionA } from "@/components/a/VersionA";
import { a } from "@/content/a";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = () => pageMeta(a.metaTitle, a.metaText);

export default function Page() {
  return <VersionA />;
}
