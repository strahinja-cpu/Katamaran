import localFont from "next/font/local";

/** Letters outside basic Latin (č ć š ž đ and capitals) load from a second small file. */
export const serif = localFont({
  src: [
    { path: "./fonts/brygada-1918-latin-wght-normal.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/brygada-1918-latin-wght-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
export const serifExt = localFont({
  src: [
    {
      path: "./fonts/brygada-1918-latin-ext-wght-normal.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/brygada-1918-latin-ext-wght-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-serif-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-017F, U+0218-021B" }],
});
export const sans = localFont({
  src: "./fonts/commissioner-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});
export const sansExt = localFont({
  src: "./fonts/commissioner-latin-ext-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-sans-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-017F, U+0218-021B" }],
});
export const fontClasses = [serif, serifExt, sans, sansExt].map((f) => f.variable).join(" ");
