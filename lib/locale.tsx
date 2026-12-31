"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import type { Direction, Lang, T } from "./types";

/**
 * Language and direction live in the address (?lang=sr&dir=gr-bg) and nowhere else: no cookies,
 * no storage. That keeps every view shareable and the browser history honest.
 */
type Locale = {
  lang: Lang;
  dir: Direction;
  t: (copy: T) => string;
  setLang: (lang: Lang) => void;
  setDir: (dir: Direction) => void;
  href: (path: string) => string;
};

const Ctx = createContext<Locale | null>(null);

/** Remembers which marked block the reader is on, so a change of language does not move them. */
type Place = { key: string; offset: number };
const READING_LINE = 0.38;

function currentPlace(): Place | null {
  const line = window.innerHeight * READING_LINE;
  let best: { el: HTMLElement; top: number } | null = null;
  for (const el of document.querySelectorAll<HTMLElement>("[data-keep]")) {
    const top = el.getBoundingClientRect().top;
    if (top <= line && (!best || top >= best.top)) best = { el, top };
  }
  return best ? { key: best.el.dataset.keep ?? "", offset: best.top } : null;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const params = useSearchParams();
  const lang: Lang = params.get("lang") === "sr" ? "sr" : "en";
  const dir: Direction = params.get("dir") === "gr-bg" ? "gr-bg" : "bg-gr";
  const place = useRef<Place | null>(null);

  const change = useCallback((key: string, value: string | null) => {
    place.current = currentPlace();
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    window.history.replaceState(null, "", url);
  }, []);
  useLayoutEffect(() => {
    const kept = place.current;
    place.current = null;
    if (!kept) return;
    const el = document.querySelector(`[data-keep="${CSS.escape(kept.key)}"]`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - kept.offset;
    window.scrollTo({ top, behavior: "instant" });
  }, [lang, dir]);

  useEffect(() => {
    document.documentElement.lang = lang === "sr" ? "sr-Latn" : "en";
  }, [lang]);

  useEffect(() => {
    let timer = 0;
    const settle = () => {
      timer = window.setTimeout(
        () => document.documentElement.toggleAttribute("data-ready", true),
        300,
      );
    };
    if (document.readyState === "complete") settle();
    else window.addEventListener("load", settle, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", settle);
    };
  }, []);

  const value = useMemo<Locale>(
    () => ({
      lang,
      dir,
      t: (copy) => copy[lang],
      setLang: (next) => change("lang", next === "sr" ? "sr" : null),
      setDir: (next) => change("dir", next === "gr-bg" ? "gr-bg" : null),
      href: (path) => {
        const [rest, hash] = path.split("#");
        const [base, query] = rest.split("?");
        const q = new URLSearchParams(query);
        if (lang === "sr") q.set("lang", "sr");
        if (dir === "gr-bg") q.set("dir", "gr-bg");
        const search = q.toString();
        return `${base}${search ? `?${search}` : ""}${hash ? `#${hash}` : ""}`;
      },
    }),
    [lang, dir, change],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLocale() {
  const value = useContext(Ctx);
  if (!value) throw new Error("useLocale needs LocaleProvider");
  return value;
}

/** A link that carries the language and direction with it. */
export function LocalLink({
  href,
  ...rest
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const locale = useLocale();
  return <Link href={locale.href(href)} {...rest} />;
}

/** Keeps the tab title in step when the language changes without a page load. */
export function PageTitle({ title }: { title: T }) {
  const { t } = useLocale();
  const pathname = usePathname();
  const text = t(title);
  useEffect(() => {
    document.title = text;
  }, [text, pathname]);
  return null;
}
