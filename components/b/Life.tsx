"use client";

import { Art } from "@/components/shared/Art";
import { b } from "@/content/b";
import type { ArtName } from "@/content/site";
import { site } from "@/content/site";
import { activities, day, faq, lifeNotes, tradeoffs } from "@/content/trip";
import { LocalLink, PageTitle, useLocale } from "@/lib/locale";
import styles from "./Life.module.css";
import page from "./Page.module.css";

/** One crop of the route for each part of the day, from first light to dusk. */
const LIGHT: ArtName[] = ["delta", "gorge", "lower", "golubac", "confluence"];

export function Life() {
  const { t } = useLocale();
  return (
    <>
      <PageTitle title={b.lifeTitle} />
      <header className={page.head} data-keep="head">
        <h1>{t(b.lifeHead)}</h1>
        <p>{t(b.lifeText)}</p>
      </header>

      <section className={styles.day} data-keep="day" aria-labelledby="day-title">
        <div className={styles.dayHead}>
          <h2 id="day-title">{t(b.dayTitle)}</h2>
          <p>{t(b.dayNote)}</p>
        </div>
        <ol>
          {day.map((part, i) => (
            <li key={part.when.en}>
              <Art name={LIGHT[i]} sizes="(min-width: 60rem) 45vw, 60vw" decorative />
              <div>
                <p className={styles.when}>{t(part.when)}</p>
                <h3>{t(part.title)}</h3>
                <p>{t(part.text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.notes} data-keep="notes">
        <Art name="deck" sizes="(min-width: 60rem) 58vw, 100vw" caption />
        <Note id="group" />
        <Note id="cabins" />
        <Note id="work" />
        <Note id="rest" />
      </section>

      <section className={styles.trade} data-keep="trade" aria-labelledby="trade-title">
        <h2 id="trade-title">{t(b.tradeTitle)}</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">{t(b.tradeGet)}</th>
              <th scope="col">{t(b.tradeGive)}</th>
            </tr>
          </thead>
          <tbody>
            {tradeoffs.map((x) => (
              <tr key={x.get.en}>
                <td>{t(x.get)}</td>
                <td>{t(x.give)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className={styles.join} data-keep="join" aria-labelledby="join-title">
        <div>
          <h2 id="join-title">{t(b.doTitle)}</h2>
          <p>{t(b.doNote)}</p>
        </div>
        <dl>
          {activities.map((x) => (
            <div key={x.title.en}>
              <dt>{t(x.title)}</dt>
              <dd>{t(x.text)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.faq} id="questions" data-keep="faq" aria-labelledby="faq-title">
        <div>
          <h2 id="faq-title">{t(b.faqTitle)}</h2>
          <LocalLink href="/concept-b/survey" className={page.button}>
            {t(site.survey)}
          </LocalLink>
        </div>
        <div>
          {faq.map((x, i) => (
            <details key={x.q.en} open={i === 0}>
              <summary>{t(x.q)}</summary>
              <p>{t(x.a)}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

function Note({ id }: { id: keyof typeof lifeNotes }) {
  const { t } = useLocale();
  return (
    <div className={styles[id]}>
      <h2>{t(lifeNotes[id].title)}</h2>
      <p>{t(lifeNotes[id].text)}</p>
    </div>
  );
}
