"use client";

import { useEffect, useState } from "react";
import { LanguageSwitch } from "@/components/shared/Controls";
import { Logo } from "@/components/shared/Logo";
import { a } from "@/content/a";
import { brand, site } from "@/content/site";
import { useLocale } from "@/lib/locale";
import styles from "./Header.module.css";

/** Clear over the opening water, paper afterwards. On phones it steps aside for the chart. */
export function Header() {
  const { t } = useLocale();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const seen = new IntersectionObserver(([e]) => setSolid(!e.isIntersecting), {
      rootMargin: "-128px 0px 0px 0px",
    });
    seen.observe(hero);
    return () => seen.disconnect();
  }, []);
  return (
    <header className={styles.header} data-solid={solid || undefined}>
      <a href="#top" aria-label={brand} className={styles.brand}>
        <Logo />
      </a>
      <nav aria-label={t(a.nav)}>
        <a href="#idea">{t(a.navIdea)}</a>
        <a href="#voyage">{t(a.navVoyage)}</a>
        <a href="#map">{t(a.navMap)}</a>
        <a href="#stories">{t(a.navStories)}</a>
        <a href="#contact">{t(a.navContact)}</a>
      </nav>
      <LanguageSwitch />
      <a href="#survey" className={styles.survey}>
        <span className={styles.long}>{t(site.survey)}</span>
        <span className={styles.short}>{t(a.surveyShort)}</span>
      </a>
    </header>
  );
}
