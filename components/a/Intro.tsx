"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Art } from "@/components/shared/Art";
import { Catamaran } from "@/components/shared/Catamaran";
import { DirectionSwitch } from "@/components/shared/Controls";
import { a } from "@/content/a";
import { site } from "@/content/site";
import { benefits, realities, suits } from "@/content/trip";
import { useLocale } from "@/lib/locale";
import styles from "./Intro.module.css";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Everything a visitor should know before the boat moves: what it is, why go, why not. */
export function Intro() {
  const { t, dir } = useLocale();
  const out = dir === "bg-gr";
  const [unpack, river, few, history, quiet, optional] = benefits;
  return (
    <div className={styles.intro}>
      <Thread />

      <section id="top" className={styles.hero} data-keep="top">
        <picture>
          <source
            media="(max-width: 48rem) and (orientation: portrait)"
            srcSet="/art/anchorage-tall-800.webp"
          />
          <img
            src="/art/anchorage-2400.webp"
            srcSet="/art/anchorage-1200.webp 1200w, /art/anchorage-2400.webp 2400w"
            sizes="100vw"
            width={2400}
            height={1600}
            alt=""
            fetchPriority="high"
          />
        </picture>
        <div className={styles.vessel}>
          <Catamaran id="hero" />
          <span className={styles.stern} data-wake="start" />
        </div>
        <div className={styles.opening}>
          <h1>{t(out ? site.headline : site.headlineBack)}</h1>
          <p className={styles.promise}>{t(out ? a.heroText : a.heroTextBack)}</p>
          <p className={styles.status}>{t(site.status)}</p>
          <ul className={styles.facts}>
            <li>
              {t(site.duration)}, <span>{t(site.durationNote)}</span>
            </li>
            <li>{t(site.guests)}</li>
          </ul>
          <a className={styles.go} href="#idea">
            {t(a.heroGo)}
            <svg viewBox="0 0 24 40" width="18" height="30" aria-hidden="true" focusable="false">
              <path d="M7 0c0 14-1 24-4 38M17 0c0 14 1 24 4 38" />
            </svg>
          </a>
          <DirectionSwitch className={styles.direction} />
        </div>
        <p className={styles.concept}>{t(site.concept)}</p>
      </section>

      <section id="idea" className={styles.idea} data-keep="idea" aria-labelledby="idea-title">
        <h2 id="idea-title">{t(a.ideaTitle)}</h2>
        <div className={styles.unpack} data-keep="idea-1">
          <h3>{t(unpack.title)}</h3>
          <p>{t(unpack.text)}</p>
          <span className={styles.w1} data-wake="" />
        </div>
        <div className={styles.table} data-keep="idea-2">
          <Art name="deck" sizes="(min-width: 60rem) 72vw, 100vw" caption />
          <div className={styles.few}>
            <h3>{t(few.title)}</h3>
            <p>{t(few.text)}</p>
          </div>
          <span className={styles.w2} data-wake="" />
        </div>
        <div className={styles.river} data-keep="idea-3">
          <span className={styles.w3} data-wake="" />
          <h3>{t(river.title)}</h3>
          <p>{t(river.text)}</p>
          <span className={`${styles.w3} ${styles.low}`} data-wake="" />
        </div>
        <div className={styles.history} data-keep="idea-4">
          <h3>{t(history.title)}</h3>
          <p>{t(history.text)}</p>
        </div>
        <div className={styles.quiet} data-keep="idea-5">
          <span className={styles.w5} data-wake="" />
          <h3>{t(quiet.title)}</h3>
          <p>{t(quiet.text)}</p>
          <span className={`${styles.w5} ${styles.low}`} data-wake="" />
        </div>
        <div className={styles.optional} data-keep="idea-6">
          <h3>{t(optional.title)}</h3>
          <p>{t(optional.text)}</p>
          <span className={styles.w6} data-wake="" />
        </div>
      </section>

      <section id="suit" className={styles.suit} data-keep="suit" aria-labelledby="suit-title">
        <span className={styles.w4} data-wake="end" />
        <div className={styles.beam}>
          <h2 id="suit-title">{t(a.suitTitle)}</h2>
        </div>
        <div className={styles.port} data-keep="suit-1">
          <h3>{t(a.suitYes)}</h3>
          <dl>
            {suits.map((s) => (
              <div key={s.who.en}>
                <dt>{t(s.who)}</dt>
                <dd>{t(s.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.starboard} data-keep="suit-2">
          <h3>{t(a.suitNo)}</h3>
          <dl>
            {realities.map((r) => (
              <div key={r.what.en}>
                <dt>{t(r.what)}</dt>
                <dd>{t(r.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className={styles.castOff}>{t(a.suitEnd)}</p>
      </section>
    </div>
  );
}

/**
 * The wake of the first boat, running down through the pages. It threads a set of invisible
 * points placed in the layout, so it stays clear of the text at every width.
 */
function Thread() {
  const svg = useRef<SVGSVGElement>(null);
  const [draw, setDraw] = useState({ w: 0, h: 1, hero: 0, stern: 0, end: 1, lines: ["", ""] });
  useIsoLayoutEffect(() => {
    const el = svg.current?.parentElement;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const points = [...el.querySelectorAll<HTMLElement>("[data-wake]")]
        .filter((p) => p.offsetWidth > 0)
        .map((p) => {
          const r = p.getBoundingClientRect();
          return { x: r.left - box.left + r.width / 2, y: r.top - box.top, gap: r.width / 2 };
        });
      const line = (sign: number) =>
        points
          .map((p, i) => {
            const to = `${(p.x + sign * p.gap).toFixed(1)} ${p.y.toFixed(1)}`;
            if (i === 0) return `M${to}`;
            const q = points[i - 1];
            const bend = (p.y - q.y) * 0.5;
            return `C${(q.x + sign * q.gap).toFixed(1)} ${(q.y + bend).toFixed(1)} ${(p.x + sign * p.gap).toFixed(1)} ${(p.y - bend).toFixed(1)} ${to}`;
          })
          .join("");
      const hero = el.querySelector<HTMLElement>("#top")?.offsetHeight ?? 0;
      setDraw({
        w: box.width,
        h: box.height,
        hero,
        stern: points[0]?.y ?? 0,
        end: points[points.length - 1]?.y ?? box.height,
        lines: [line(-1), line(1)],
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const edge = draw.hero / draw.h;
  // on a phone the headline sits right behind the boat, so its wake fades out before the text
  const fades = draw.w < 768;
  return (
    <svg
      ref={svg}
      className={styles.thread}
      width={draw.w}
      height={draw.h}
      viewBox={`0 0 ${draw.w} ${draw.h}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="thread" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={draw.h}>
          <stop offset={draw.stern / draw.h} stopColor="#e6f4ef" />
          <stop
            offset={fades ? (draw.stern + 34) / draw.h : edge}
            stopColor="#e6f4ef"
            stopOpacity={fades ? 0 : 1}
          />
          <stop offset={edge} stopColor="#e6f4ef" stopOpacity={fades ? 0 : 1} />
          <stop offset={edge} stopColor="#087b79" />
          <stop offset={(draw.end - (draw.w < 960 ? 380 : 110)) / draw.h} stopColor="#087b79" />
          <stop
            offset={(draw.end - (draw.w < 960 ? 170 : 0)) / draw.h}
            stopColor="#087b79"
            stopOpacity={0}
          />
        </linearGradient>
      </defs>
      <path d={draw.lines[0]} stroke="url(#thread)" />
      <path d={draw.lines[1]} stroke="url(#thread)" />
    </svg>
  );
}
