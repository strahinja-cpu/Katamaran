"use client";

import { type ReactNode, useDeferredValue, useId, useMemo, useState } from "react";
import { site } from "@/content/site";
import { regions } from "@/content/trip";
import { mapUi, routeWords } from "@/content/ui";
import { useLocale } from "@/lib/locale";
import {
  kinds,
  type Place,
  placeById,
  places,
  searchPlaces,
  stages,
  stagesFor,
  stopByTopic,
  stopsFor,
} from "@/lib/places";
import styles from "./Finder.module.css";
import { RouteMap, type Selection } from "./RouteMap";

/**
 * The overview map, the details of what is selected and the list of all 38 places.
 * Version A arranges them as a wide chart table, version B as a guide with the list alongside.
 */
export function Finder({
  layout,
  selection,
  onSelect,
  region,
  onRegion,
  stopLink,
  heading,
}: {
  layout: "chart" | "guide";
  selection: Selection;
  onSelect: (next: Selection) => void;
  region: string | null;
  onRegion: (region: string | null) => void;
  stopLink?: (stop: string, label: string | null) => ReactNode;
  heading: "h2" | "h3";
}) {
  const { t, dir } = useLocale();
  const id = useId();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const found = useMemo(() => new Set(searchPlaces(deferred).map((p) => p.id)), [deferred]);
  const ordered = stopsFor(dir);
  const stop = ordered.find((s) => s.id === selection.stop) ?? null;
  const place = selection.place ? (placeById.get(selection.place) ?? null) : null;
  const H = heading;

  const pick = (p: Place) => onSelect({ stop: null, place: p.id });

  return (
    <div className={styles.finder} data-layout={layout}>
      <div className={styles.mapSide}>
        {/* biome-ignore lint/a11y/useSemanticElements: toggle buttons, not form fields */}
        <div className={styles.regions} role="group" aria-label={t(mapUi.title)}>
          <button type="button" aria-pressed={!region} onClick={() => onRegion(null)}>
            {t(mapUi.whole)}
          </button>
          {stagesFor(dir).map((s) => (
            <button key={s} type="button" aria-pressed={region === s} onClick={() => onRegion(s)}>
              {t(stages[s])}
            </button>
          ))}
        </div>
        <RouteMap
          id={id.replace(/\W/g, "")}
          region={region}
          selection={selection}
          onStop={(next) => onSelect({ stop: next, place: null })}
          onPlace={pick}
        />
        <section className={styles.panel} aria-live="polite" data-testid="place-panel">
          {place ? (
            <PlaceDetails place={place} heading={H} stopLink={stopLink} />
          ) : stop ? (
            <>
              <H className={styles.name}>{t(stop.place)}</H>
              <p className={styles.title}>{t(stop.title)}</p>
              <p>{t(stop.highlight)}</p>
              {stopLink ? stopLink(stop.id, null) : null}
              <p className={styles.label}>{t(mapUi.part)}</p>
              <ul className={styles.topics}>
                {stop.topics.map((topic) => {
                  const p = placeById.get(topic);
                  return p ? (
                    <li key={topic}>
                      <button type="button" onClick={() => pick(p)}>
                        {t(p.name)}
                      </button>
                    </li>
                  ) : null;
                })}
              </ul>
            </>
          ) : region ? (
            <>
              <H className={styles.name}>{t(stages[region])}</H>
              <p>{t(regions[region])}</p>
              {region === "04" ? (
                <p>{t(dir === "bg-gr" ? mapUi.unordered : mapUi.unorderedBack)}</p>
              ) : null}
            </>
          ) : (
            <p>{t(mapUi.pick)}</p>
          )}
        </section>
      </div>
      <div className={styles.listSide}>
        <div className={styles.search}>
          <label htmlFor={`${id}-q`}>{t(mapUi.search)}</label>
          <input
            id={`${id}-q`}
            type="search"
            value={query}
            placeholder={`${t(mapUi.searchHint)}…`}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => setQuery(e.target.value)}
          />
          <p aria-live="polite">
            {found.size} {t(site.stopOf)} {places.length} {t(mapUi.places)}
          </p>
        </div>
        {found.size === 0 ? (
          <div className={styles.empty}>
            <p>{t(mapUi.none)}</p>
            <button type="button" onClick={() => setQuery("")}>
              {t(mapUi.clear)}
            </button>
          </div>
        ) : null}
        <div className={styles.list}>
          {stagesFor(dir).map((s) => {
            const inStage = places.filter((p) => p.stage === s && found.has(p.id));
            if (inStage.length === 0) return null;
            const sorted = dir === "gr-bg" && s !== "04" ? inStage.reverse() : inStage;
            return (
              <div key={s} className={styles.stage}>
                <p className={styles.label}>{t(stages[s])}</p>
                <ul>
                  {sorted.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        aria-pressed={selection.place === p.id}
                        onClick={() => pick(p)}
                      >
                        <span>{t(p.name)}</span> <small>{t(kinds[p.kind])}</small>
                      </button>
                      {selection.place === p.id ? (
                        <p className={styles.inline} data-testid="place-inline">
                          {t(p.storyQuestion)}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
      <details className={styles.words}>
        <summary>{t(mapUi.words)}</summary>
        <p>{t(routeWords[dir])}</p>
      </details>
    </div>
  );
}

function PlaceDetails({
  place,
  heading: H,
  stopLink,
}: {
  place: Place;
  heading: "h2" | "h3";
  stopLink?: (stop: string, label: string | null) => ReactNode;
}) {
  const { t } = useLocale();
  const stop = stopByTopic.get(place.id);
  return (
    <>
      <H className={styles.name}>{t(place.name)}</H>
      <p className={styles.kind}>{t(kinds[place.kind])}</p>
      <p className={styles.label}>{t(mapUi.question)}</p>
      <p className={styles.question}>{t(place.storyQuestion)}</p>
      {stop ? (
        <p>
          {t(mapUi.onRoute)} {stopLink ? stopLink(stop.id, t(stop.place)) : t(stop.place)}
        </p>
      ) : null}
    </>
  );
}

/** Which region a link such as ?place=golubac should open on. */
export const regionOf = (placeId: string | null) =>
  placeId ? (placeById.get(placeId)?.stage ?? null) : null;
