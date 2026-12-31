"use client";

import { Art } from "@/components/shared/Art";
import { b } from "@/content/b";
import { type Story, stories, storyUi } from "@/content/stories";
import { LocalLink, PageTitle, useLocale } from "@/lib/locale";
import { stops } from "@/lib/places";
import page from "./Page.module.css";
import styles from "./Stories.module.css";

const [feature, ...archive] = stories;
const placeOf = (story: Story) => stops.find((s) => s.id === story.stop)?.place;

export function Stories() {
  const { t } = useLocale();
  return (
    <>
      <PageTitle title={b.storiesTitle} />
      <header className={page.head} data-keep="head">
        <h1>{t(storyUi.heading)}</h1>
        <p>{t(storyUi.intro)}</p>
      </header>
      <article className={styles.feature} data-keep="feature">
        <Art name={feature.art} sizes="100vw" priority />
        <div>
          <h2>{t(feature.title)}</h2>
          <div>
            <p>{t(feature.blurb)}</p>
            <StoryLink story={feature} />
          </div>
        </div>
      </article>
      <div className={styles.archive}>
        {archive.map((story) => (
          <article key={story.slug} data-keep={`story-${story.slug}`}>
            <Art name={story.art} sizes="(min-width: 60rem) 55vw, 100vw" />
            <h2>{t(story.title)}</h2>
            <p>{t(story.blurb)}</p>
            <StoryLink story={story} />
          </article>
        ))}
      </div>
    </>
  );
}

function StoryLink({ story }: { story: Story }) {
  const { t } = useLocale();
  const place = placeOf(story);
  return (
    <p className={styles.meta}>
      <LocalLink href={`/concept-b/stories/${story.slug}`} className={page.link}>
        {t(storyUi.read)}
        {place ? <span className="visuallyHidden">: {t(place)}</span> : null}
      </LocalLink>
      {story.film ? null : <span>{t(storyUi.planned)}</span>}
    </p>
  );
}
