"use client";

import { type ArtName, alt, site } from "@/content/site";
import { useLocale } from "@/lib/locale";
import styles from "./Art.module.css";

type Size = { small: string; large: string; w: number; h: number; sw: number; lw: number };
const scene = (name: string): Size => ({
  small: `/art/${name}-760.webp`,
  large: `/art/${name}-1600.webp`,
  w: 1600,
  h: 1000,
  sw: 760,
  lw: 1600,
});
const supplied = (name: string): Size => ({
  small: `/art/${name}-760.webp`,
  large: `/art/${name}-1536.webp`,
  w: 1536,
  h: 1024,
  sw: 760,
  lw: 1536,
});
const FILES: Record<ArtName, Size> = {
  golubac: {
    small: "/art/golubac-900.webp",
    large: "/art/golubac-1942.webp",
    w: 1942,
    h: 809,
    sw: 900,
    lw: 1942,
  },
  deck: supplied("deck"),
  bay: supplied("bay"),
  confluence: scene("confluence"),
  gorge: scene("gorge"),
  lower: scene("lower"),
  delta: scene("delta"),
  coast: scene("coast"),
  strait: scene("strait"),
  passage: scene("passage"),
};

/** An illustration with its own phone crop where the wide picture would lose its subject. */
export function Art({
  name,
  sizes,
  className = "",
  priority = false,
  caption = false,
  decorative = false,
}: {
  name: ArtName;
  sizes: string;
  className?: string;
  priority?: boolean;
  caption?: boolean;
  decorative?: boolean;
}) {
  const { t } = useLocale();
  const f = FILES[name];
  return (
    <figure className={`${styles.figure} ${className}`}>
      <picture>
        {name === "golubac" ? (
          <source
            media="(max-width: 640px)"
            srcSet="/art/golubac-near-640.webp 640w, /art/golubac-near-932.webp 932w"
            sizes="100vw"
            width={932}
            height={809}
          />
        ) : null}
        <img
          src={f.large}
          srcSet={`${f.small} ${f.sw}w, ${f.large} ${f.lw}w`}
          sizes={sizes}
          width={f.w}
          height={f.h}
          alt={decorative ? "" : t(alt[name])}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
        />
      </picture>
      {caption ? <figcaption>{t(site.concept)}</figcaption> : null}
    </figure>
  );
}
