import { notFound } from "next/navigation";
import { StoryPage } from "@/components/b/StoryPage";
import { storyBySlug } from "@/content/stories";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const story = storyBySlug.get((await params).slug);
  return story ? pageMeta(story.title, story.blurb) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!storyBySlug.has(slug)) notFound();
  return <StoryPage slug={slug} />;
}
