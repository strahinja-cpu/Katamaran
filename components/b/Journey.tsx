"use client";

import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import { Art } from "@/components/shared/Art";
import { DirectionSwitch } from "@/components/shared/Controls";
import { Finder, regionOf } from "@/components/shared/Finder";
import { b } from "@/content/b";
import { stopExtras } from "@/content/stops";
import { regions } from "@/content/trip";
import { mapUi } from "@/content/ui";
import { PageTitle, useLocale } from "@/lib/locale";
import { placeById, stages, stagesFor, stops, stopsFor } from "@/lib/places";
import styles from "./Journey.module.css";
import page from "./Page.module.css";

type View = { stop?: string | null; place?: string | null; part?: string | null };

/** What is open on the map lives in the address, so a place can be shared and Back works. */
function useView() {
  const params = useSearchParams();
  const known = (key: string, ok: (value: string) => boolean) => {
    const value = params.get(key);
    return value && ok(value) ? value : null;
  };
  const place = known("place", (v) => placeById.has(v));
  const stop = place ? null : known("stop", (v) => stops.some((s) => s.id === v));
  const part = place || stop ? regionOf(place) : known("part", (v) => v in stages);
  const open = (next: View) => {
    const url = new URL(window.location.href);
    for (const key of ["place", "stop", "part"] as const) {
      const value = next[key];
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    url.hash = "";
    if (url.href !== window.location.href) window.history.pushState(null, "", url);
  };
  return { selection: { stop, place }, part, open };
}

export function Journey() {
  const { t, dir } = useLocale();
  const { selection, part, open } = useView();
  const map = useRef<HTMLElement>(null);
  const ordered = stopsFor(dir);

  return (
    <>
      <PageTitle title={b.journeyTitle} />
      <header className={page.head} data-keep="head">
        <h1>{t(b.journeyHead)}</h1>
        <div className={styles.lead}>
          <p>{t(b.journeyText)}</p>
          <DirectionSwitch />
        </div>
      </header>

      <section
        className={styles.map}
        id="map"
        ref={map}
        tabIndex={-1}
        aria-label={t(mapUi.title)}
        data-keep="map"
      >
        <Finder
          layout="guide"
          heading="h2"
          selection={selection}
          region={part}
          onSelect={open}
          onRegion={(next) => open({ part: next })}
        />
      </section>

      <section className={styles.parts} aria-labelledby="parts-title">
        <h2 id="parts-title" data-keep="parts">
          {t(b.partsTitle)}
        </h2>
        {stagesFor(dir).map((stage) => (
          <section key={stage} className={styles.part} aria-labelledby={`part-${stage}`}>
            <div className={styles.partHead} data-keep={`part-${stage}`}>
              <h3 id={`part-${stage}`}>{t(stages[stage])}</h3>
              <p>{t(regions[stage])}</p>
              {stage === "04" ? (
                <p>{t(dir === "bg-gr" ? mapUi.unordered : mapUi.unorderedBack)}</p>
              ) : null}
            </div>
            <div className={styles.stops}>
              {ordered
                .filter((s) => s.region === stage)
                .map((s) => (
                  <article key={s.id} data-keep={`stop-${s.id}`}>
                    <Art name={stopExtras[s.id].art} sizes="(min-width: 60rem) 38vw, 100vw" />
                    <h4>{t(s.place)}</h4>
                    <p className={styles.title}>{t(s.title)}</p>
                    <p>{t(s.highlight)}</p>
                    <details>
                      <summary>{t(stopExtras[s.id].open)}</summary>
                      {stopExtras[s.id].more.map((p) => (
                        <p key={p.en}>{t(p)}</p>
                      ))}
                    </details>
                    <button
                      type="button"
                      onClick={() => {
                        open({ stop: s.id });
                        map.current?.focus({ preventScroll: true });
                        map.current?.scrollIntoView({ block: "start" });
                      }}
                    >
                      {t(b.onMap)}
                      <span className="visuallyHidden">: {t(s.place)}</span>
                    </button>
                  </article>
                ))}
            </div>
          </section>
        ))}
      </section>
    </>
  );
}
