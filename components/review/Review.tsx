"use client";

import { LanguageSwitch } from "@/components/shared/Controls";
import { Logo } from "@/components/shared/Logo";
import { review } from "@/content/review";
import { LocalLink, PageTitle, useLocale } from "@/lib/locale";
import styles from "./Review.module.css";

const VERSIONS = [
  { id: "a", name: review.aName, text: review.aText, shot: review.shotA },
  { id: "b", name: review.bName, text: review.bText, shot: review.shotB },
] as const;

/** The reviewer's way in. Captures come from `npm run review:shots`. */
export function Review() {
  const { t, lang } = useLocale();
  return (
    <main className={styles.review}>
      <PageTitle title={review.title} />
      <header>
        <Logo />
        <LanguageSwitch />
      </header>
      <div className={styles.intro}>
        <h1>{t(review.heading)}</h1>
        <p>{t(review.intro)}</p>
      </div>
      <div className={styles.versions}>
        {VERSIONS.map((v, i) => (
          <LocalLink key={v.id} href={`/concept-${v.id}`} className={styles[v.id]}>
            <div className={styles.shots}>
              <img
                src={`/review/${v.id}-${lang}-wide.webp`}
                width={1440}
                height={900}
                alt={t(v.shot)}
                fetchPriority={i === 0 ? "high" : "auto"}
              />
              <img
                src={`/review/${v.id}-${lang}-phone.webp`}
                width={390}
                height={844}
                alt=""
                className={styles.phone}
              />
            </div>
            <h2>{t(v.name)}</h2>
            <p>{t(v.text)}</p>
            <span className={styles.open}>
              {t(review.open)} {v.id.toUpperCase()}
            </span>
          </LocalLink>
        ))}
      </div>
    </main>
  );
}
