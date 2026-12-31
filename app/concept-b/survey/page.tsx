import { Survey } from "@/components/b/Survey";
import { b } from "@/content/b";
import { formUi } from "@/content/ui";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = () => pageMeta(b.surveyTitle, formUi.surveyLead);

export default function Page() {
  return <Survey />;
}
