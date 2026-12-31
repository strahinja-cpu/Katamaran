"use client";

import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { LanguageSwitch } from "@/components/shared/Controls";
import { Logo } from "@/components/shared/Logo";
import { SurveyProvider } from "@/components/shared/SurveyState";
import { b, nav } from "@/content/b";
import { brand, site } from "@/content/site";
import { LocalLink, useLocale } from "@/lib/locale";
import styles from "./Shell.module.css";

const SURVEY = "/concept-b/survey";

export function Shell({ children }: { children: ReactNode }) {
  const { t } = useLocale();
  const pathname = usePathname();
  return (
    <SurveyProvider>
      <a className="skipLink" href="#main">
        {t(site.skip)}
      </a>
      {pathname === SURVEY ? <SurveyBar /> : <Masthead key={pathname} pathname={pathname} />}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      {pathname === SURVEY ? null : <Foot pathname={pathname} />}
    </SurveyProvider>
  );
}

const isHere = (pathname: string, path: string) =>
  pathname === path || pathname.startsWith(`${path}/`);

function Masthead({ pathname }: { pathname: string }) {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    // tabbing past the last link closes the menu instead of moving focus underneath it
    const onFocus = (event: FocusEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 60rem)");
    const onWide = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={styles.masthead} ref={box}>
      <div className={styles.row}>
        <LocalLink href="/concept-b" aria-label={brand} className={styles.brand}>
          <Logo />
        </LocalLink>
        <p className={styles.status}>{t(site.status)}</p>
        <LanguageSwitch />
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? t(b.closeMenu) : undefined}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
              <path d="M3 3l14 14M17 3L3 17" />
            </svg>
          ) : (
            t(b.menu)
          )}
        </button>
      </div>
      <nav id="menu" aria-label={t(b.main)} className={styles.nav} data-open={open || undefined}>
        <ul>
          {nav.map((item) => (
            <li key={item.path}>
              <LocalLink
                href={item.path}
                aria-current={isHere(pathname, item.path) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {t(item.label)}
              </LocalLink>
            </li>
          ))}
        </ul>
        <LocalLink href={SURVEY} className={styles.survey} onClick={() => setOpen(false)}>
          {t(site.survey)}
        </LocalLink>
      </nav>
    </header>
  );
}

/** The survey page drops the full menu so there is one task and one way out. */
function SurveyBar() {
  const { t } = useLocale();
  return (
    <header className={styles.surveyBar}>
      <LocalLink href="/concept-b" aria-label={brand} className={styles.brand}>
        <Logo />
      </LocalLink>
      <LanguageSwitch />
      <LocalLink href="/concept-b" className={styles.exit}>
        {t(b.exit)}
      </LocalLink>
    </header>
  );
}

function Foot({ pathname }: { pathname: string }) {
  const { t } = useLocale();
  return (
    <footer className={styles.foot}>
      <div>
        <Logo />
        {pathname === "/concept-b" ? (
          <p className={styles.tagline} lang="en">
            {site.tagline.en}
          </p>
        ) : null}
        <p>{t(site.status)}</p>
      </div>
      <nav aria-label={t(b.footNav)}>
        <ul>
          <li>
            <LocalLink href="/concept-b">{t(b.home)}</LocalLink>
          </li>
          {nav.map((item) => (
            <li key={item.path}>
              <LocalLink href={item.path}>{t(item.label)}</LocalLink>
            </li>
          ))}
          <li>
            <LocalLink href={SURVEY}>{t(site.survey)}</LocalLink>
          </li>
        </ul>
      </nav>
      <LocalLink href="/" className={styles.compare}>
        {t(site.compare)}
      </LocalLink>
    </footer>
  );
}
