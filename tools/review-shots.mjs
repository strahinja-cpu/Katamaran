// Captures the first screen of each version for the comparison page at "/".
// Usage: start the site, then `npm run review:shots -- http://127.0.0.1:3000`
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const base = process.argv[2] ?? "http://127.0.0.1:3000";
const out = new URL("../public/review/", import.meta.url).pathname;
await mkdir(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
});
const sizes = { wide: [1440, 900, 1], phone: [390, 844, 1.5] };
await Promise.all(
  Object.entries(sizes).map(async ([name, [width, height, deviceScaleFactor]]) => {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    for (const version of ["a", "b"]) {
      for (const lang of ["en", "sr"]) {
        await page.goto(`${base}/concept-${version}${lang === "sr" ? "?lang=sr" : ""}`, {
          waitUntil: "load",
        });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(400);
        await sharp(await page.screenshot())
          .webp({ quality: 82 })
          .toFile(`${out}${version}-${lang}-${name}.webp`);
      }
    }
  }),
);
await browser.close();
