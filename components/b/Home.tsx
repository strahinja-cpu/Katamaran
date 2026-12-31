"use client";

import { Art } from "@/components/shared/Art";
import { RouteMap } from "@/components/shared/RouteMap";
import { b } from "@/content/b";
import { facts, site } from "@/content/site";
import { benefits, realities, suits } from "@/content/trip";
import { LocalLink, PageTitle, useLocale } from "@/lib/locale";
import styles from "./Home.module.css";
import page from "./Page.module.css";

const none = { stop: null, place: null };
const ignore = () => {};

export function Home() {
  const { t, dir } = useLocale();
  return (
    <>
      <PageTitle title={b.homeTitle} />
      <section className={styles.cover} data-keep="cover">
        <h1>{t(dir === "bg-gr" ? site.headline : site.headlineBack)}</h1>
        <div className={styles.standfirst}>
          <p>{t(b.standfirst)}</p>
          <div className={styles.actions}>
            <LocalLink href="/concept-b/survey" className={page.button}>
              {t(site.survey)}
            </LocalLink>
            <LocalLink href="/concept-b/journey" className={page.link}>
              {t(b.seeRoute)}
            </LocalLink>
          </div>
        </div>
        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label.en}>
              <dt>{t(f.label)}</dt>
              <dd>{t(f.value)}</dd>
            </div>
          ))}
        </dl>
        <Art name="golubac" sizes="100vw" priority caption className={styles.panorama} />
      </section>

      <section className={styles.idea} data-keep="idea" aria-labelledby="idea-title">
        <div className={styles.ideaText}>
          <h2 id="idea-title">{t(b.ideaTitle)}</h2>
          {b.idea.map((p) => (
            <p key={p.en}>{t(p)}</p>
          ))}
          <LocalLink href="/concept-b/journey" className={page.link}>
            {t(b.fullJourney)}
          </LocalLink>
        </div>
        {/* a still of the map; the working one is a click away on the journey page */}
        <div className={styles.map} inert>
          <RouteMap id="home" region={null} selection={none} onStop={ignore} onPlace={ignore} />
        </div>
      </section>

      <section className={styles.why} data-keep="why" aria-labelledby="why-title">
        <Art name="deck" sizes="(min-width: 60rem) 45vw, 100vw" caption className={styles.deck} />
        <div>
          <h2 id="why-title">{t(b.whyTitle)}</h2>
          <dl>
            {benefits.map((item) => (
              <div key={item.id}>
                <dt>{t(item.title)}</dt>
                <dd>{t(item.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.feature} data-keep="feature" aria-labelledby="feature-title">
        <Art name="delta" sizes="100vw" className={styles.delta} />
        <div>
          <h2 id="feature-title">{t(b.featureTitle)}</h2>
          <div>
            <p>{t(b.featureText)}</p>
            <LocalLink href="/concept-b/stories/delta" className={page.link}>
              {t(b.featureRead)}
            </LocalLink>
            <LocalLink href="/concept-b/journey?place=delta" className={page.link}>
              {t(b.featureMap)}
            </LocalLink>
          </div>
        </div>
      </section>

      <section className={styles.suit} data-keep="suit" aria-labelledby="suit-title">
        <h2 id="suit-title">{t(b.suitTitle)}</h2>
        <div>
          <h3>{t(b.suitYes)}</h3>
          <dl>
            {suits.map((s) => (
              <div key={s.who.en}>
                <dt>{t(s.who)}</dt>
                <dd>{t(s.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.not}>
          <h3>{t(b.suitNo)}</h3>
          <dl>
            {realities.map((s) => (
              <div key={s.what.en}>
                <dt>{t(s.what)}</dt>
                <dd>{t(s.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <LocalLink href="/concept-b/life-on-board" className={page.link}>
          {t(b.suitMore)}
        </LocalLink>
      </section>

      <section className={styles.ask} data-keep="ask" aria-labelledby="ask-title">
        <h2 id="ask-title">{t(b.askTitle)}</h2>
        <div>
          <p>{t(b.askText)}</p>
          <LocalLink href="/concept-b/survey" className={`${page.button} ${page.onDark}`}>
            {t(site.survey)}
          </LocalLink>
        </div>
      </section>
    </>
  );
}
