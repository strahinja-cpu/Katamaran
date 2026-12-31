"use client";

import { useEffect, useState } from "react";
import { Art } from "@/components/shared/Art";
import { ContactDetails } from "@/components/shared/Contact";
import { Finder, regionOf } from "@/components/shared/Finder";
import { Logo } from "@/components/shared/Logo";
import type { Selection } from "@/components/shared/RouteMap";
import { SurveyForm } from "@/components/shared/SurveyForm";
import { UpdatesForm } from "@/components/shared/UpdatesForm";
import { a } from "@/content/a";
import { site } from "@/content/site";
import { stories, storyUi } from "@/content/stories";
import { contactUi, dataNotes, formUi } from "@/content/ui";
import { LocalLink, useLocale } from "@/lib/locale";
import styles from "./Afterwards.module.css";

/** After the boat has stopped: the quiet arrival, then everything a visitor might still want. */
export function Afterwards() {
  const { t, dir } = useLocale();
  const [selection, setSelection] = useState<Selection>({ stop: "fortress", place: null });
  const [region, setRegion] = useState<string | null>(null);
  // a shared link to one story opens that story, not just its title
  useEffect(() => {
    const openLinked = () => {
      const el = document.getElementById(window.location.hash.slice(1));
      if (el instanceof HTMLDetailsElement) el.open = true;
    };
    openLinked();
    window.addEventListener("hashchange", openLinked);
    return () => window.removeEventListener("hashchange", openLinked);
  }, []);
  return (
    <>
      <section id="arrival" className={styles.arrival} data-keep="arrival" data-dir={dir}>
        <Art
          name={dir === "bg-gr" ? "bay" : "confluence"}
          sizes="(orientation: portrait) 130vh, 100vw"
          caption
        />
        <p>{t(a.arriveText)}</p>
      </section>

      <section id="map" className={styles.map} data-keep="map" aria-labelledby="map-title">
        <div className={styles.mapHead}>
          <h2 id="map-title">{t(a.mapTitle)}</h2>
          <p>{t(a.mapText)}</p>
        </div>
        <Finder
          layout="chart"
          heading="h3"
          selection={selection}
          onSelect={(next) => {
            setSelection(next);
            if (next.place) setRegion(regionOf(next.place));
          }}
          region={region}
          onRegion={(next) => {
            setRegion(next);
            setSelection({ stop: null, place: null });
          }}
          stopLink={(stop, label) => <a href={`#${stop}`}>{label ?? t(a.readStop)}</a>}
        />
      </section>

      <section
        id="stories"
        className={styles.stories}
        data-keep="stories"
        aria-labelledby="stories-title"
      >
        <h2 id="stories-title">{t(storyUi.heading)}</h2>
        <p className={styles.storiesIntro}>{t(storyUi.intro)}</p>
        <div>
          {stories.map((story) => (
            <details key={story.slug} id={`story-${story.slug}`} data-keep={`story-${story.slug}`}>
              <summary>
                <h3>{t(story.title)}</h3>
                <p>{t(story.blurb)}</p>
                <span>{t(storyUi.read)}</span>
              </summary>
              <div className={styles.story}>
                <Art name={story.art} sizes="(min-width: 60rem) 45vw, 100vw" />
                <div>
                  {story.body.map((p) => (
                    <p key={p.en}>{t(p)}</p>
                  ))}
                  <p>
                    <strong>{t(storyUi.planned)}.</strong> {t(story.plan)} {t(storyUi.plannedNote)}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section
        id="survey"
        className={styles.survey}
        data-keep="survey"
        aria-labelledby="survey-title"
      >
        <div className={styles.surveyHead}>
          <h2 id="survey-title">{t(formUi.surveyTitle)}</h2>
          <p>{t(formUi.surveyLead)}</p>
        </div>
        <SurveyForm layout="wide" heading="h3" />
      </section>

      <section
        id="updates"
        className={styles.updates}
        data-keep="updates"
        aria-labelledby="updates-title"
      >
        <div>
          <h2 id="updates-title">{t(formUi.updatesTitle)}</h2>
          <p>{t(formUi.updatesText)}</p>
        </div>
        <UpdatesForm />
      </section>

      <section
        id="contact"
        className={styles.contact}
        data-keep="contact"
        aria-labelledby="contact-title"
      >
        <h2 id="contact-title">{t(contactUi.title)}</h2>
        <div>
          <h3>{t(contactUi.statusTitle)}</h3>
          <p>{t(contactUi.status)}</p>
          <ContactDetails className={styles.details} />
        </div>
        <details id="data">
          <summary>{t(contactUi.dataTitle)}</summary>
          <dl>
            {dataNotes.map((n) => (
              <div key={n.title.en}>
                <dt>{t(n.title)}</dt>
                <dd>{t(n.text)}</dd>
              </div>
            ))}
          </dl>
        </details>
        <footer>
          <Logo />
          <p lang="en">{site.tagline.en}</p>
          <p>{t(site.status)}</p>
          <LocalLink href="/">{t(site.compare)}</LocalLink>
        </footer>
      </section>
    </>
  );
}
