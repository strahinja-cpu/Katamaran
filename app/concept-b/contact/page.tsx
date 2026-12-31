import { Contact } from "@/components/b/Contact";
import { b } from "@/content/b";
import { contactUi } from "@/content/ui";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = () => pageMeta(b.contactTitle, contactUi.status);

export default function Page() {
  return <Contact />;
}
