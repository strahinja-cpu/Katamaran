// Launch a clean browser context for each width. Do not submit forms.

import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "@playwright/test";

const target = new URL(process.argv[2] ?? "http://127.0.0.1:3000/");
const label = process.argv[3] ?? "home";
if (
  !["http:", "https:"].includes(target.protocol) ||
  !["localhost", "127.0.0.1", "[::1]"].includes(target.hostname) ||
  target.username ||
  target.password
) {
  throw Error("Use a local HTTP preview without credentials.");
}
if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,50}$/.test(label)) {
  throw Error("Use a label of letters, numbers, underscores or dashes.");
}
const output = path.join(".site-review", label);
await mkdir(output, { recursive: true });
const userBrowser = process.env.CHROMIUM_PATH;
async function launch() {
  if (userBrowser) return chromium.launch({ executablePath: userBrowser });
  try {
    return await chromium.launch();
  } catch (err) {
    for (const binary of ["/usr/bin/google-chrome", "/usr/bin/chromium"]) {
      if (existsSync(binary)) {
        try {
          return await chromium.launch({ executablePath: binary });
        } catch {
          /* try the next available browser */
        }
      }
    }
    console.error(
      "Install Chromium using npx playwright install chromium or set CHROMIUM_PATH to a working local browser binary.",
    );
    throw err;
  }
}
const browser = await launch();
const results = [];
const sizes = [
  [320, 700],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 960],
];
try {
  for (const [width, height] of sizes) {
    const phone = width < 600;
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      isMobile: phone,
      hasTouch: width < 900,
      reducedMotion: "reduce",
      colorScheme: "light",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message.slice(0, 250)));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text().slice(0, 250));
    });
    const response = await page.goto(target.href, { waitUntil: "load", timeout: 45000 });
    if (new URL(page.url()).origin !== target.origin)
      throw Error("Unexpected redirect away from local preview.");
    await page.evaluate(async () => {
      await document.fonts.ready;
      const pageHeight = document.documentElement.scrollHeight;
      for (let y = 0; y < Math.min(pageHeight, 20000); y += Math.floor(innerHeight * 0.8)) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      await Promise.race([
        Promise.all([...document.images].map((img) => img.decode().catch(() => {}))),
        new Promise((r) => setTimeout(r, 3500)),
      ]);
      await document.fonts.ready;
    });
    const metrics = await page.evaluate(() => ({
      title: document.title,
      headings: Array.from(document.querySelectorAll("h1"), (h) => h.textContent.trim()).filter(
        Boolean,
      ),
      overflow: Math.max(
        0,
        document.documentElement.scrollWidth - document.documentElement.clientWidth,
      ),
      missingImages: Array.from(document.images)
        .filter((i) => i.complete && !i.naturalWidth && i.currentSrc)
        .map((i) => new URL(i.currentSrc).pathname.slice(0, 180)),
      viewport: innerWidth,
    }));
    const image = path.join(output, `${width}.png`);
    await page.screenshot({ path: image, fullPage: true, animations: "disabled", caret: "hide" });
    const audit = await new AxeBuilder({ page }).analyze();
    const violations = audit.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      reference: v.helpUrl,
      targets: v.nodes.slice(0, 8).map((n) => n.target),
    }));
    const failed =
      !response?.ok() ||
      !metrics.title ||
      !metrics.headings.length ||
      metrics.overflow > 1 ||
      metrics.missingImages.length > 0 ||
      errors.length > 0 ||
      violations.some((v) => ["critical", "serious"].includes(v.impact));
    results.push({
      width,
      height,
      image,
      status: response?.status(),
      ...metrics,
      errors,
      violations,
      failed,
    });
    console.log(
      `${width}px`,
      failed ? "CHECK" : "OK",
      `${metrics.overflow}px overflow`,
      `${violations.length} automated findings`,
      image,
    );
    if (failed) process.exitCode = 1;
    await context.close();
  }
} finally {
  await browser.close();
  const report = path.join(output, "report.json");
  await writeFile(report, `${JSON.stringify({ route: target.pathname, results }, null, 2)}\n`);
  console.log(`Inspect screenshots and ${report}. Automated results require human review.`);
}
