"use client";

import { Art } from "@/components/shared/Art";
import { b } from "@/content/b";
import { brand } from "@/content/site";
import { stories, storyBySlug, storyUi } from "@/content/stories";
import { LocalLink, PageTitle, useLocale } from "@/lib/locale";
import { placeById } from "@/lib/places";
import page from "./Page.module.css";
import styles from "./StoryPage.module.css";

export function StoryPage({ slug }: { slug: string }) {
  const { t, lang } = useLocale();
  const story = storyBySlug.get(slug);
  if (!story) return null;
  const next = stories[(stories.indexOf(story) + 1) % stories.length];
  return (
    <article>
      <PageTitle
        title={{ en: `${story.title.en} | ${brand}`, sr: `${story.title.sr} | ${brand}` }}
      />
      <header className={styles.head} data-keep="head">
        <LocalLink href="/concept-b/stories" className={page.link}>
          {t(b.back)}
        </LocalLink>
        <h1>{t(story.title)}</h1>
        <p>{t(story.blurb)}</p>
      </header>
      <Art name={story.art} sizes="100vw" priority caption className={styles.art} />
      <div className={styles.body}>
        <div className={styles.text}>
          {story.body.map((p, i) => (
            <p key={p.en} data-keep={`p-${i}`}>
              {t(p)}
            </p>
          ))}
        </div>
        <aside>
          <section>
            <h2>{t(storyUi.planned)}</h2>
            {story.film ? (
              <video controls preload="none" src={story.film.src}>
                <track kind="captions" src={story.film.captions} srcLang={lang} default />
              </video>
            ) : null}
            <p>{t(story.plan)}</p>
            {story.film ? null : <p>{t(storyUi.plannedNote)}</p>}
          </section>
          <section>
            <h2>{t(b.placesIn)}</h2>
            <ul>
              {story.places.map((id) => {
                const place = placeById.get(id);
                return place ? (
                  <li key={id}>
                    <LocalLink href={`/concept-b/journey?place=${id}`} className={page.link}>
                      {t(place.name)}
                    </LocalLink>
                  </li>
                ) : null;
              })}
            </ul>
          </section>
          <section>
            <h2>{t(storyUi.sources)}</h2>
            <ul>
              {story.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener" className={styles.source}>
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
      <nav className={styles.next} aria-label={t(b.nextStory)}>
        <p>{t(b.nextStory)}</p>
        <LocalLink href={`/concept-b/stories/${next.slug}`}>{t(next.title)}</LocalLink>
      </nav>
    </article>
  );
}
