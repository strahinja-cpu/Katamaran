import { type BrowserContext, expect, type Page } from "@playwright/test";

export const SITE = "http://127.0.0.1";

/** Fails the test on console errors, page errors, broken files, writes or outside requests. */
export function watch(page: Page) {
  const problems: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`error: ${e.message}`));
  page.on("request", (r) => {
    if (!["GET", "HEAD"].includes(r.method())) problems.push(`${r.method()} ${r.url()}`);
    if (!/^(http:\/\/127\.0\.0\.1|data:|blob:)/.test(r.url())) problems.push(`outside: ${r.url()}`);
  });
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`);
  });
  return () => expect(problems).toEqual([]);
}

export async function noStorage(page: Page, context: BrowserContext) {
  expect(await context.cookies()).toEqual([]);
  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length);
  expect(stored).toBe(0);
}

/** Answers every visible question on the current step with its first option. */
export async function answerStep(page: Page) {
  for (let pass = 0; pass < 4; pass++) {
    for (const field of await page.locator("[data-question]").all()) {
      const select = field.locator("select");
      if (await select.count()) {
        await select.selectOption({ index: 1 });
        continue;
      }
      const box = field.locator("input");
      if ((await box.count()) && !(await field.locator("input:checked").count())) {
        await box.first().check();
      }
    }
  }
}

export const settle = (page: Page) =>
  page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
