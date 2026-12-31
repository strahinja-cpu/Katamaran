import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { stories } from "../content/stories";
import { watch } from "./helpers";

const B = ["", "/journey", "/life-on-board", "/stories", "/survey", "/contact", "/preview-data"];
const ROUTES = [
  "/",
  "/concept-a",
  ...B.map((p) => `/concept-b${p}`),
  ...stories.map((s) => `/concept-b/stories/${s.slug}`),
];

for (const route of ROUTES) {
  test(`${route}: fits every width in both languages, no errors, no axe findings`, async ({
    page,
  }) => {
    const clean = watch(page);
    for (const lang of ["en", "sr"]) {
      await page.setViewportSize({ width: 1440, height: 900 });
      const response = await page.goto(lang === "sr" ? `${route}?lang=sr` : route);
      expect(response?.headers()["x-robots-tag"]).toContain("noindex");
      const html = (await response?.text()) ?? "";
      expect(html).toContain(`<html lang="${lang === "sr" ? "sr-Latn" : "en"}"`);
      expect(html).toMatch(/<meta name="robots" content="noindex/);
      await expect(page.locator("h1")).toHaveCount(1);
      // 640 wide is what a 1280 screen shows at 200% zoom
      for (const width of [320, 390, 640, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: width < 700 ? 800 : 900 });
        const over = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(over, `${lang} ${width}px`).toBeLessThanOrEqual(0);
      }
      for (const width of [390, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const axe = new AxeBuilder({ page });
        // On a wide screen with motion this one sentence lies on the painted sea. Axe cannot see
        // the canvas, so it is checked by eye. The next test covers it with reduced motion.
        if (width === 1440) axe.exclude("[data-open]");
        const { violations } = await axe.analyze();
        const found = violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`);
        expect(found, `${lang} ${width}px`).toEqual([]);
      }
    }
    clean();
  });
}

test("version A stays readable when motion is reduced", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const url of ["/concept-a", "/concept-a?dir=gr-bg&lang=sr"]) {
    for (const width of [390, 1024, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(url);
      const { violations } = await new AxeBuilder({ page }).analyze();
      const found = violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`);
      expect(found, `${url} ${width}px`).toEqual([]);
    }
  }
});

test("the review page leads to both versions and back", async ({ page }) => {
  await page.goto("/?lang=sr");
  for (const id of ["a", "b"]) {
    await page.locator(`main a[href*="/concept-${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/concept-${id}\\?lang=sr`));
    await page.getByRole("link", { name: "Obe verzije" }).click();
    await expect(page).toHaveURL(/\/\?lang=sr$/);
  }
});

test("the page does not shift while slow pictures arrive", async ({ page }) => {
  await page.route(/\.(webp|png)$/, async (route) => {
    await new Promise((done) => setTimeout(done, 700));
    await route.continue();
  });
  for (const url of ["/concept-a", "/concept-b", "/concept-b/life-on-board"]) {
    await page.goto(url);
    const shift = await page.evaluate(
      () =>
        new Promise<number>((done) => {
          let total = 0;
          new PerformanceObserver((list) => {
            for (const e of list.getEntries() as (PerformanceEntry & {
              value: number;
              hadRecentInput: boolean;
            })[]) {
              if (!e.hadRecentInput) total += e.value;
            }
          }).observe({ type: "layout-shift", buffered: true });
          setTimeout(() => done(total), 1500);
        }),
    );
    expect(shift, url).toBeLessThan(0.05);
  }
});
