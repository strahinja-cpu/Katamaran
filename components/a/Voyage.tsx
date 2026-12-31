"use client";

import {
  Fragment,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Art } from "@/components/shared/Art";
import { Catamaran } from "@/components/shared/Catamaran";
import { DirectionSwitch } from "@/components/shared/Controls";
import { a } from "@/content/a";
import { site } from "@/content/site";
import { stopExtras } from "@/content/stops";
import { mapUi } from "@/content/ui";
import { useLocale } from "@/lib/locale";
import { kinds, placeById, type Stop, stopsFor } from "@/lib/places";
import { ANCHORS, headingAt, LENGTH, type Mark, pointAt, ROUTE_PATH, voyageAt } from "@/lib/route";
import { blend, follow, overview, type Room } from "./camera";
import { Chart } from "./chart";
import { Instrument } from "./Instrument";
import styles from "./Voyage.module.css";
import { sideLength, WAKE } from "./wake";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
type Tone = "paper" | "sea" | "aegean";
type Group = { tone: Tone; stops: Stop[] };

export function Voyage() {
  const { t, dir, lang } = useLocale();
  const out = dir === "bg-gr";
  const ordered = useMemo(() => stopsFor(dir), [dir]);
  const groups = useMemo(() => {
    const list: Group[] = [];
    for (const stop of ordered) {
      const tone = stopExtras[stop.id].tone;
      const last = list[list.length - 1];
      if (last?.tone === tone) last.stops.push(stop);
      else list.push({ tone, stops: [stop] });
    }
    return list;
  }, [ordered]);

  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const worldGroup = useRef<SVGGElement>(null);
  const wakes = useRef<(SVGPathElement | null)[]>([]);
  const boat = useRef<HTMLDivElement>(null);
  const localWake = useRef<SVGSVGElement>(null);
  const markers = useRef<(HTMLDivElement | null)[]>([]);
  const marks = useRef<Mark[]>([]);
  const measureRef = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);
  const [begun, setBegun] = useState(false);
  useIsoLayoutEffect(() => {
    const section = root.current;
    const box = stage.current;
    if (!section || !box || !canvas.current) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const short = window.matchMedia("(max-height: 30rem) and (orientation: landscape)");
    const wide = window.matchMedia("(min-width: 60rem)");
    let frame = 0;
    let startY = 0;
    let endY = 0;
    let headerH = 0;
    let columnW = 0;
    let w = 0;
    let h = 0;
    let bar = 0;
    let carry = 0;
    let carryFrom = 0;
    let shown = -1;
    let wasActive = -1;
    let wasBegun = false;
    let pinned: boolean | null = null;
    const openEl = section.querySelector<HTMLElement>("[data-open]");
    const chart = new Chart(canvas.current, () => request());

    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const measure = () => {
      const y = window.scrollY;
      const rect = section.getBoundingClientRect();
      startY = rect.top + y;
      endY = rect.bottom + y;
      const stageRect = box.getBoundingClientRect();
      w = stageRect.width;
      h = stageRect.height;
      bar = section.querySelector<HTMLElement>("[data-bar]")?.offsetHeight ?? 0;
      headerH = Number.parseFloat(getComputedStyle(box).top) || 0;
      columnW = wide.matches
        ? (section.querySelector<HTMLElement>("[data-column]")?.offsetWidth ?? 0)
        : 0;
      const before = shown;
      // a link lands an element below both the page's scroll padding and its own scroll margin
      const lead =
        Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      marks.current = ordered.map((stop) => {
        const el = document.getElementById(stop.id);
        if (!el) return { y: 0, d: ANCHORS[stop.id] };
        const margin = lead + (Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
        return { y: Math.round(el.getBoundingClientRect().top + y - margin), d: ANCHORS[stop.id] };
      });
      // A story opened mid-leg changes the distances. Let the boat glide to its corrected place.
      if (before >= 0 && !still.matches && marks.current.length > 0) {
        const target = voyageAt(marks.current, y).d;
        if (Math.abs(target - before) > 1) {
          carry = before - target;
          carryFrom = performance.now();
        }
      }
      chart.resize(w, h);
      request();
    };
    measureRef.current = measure;

    const update = () => {
      frame = 0;
      if (marks.current.length === 0 || !w) return;
      const y = window.scrollY;
      const vh = window.innerHeight;

      const isPinned = y + headerH >= startY - 1 && y + headerH + h <= endY + 1;
      if (isPinned !== pinned) {
        pinned = isPinned;
        document.documentElement.toggleAttribute("data-pinned", isPinned);
      }
      // nothing to draw while the stage is far from the screen
      if (startY - y > vh * 2.2 || endY - y < -vh) return;
      chart.start();

      const fixed = still.matches || short.matches;
      const v = voyageAt(marks.current, y);
      let d = v.d;
      if (carry) {
        const k = Math.min(1, (performance.now() - carryFrom) / 450);
        if (k >= 1) carry = 0;
        else {
          d += carry * (1 - k) ** 3;
          request();
        }
      }
      if (fixed) d = marks.current[v.active].d;
      shown = d;

      // out at sea the paper column gives way and the chart takes the full width, unless the
      // reader has asked for less motion and the chart is standing still
      let open = 0;
      if (openEl && columnW && !fixed) {
        const r = openEl.getBoundingClientRect();
        open = Math.min(1, Math.max(0, (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / vh));
        open = open * open * (3 - 2 * open);
      }
      const phone = !columnW;
      const pad = phone ? 4 : 24;
      const fade = columnW ? Math.min(176, Math.max(80, w * 0.11)) * 0.7 : 0;
      const room: Room = {
        left: (columnW + fade) * (1 - open),
        top: pad,
        right: w,
        bottom: h - bar - pad,
      };
      const depart = (y - startY) / (marks.current[0].y - startY || 1);
      const far = overview(room);
      const cam = fixed ? far : blend(far, follow(d, room, open), (depart - 0.25) / 0.75);
      chart.draw(cam, cam.zoom > 0.22);

      const ox = cam.cx - cam.x * cam.zoom;
      const oy = cam.cy - cam.y * cam.zoom;
      const world = worldGroup.current;
      if (world) {
        world.setAttribute(
          "transform",
          `translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${cam.zoom.toFixed(4)})`,
        );
        world.style.setProperty("--u", (1 / cam.zoom).toFixed(4));
      }

      const p = pointAt(d);
      const base = phone ? 50 : 96;
      const size = base * Math.max(0.5, Math.min(1, (cam.zoom / (phone ? 0.52 : 0.9)) ** 0.55));
      const turn = headingAt(d, dir);
      if (boat.current) {
        boat.current.style.transform = `translate(${(ox + p.x * cam.zoom).toFixed(1)}px, ${(oy + p.y * cam.zoom).toFixed(1)}px) rotate(${turn.toFixed(2)}deg) scale(${(size / 100).toFixed(4)})`;
      }
      const moving = fixed ? 0 : Math.sin(Math.PI * Math.min(1, Math.max(0, v.t)));
      if (localWake.current) localWake.current.style.opacity = Math.min(1, moving * 1.6).toFixed(2);

      // the wake is drawn from where the journey began to just behind the stern
      const stern = (size * 0.36) / cam.zoom;
      const tail = out ? Math.max(0, d - stern) : Math.min(LENGTH, d + stern);
      WAKE.forEach((side, i) => {
        const path = wakes.current[i];
        if (!path) return;
        const length = sideLength(i, tail);
        path.style.strokeDasharray = out
          ? `${length.toFixed(1)} ${side.total.toFixed(1)}`
          : `0 ${length.toFixed(1)} ${side.total.toFixed(1)}`;
      });

      ordered.forEach((stop, i) => {
        const el = markers.current[i];
        if (!el) return;
        const q = pointAt(ANCHORS[stop.id]);
        const x = ox + q.x * cam.zoom;
        const yy = oy + q.y * cam.zoom;
        const near = 1 - Math.min(1, (Math.abs(ANCHORS[stop.id] - d) * cam.zoom) / (size * 1.6));
        const ring = 20 + near * (size * 1.36 - 20);
        el.style.transform = `translate(${x.toFixed(1)}px, ${yy.toFixed(1)}px)`;
        el.style.setProperty("--ring", `${ring.toFixed(1)}px`);
        el.style.setProperty("--near", near.toFixed(2));
        el.toggleAttribute("data-edge", x > w - 90);
        const inside = x > room.left - 20 && x < w + 20 && yy > -20 && yy < h - bar + 20;
        el.style.visibility = inside ? "visible" : "hidden";
        const named = phone
          ? i === v.active && near > 0.1
          : i === v.active || (cam.zoom > 0.3 && !fixed && i === v.active + 1);
        el.toggleAttribute(
          "data-named",
          named || (!phone && !fixed && depart < 0.6 && (i === 0 || i === 8)),
        );
      });

      box.dataset.distance = d.toFixed(1);
      box.dataset.active = ordered[v.active].id;
      if (v.active !== wasActive) {
        wasActive = v.active;
        setActive(v.active);
      }
      const nowBegun = y >= marks.current[0].y - 2;
      if (nowBegun !== wasBegun) {
        wasBegun = nowBegun;
        setBegun(nowBegun);
      }
    };

    measure();
    update();
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(box);
    observer.observe(document.body);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure);
    still.addEventListener("change", measure);
    document.fonts?.ready.then(measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
      still.removeEventListener("change", measure);
      document.documentElement.removeAttribute("data-pinned");
    };
  }, [ordered]);
  useIsoLayoutEffect(() => measureRef.current(), [lang]);

  const step = (by: 1 | -1) => {
    const y = window.scrollY;
    const list = marks.current;
    const index =
      by === 1 ? list.findIndex((m) => m.y > y + 6) : list.findLastIndex((m) => m.y < y - 6);
    const target = by === 1 && index < 0 ? "arrival" : index < 0 ? "voyage" : ordered[index].id;
    document.getElementById(target)?.scrollIntoView({ block: "start" });
  };

  return (
    <section
      ref={root}
      id="voyage"
      className={styles.voyage}
      data-keep="voyage"
      aria-labelledby="voyage-title"
    >
      <div ref={stage} className={styles.stage} data-testid="stage">
        <div className={styles.picture} role="img" aria-label={t(a.chart)}>
          <canvas ref={canvas} />
          <svg className={styles.overlay} aria-hidden="true" focusable="false">
            <g ref={worldGroup}>
              <path className={styles.ahead} d={ROUTE_PATH} data-testid="route" />
              {WAKE.map((side, i) => (
                <path
                  key={i}
                  ref={(el) => {
                    wakes.current[i] = el;
                  }}
                  className={styles.wake}
                  d={side.d}
                />
              ))}
            </g>
          </svg>
          {ordered.map((stop, i) => (
            <div
              key={stop.id}
              ref={(el) => {
                markers.current[i] = el;
              }}
              className={styles.marker}
              data-marker={stop.id}
              data-active={i === active || undefined}
            >
              <i />
              <b>{i + 1}</b>
              <span>{t(stop.place)}</span>
            </div>
          ))}
          <div ref={boat} className={styles.boat} data-testid="boat">
            <svg ref={localWake} viewBox="0 0 120 170" aria-hidden="true" focusable="false">
              <path d="M33 0C32 26 29 52 22 78" />
              <path d="M87 0C88 26 91 52 98 78" />
              <path d="M43 4V46" />
              <path d="M77 4V46" />
            </svg>
            <Catamaran id="voyage-boat" />
          </div>
        </div>
        <p className={styles.scale}>{t(site.notToScale)}</p>
      </div>
      <Instrument ordered={ordered} active={active} begun={begun} onStep={step} />

      <div className={styles.flow}>
        {groups.map((group, g) => {
          const previous = groups[g - 1];
          const opens = isOpening(previous, group);
          return (
            <Fragment key={group.tone}>
              {opens ? (
                <div className={styles.open} data-open>
                  <p>{t(leg(group.stops[0], out))}</p>
                </div>
              ) : null}
              <div
                className={styles.column}
                data-column
                data-tone={group.tone}
                data-first={g === 0 || undefined}
                data-after-open={opens || undefined}
                data-before-open={isOpening(group, groups[g + 1]) || undefined}
              >
                {g === 0 ? <Departure /> : null}
                {group.stops.map((stop, i) => (
                  <Fragment key={stop.id}>
                    {(i > 0 || (g > 0 && !opens)) && hasLeg(stop, out) ? (
                      <p className={styles.leg}>{t(leg(stop, out))}</p>
                    ) : null}
                    <StopArticle stop={stop} />
                  </Fragment>
                ))}
              </div>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}

/** The one place where the river ends and open water begins, whichever way you travel. */
const isOpening = (one?: Group, two?: Group) =>
  Boolean(one && two && [one.tone, two.tone].sort().join() === "paper,sea");

const blank = { en: "", sr: "" };
const leg = (stop: Stop, out: boolean) =>
  (out ? stopExtras[stop.id].legOut : stopExtras[stop.id].legBack) ?? blank;
const hasLeg = (stop: Stop, out: boolean) => leg(stop, out) !== blank;

function Departure() {
  const { t, dir } = useLocale();
  return (
    <div className={styles.depart}>
      <h2 id="voyage-title">{t(dir === "bg-gr" ? a.departTitle : a.departTitleBack)}</h2>
      <p>{t(a.departText)}</p>
      <DirectionSwitch />
    </div>
  );
}

function StopArticle({ stop }: { stop: Stop }) {
  const { t } = useLocale();
  const extra = stopExtras[stop.id];
  return (
    <article
      id={stop.id}
      className={styles.stop}
      data-stop
      data-keep={stop.id}
      aria-labelledby={`${stop.id}-h`}
    >
      <h3 id={`${stop.id}-h`}>
        {t(stop.place)
          .split(" · ")
          .map((part, i) => (
            <Fragment key={part}>
              {i > 0 ? <br /> : null}
              {part}
            </Fragment>
          ))}
      </h3>
      <p className={styles.lead}>{t(stop.title)}</p>
      <p>{t(stop.highlight)}</p>
      <Art name={extra.art} sizes="(min-width: 60rem) 32rem, 100vw" className={styles.scene} />
      <details className={styles.more}>
        <summary>{t(extra.open)}</summary>
        <div>
          {extra.more.map((p) => (
            <p key={p.en}>{t(p)}</p>
          ))}
          <p className={styles.nearby}>{t(mapUi.part)}</p>
          <ul>{nearby(stop, t)}</ul>
        </div>
      </details>
    </article>
  );
}

function nearby(stop: Stop, t: (copy: { en: string; sr: string }) => string): ReactNode {
  return stop.topics.map((id) => {
    const place = placeById.get(id);
    return place ? (
      <li key={id}>
        {t(place.name)} <small>{t(kinds[place.kind])}</small>
      </li>
    ) : null;
  });
}
