"use client";

import { useEffect, useRef, useState } from "react";
import { DirectionSwitch, LanguageSwitch } from "@/components/shared/Controls";
import { a } from "@/content/a";
import { site } from "@/content/site";
import { useLocale } from "@/lib/locale";
import type { Stop } from "@/lib/places";
import { ANCHORS, LENGTH } from "@/lib/route";
import styles from "./Instrument.module.css";

/**
 * The bar under the chart: where you are, a way to every place, and the survey. On wide screens
 * the nine places sit at their true distances along the water. On phones they open as a list.
 */
export function Instrument({
  ordered,
  active,
  begun,
  onStep,
}: {
  ordered: Stop[];
  active: number;
  begun: boolean;
  onStep: (by: 1 | -1) => void;
}) {
  const { t, dir } = useLocale();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const at = (id: string) => {
    const part = ANCHORS[id] / LENGTH;
    return `${((dir === "bg-gr" ? part : 1 - part) * 100).toFixed(2)}%`;
  };

  return (
    <div className={styles.bar} data-bar ref={box}>
      <button
        type="button"
        className={styles.step}
        onClick={() => onStep(-1)}
        aria-label={t(a.prev)}
      >
        <Chevron />
      </button>
      <button
        ref={toggle}
        type="button"
        className={styles.where}
        aria-expanded={open}
        aria-controls="stop-index"
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.count}>
          {active + 1} {t(site.stopOf)} {ordered.length}
        </span>{" "}
        <span className={styles.name}>{t(ordered[active].place)}</span>
        <span className="visuallyHidden"> {t(a.openIndex)}</span>
      </button>
      <nav className={styles.ruler} aria-label={t(a.stopsNav)}>
        <ol>
          {ordered.map((stop, i) => (
            <li key={stop.id} style={{ left: at(stop.id) }}>
              <a
                href={`#${stop.id}`}
                aria-current={begun && i === active ? "step" : undefined}
                data-passed={i < active || undefined}
              >
                <b>{i + 1}</b>
                <span>{t(stop.place)}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <button
        type="button"
        className={styles.step}
        onClick={() => onStep(1)}
        aria-label={t(a.next)}
      >
        <Chevron down />
      </button>
      <a className={styles.survey} href="#survey">
        {t(a.surveyShort)}
      </a>
      <div id="stop-index" className={styles.index} hidden={!open}>
        <ol>
          {ordered.map((stop, i) => (
            <li key={stop.id}>
              <a
                href={`#${stop.id}`}
                aria-current={begun && i === active ? "step" : undefined}
                onClick={() => setOpen(false)}
              >
                <b>{i + 1}</b> {t(stop.place)}
              </a>
            </li>
          ))}
        </ol>
        <div className={styles.settings}>
          <DirectionSwitch />
          <LanguageSwitch />
        </div>
      </div>
    </div>
  );
}

function Chevron({ down = false }: { down?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path
        d={down ? "M5 9l7 7 7-7" : "M5 15l7-7 7 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
