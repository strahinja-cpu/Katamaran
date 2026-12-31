import { Data } from "@/components/b/Contact";
import { b } from "@/content/b";
import { dataNotes } from "@/content/ui";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = () => pageMeta(b.dataTitle, dataNotes[0].text);

export default function Page() {
  return <Data />;
}
