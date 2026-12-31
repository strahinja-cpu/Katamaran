import { expect, type Page, test } from "@playwright/test";
import { stops } from "../lib/places";
import { answerStep, noStorage, settle, watch } from "./helpers";

const ORDER = stops.map((s) => s.id);
const stage = (page: Page) => page.getByTestId("stage");
const distance = async (page: Page) => Number(await stage(page).getAttribute("data-distance"));
const jump = async (page: Page, y: number) => {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await settle(page);
};
const topOf = (page: Page, id: string) =>
  page.evaluate((name) => {
    const el = document.getElementById(name) as HTMLElement;
    const margin =
      (Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) +
      (Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0);
    return Math.round(el.getBoundingClientRect().top + scrollY - margin);
  }, id);
const ready = async (page: Page, url = "/concept-a") => {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await expect(stage(page))
    .toHaveAttribute("data-active", /.+/, { timeout: 5000 })
    .catch(() => {});
  await page.waitForTimeout(600);
};
/** Distance in pixels between the centre of the boat and the marker of a stop. */
const miss = (page: Page, id: string) =>
  page.evaluate((stop) => {
    const at = (el: Element) => new DOMMatrix(getComputedStyle(el).transform);
    const boat = at(document.querySelector('[data-testid="boat"]') as Element);
    const mark = at(document.querySelector(`[data-marker="${stop}"]`) as Element);
    return Math.hypot(boat.e - mark.e, boat.f - mark.f);
  }, id);

for (const [name, size] of Object.entries({
  desktop: { width: 1440, height: 900 },
  phone: { width: 390, height: 844 },
})) {
  test.describe(name, () => {
    test.use({ viewport: size });

    for (const dir of ["bg-gr", "gr-bg"] as const) {
      test(`${dir}: waits through the introduction, then meets all nine places`, async ({
        page,
      }) => {
        const clean = watch(page);
        await ready(page, `/concept-a${dir === "gr-bg" ? "?dir=gr-bg" : ""}`);
        const order = dir === "bg-gr" ? ORDER : [...ORDER].reverse();
        const first = await topOf(page, order[0]);
        await jump(page, first);
        const start = await distance(page);
        // still during the benefits, the suitability section and the departure view
        for (const y of [0, await topOf(page, "idea"), await topOf(page, "suit"), first - 200]) {
          await jump(page, y);
          const now = await stage(page).getAttribute("data-distance");
          if (now) expect(Number(now)).toBe(start);
        }
        let last = start;
        for (const id of order) {
          await jump(page, await topOf(page, id));
          await expect(stage(page)).toHaveAttribute("data-active", id);
          expect(await miss(page, id), id).toBeLessThan(1.5);
          const now = await distance(page);
          if (id !== order[0]) {
            expect(dir === "bg-gr" ? now > last : now < last, id).toBe(true);
          }
          last = now;
        }
        // past the arrival the boat stays put
        await jump(page, (await topOf(page, order[8])) + 300);
        expect(await distance(page)).toBe(last);
        clean();
      });
    }

    test("scrolling up retraces the same water, and stopping stops the boat", async ({ page }) => {
      await ready(page);
      const from = await topOf(page, "fortress");
      const to = await topOf(page, "delta");
      const down: number[] = [];
      const points = Array.from({ length: 12 }, (_, i) => from + ((to - from) * i) / 11);
      for (const y of points) {
        await jump(page, y);
        down.push(await distance(page));
      }
      await page.waitForTimeout(500);
      expect(await distance(page)).toBe(down[11]);
      const up: number[] = [];
      for (const y of [...points].reverse()) {
        await jump(page, y);
        up.push(await distance(page));
      }
      expect(up.reverse()).toEqual(down);
      expect(new Set(down).size).toBe(12);
    });

    test("the language changes mid-voyage without losing the place", async ({ page }) => {
      await ready(page);
      await jump(page, (await topOf(page, "strait")) + 60);
      const before = await page.locator("#strait").boundingBox();
      if (name === "phone") {
        await page.locator("[data-bar] [aria-controls=stop-index]").click();
        await page.locator("#stop-index").getByTestId("language").click();
      } else await page.getByTestId("language").first().click();
      await expect(page.locator("html")).toHaveAttribute("lang", "sr-Latn");
      await settle(page);
      await expect(stage(page)).toHaveAttribute("data-active", "strait");
      const after = await page.locator("#strait").boundingBox();
      expect(Math.abs((after?.y ?? 0) - (before?.y ?? 0))).toBeLessThan(3);
      expect(page.url()).toContain("lang=sr");
    });

    test("turning round mid-voyage keeps the place and reverses the boat", async ({ page }) => {
      await ready(page, "/concept-a#delta");
      await jump(page, await topOf(page, "delta"));
      if (name === "phone") {
        await page.locator("[data-bar] [aria-controls=stop-index]").click();
        await page
          .locator("#stop-index")
          .getByRole("button", { name: "Greece to Belgrade" })
          .click();
      } else {
        await page.evaluate(() => {
          const button = [...document.querySelectorAll("#voyage button")].find(
            (b) => b.textContent === "Greece to Belgrade",
          );
          (button as HTMLButtonElement).click();
        });
      }
      await settle(page);
      await expect(stage(page)).toHaveAttribute("data-active", "delta");
      await page.waitForTimeout(500);
      const here = await distance(page);
      await jump(page, (await topOf(page, "delta")) + 400);
      expect(await distance(page)).toBeLessThan(here);
    });

    test("opening a story keeps the reader where they are", async ({ page }) => {
      await ready(page);
      await jump(page, (await topOf(page, "gorge")) + 250);
      const summary = page.locator("#gorge summary");
      const before = await summary.boundingBox();
      await summary.click();
      await expect(page.locator("#gorge details p").first()).toBeVisible();
      const after = await summary.boundingBox();
      expect(Math.abs((after?.y ?? 0) - (before?.y ?? 0))).toBeLessThan(2);
      await page.waitForTimeout(600);
      await jump(page, await topOf(page, "lower"));
      expect(await miss(page, "lower")).toBeLessThan(1.5);
    });

    test("direct links land on their stop and Back returns", async ({ page }) => {
      await ready(page, "/concept-a#strait");
      await expect(stage(page)).toHaveAttribute("data-active", "strait");
      expect(await page.evaluate(() => Math.round(scrollY))).toBe(await topOf(page, "strait"));
      await page
        .locator(name === "phone" ? "[data-bar] a[href='#survey']" : "header a[href='#survey']")
        .click();
      await expect(page).toHaveURL(/#survey$/);
      await page.goBack();
      await expect(page).toHaveURL(/#strait$/);
      await expect(stage(page)).toHaveAttribute("data-active", "strait");
    });

    test("the chart never takes over the screen", async ({ page }) => {
      await ready(page);
      await jump(page, (await topOf(page, "lower")) + 100);
      const box = await stage(page).boundingBox();
      if (name === "phone") expect(box?.height ?? 0).toBeLessThanOrEqual(size.height * 0.36);
      else expect(box?.height ?? 0).toBeLessThanOrEqual(size.height);
    });
  });
}

test("previous, next and the keyboard work", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page, "/concept-a#lower");
  await page.getByRole("button", { name: "Next place" }).click();
  await expect(stage(page)).toHaveAttribute("data-active", "delta");
  await page.getByRole("button", { name: "Previous place" }).focus();
  await page.keyboard.press("Enter");
  await expect(stage(page)).toHaveAttribute("data-active", "lower");
  await expect(page.getByRole("button", { name: "Previous place" })).toBeFocused();
  const link = page
    .getByRole("navigation", { name: "Nine places on the route" })
    .getByRole("link", { name: /Golubac/ });
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(stage(page)).toHaveAttribute("data-active", "fortress");
});

test("reduced motion shows the whole route with stops only", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await ready(page);
  const a = await topOf(page, "fortress");
  const b = await topOf(page, "gorge");
  await jump(page, a);
  const at = await distance(page);
  await jump(page, a + (b - a) * 0.3);
  expect(await distance(page)).toBe(at);
  await jump(page, b);
  expect(await distance(page)).toBeGreaterThan(at);
  expect(await miss(page, "gorge")).toBeLessThan(1.5);
});

test("a phone on its side releases the chart", async ({ page }) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await ready(page, "/concept-a#delta");
  await jump(page, (await topOf(page, "delta")) + 100);
  const position = await stage(page).evaluate((el) => getComputedStyle(el).position);
  expect(position).not.toBe("sticky");
});

test("survey and email run to the end with nothing sent or stored", async ({ page, context }) => {
  const clean = watch(page);
  await ready(page, "/concept-a#survey");
  const survey = page.locator("#survey");
  await expect(survey.getByText("Preview only. Nothing will be sent or saved.")).toBeVisible();
  await survey.getByRole("button", { name: "Take the survey" }).click();
  for (let step = 1; step <= 5; step++) {
    await expect(survey.getByText(`Step ${step} of 5`)).toBeVisible();
    await answerStep(page);
    await survey.locator('button[type="submit"]').click();
  }
  await expect(survey.getByText("Preview only. Nothing was sent or saved.")).toBeVisible();
  await page.locator("#updates-email").fill("name@example.com");
  await page.getByRole("checkbox", { name: /I agree/ }).check();
  await page.getByRole("button", { name: "Send me updates" }).click();
  await expect(
    page.locator("#updates").getByText("Preview only. Nothing was sent or saved."),
  ).toBeVisible();
  expect(page.url()).not.toContain("example.com");
  await noStorage(page, context);
  clean();
});
