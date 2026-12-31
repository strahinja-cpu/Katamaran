import { Stories } from "@/components/b/Stories";
import { b } from "@/content/b";
import { storyUi } from "@/content/stories";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = () => pageMeta(b.storiesTitle, storyUi.intro);

export default function Page() {
  return <Stories />;
}
