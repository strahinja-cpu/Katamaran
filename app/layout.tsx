import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import { LocaleProvider } from "@/lib/locale";
import { fontClasses } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Explorer Adventure Club",
  description: "A proposed voyage by motor catamaran between Belgrade and Greece.",
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#09243b" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const lang = (await headers()).get("x-site-lang") === "sr" ? "sr-Latn" : "en";
  return (
    <html
      lang={lang}
      className={fontClasses}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
