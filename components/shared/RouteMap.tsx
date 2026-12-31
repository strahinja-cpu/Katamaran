"use client";

import { site } from "@/content/site";
import { useLocale } from "@/lib/locale";
import { type Place, places, stopsFor } from "@/lib/places";
import {
  ANCHORS,
  headingAt,
  LENGTH,
  PLACE_POINTS,
  pointAt,
  ROUTE_PATH,
  TILE_PAD,
  WORLD,
} from "@/lib/route";
import { Catamaran } from "./Catamaran";
import styles from "./RouteMap.module.css";

export type Selection = { stop: string | null; place: string | null };

/** The part of the chart shown for each region: left, top, right, bottom in chart units. */
const VIEW: Record<string, [number, number, number, number]> = {
  "01": [440, 420, 2400, 1330],
  "02": [2050, 330, 4420, 1420],
  "03": [2480, 1050, 4760, 2440],
  "04": [1330, 1720, 2800, 2500],
};
/** Where each stop's name sits around its number so that none of them collide. */
const LABEL: Record<string, "above" | "below" | "left" | "right"> = {
  confluence: "above",
  fortress: "above",
  gorge: "below",
  lower: "above",
  delta: "right",
  coast: "right",
  strait: "right",
  passage: "below",
  islands: "below",
};

function view(region: string | null) {
  if (!region) return { zoom: 1, x: 0, y: 0 };
  const [l, t, r, b] = VIEW[region];
  const zoom = Math.min(WORLD.w / (r - l), WORLD.h / (b - t));
  const w = WORLD.w / zoom;
  const h = WORLD.h / zoom;
  const x = Math.min(Math.max((l + r - w) / 2, 0), WORLD.w - w);
  const y = Math.min(Math.max((t + b - h) / 2, 0), WORLD.h - h);
  return { zoom, x, y };
}
const pct = (value: number, of: number) => `${((value / of) * 100).toFixed(3)}%`;

/** Overview of the whole proposed route. Numbers are the nine stops, dots every other place. */
export function RouteMap({
  id,
  region,
  selection,
  onStop,
  onPlace,
  className = "",
}: {
  id: string;
  region: string | null;
  selection: Selection;
  onStop: (id: string) => void;
  onPlace: (place: Place) => void;
  className?: string;
}) {
  const { t, dir } = useLocale();
  const v = view(region);
  const ordered = stopsFor(dir);
  const from = dir === "bg-gr" ? 0 : LENGTH;
  const boat = pointAt(dir === "bg-gr" ? 60 : LENGTH - 60);
  return (
    <figure
      className={`${styles.map} ${className}`}
      style={{ "--zoom": v.zoom } as React.CSSProperties}
    >
      <div className={styles.frame}>
        <div
          className={styles.world}
          style={{
            transform: `scale(${v.zoom.toFixed(4)}) translate(${pct(-v.x, WORLD.w)}, ${pct(-v.y, WORLD.h)})`,
          }}
        >
          <img
            src="/art/chart/chart-m.webp"
            srcSet="/art/chart/chart-s.webp 1040w, /art/chart/chart-m.webp 2000w"
            sizes="(max-width: 60rem) 100vw, 80rem"
            width={2000}
            height={1096}
            alt=""
            loading="lazy"
            decoding="async"
          />
          {region ? <Detail /> : null}
          <svg viewBox={`0 0 ${WORLD.w} ${WORLD.h}`} aria-hidden="true" focusable="false">
            <path className={styles.casing} d={ROUTE_PATH} />
            <path className={styles.line} d={ROUTE_PATH} />
          </svg>
          {region
            ? places
                .filter((p) => p.stage === region)
                .map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={styles.dot}
                    data-kind={p.kind}
                    aria-pressed={selection.place === p.id}
                    style={{
                      left: pct(PLACE_POINTS[p.id][0], WORLD.w),
                      top: pct(PLACE_POINTS[p.id][1], WORLD.h),
                    }}
                    onClick={() => onPlace(p)}
                  >
                    <span>{t(p.name)}</span>
                  </button>
                ))
            : null}
          {region
            ? null
            : ordered.map((s, i) => {
                const p = pointAt(ANCHORS[s.id]);
                return (
                  <button
                    key={s.id}
                    type="button"
                    className={styles.stop}
                    data-side={LABEL[s.id]}
                    aria-pressed={selection.stop === s.id}
                    style={{ left: pct(p.x, WORLD.w), top: pct(p.y, WORLD.h) }}
                    onClick={() => onStop(s.id)}
                  >
                    <b>{i + 1}</b> <span>{t(s.place)}</span>
                  </button>
                );
              })}
          <span
            className={styles.boat}
            style={{
              left: pct(boat.x, WORLD.w),
              top: pct(boat.y, WORLD.h),
              rotate: `${headingAt(from, dir).toFixed(1)}deg`,
            }}
          >
            <Catamaran id={`${id}-boat`} />
          </span>
        </div>
      </div>
      <figcaption>
        <span>{t(site.notToScale)}</span> <span>{t(site.concept)}</span>
      </figcaption>
    </figure>
  );
}

/** Sharper tiles, only fetched once someone looks closer. */
function Detail() {
  const tiles = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) tiles.push([r, c]);
  return tiles.map(([r, c]) => (
    <img
      key={`${r}-${c}`}
      className={styles.tile}
      src={`/art/chart/s-${r}-${c}.webp`}
      alt=""
      loading="lazy"
      decoding="async"
      style={{
        left: pct((c * WORLD.w) / 6 - TILE_PAD, WORLD.w),
        top: pct((r * WORLD.h) / 3 - TILE_PAD, WORLD.h),
        width: pct(WORLD.w / 6 + 2 * TILE_PAD, WORLD.w),
        height: pct(WORLD.h / 3 + 2 * TILE_PAD, WORLD.h),
      }}
    />
  ));
}
