"use client";

import { site } from "@/content/site";
import { useLocale } from "@/lib/locale";
import type { Direction } from "@/lib/types";
import styles from "./Controls.module.css";

/** One tap to the other language, named in that language. */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLocale();
  const next = lang === "en" ? "sr" : "en";
  return (
    <button
      type="button"
      className={`${styles.language} ${className}`}
      lang={next === "sr" ? "sr-Latn" : "en"}
      onClick={() => setLang(next)}
      data-testid="language"
    >
      {next === "sr" ? "Srpski" : "English"}
    </button>
  );
}

export function DirectionSwitch({ className = "" }: { className?: string }) {
  const { t, dir, setDir } = useLocale();
  const options: [Direction, string][] = [
    ["bg-gr", t(site.toGreece)],
    ["gr-bg", t(site.toBelgrade)],
  ];
  return (
    // biome-ignore lint/a11y/useSemanticElements: two toggle buttons, not form fields
    <div
      className={`${styles.direction} ${className}`}
      role="group"
      aria-label={t(site.directionLabel)}
    >
      {options.map(([value, label]) => (
        <button
          key={value}
          type="button"
          aria-pressed={dir === value}
          onClick={() => setDir(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
