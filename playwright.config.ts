import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

const bundled = "/opt/pw-browsers/chromium";
const executablePath = process.env.CHROMIUM_PATH || (existsSync(bundled) ? bundled : undefined);
const port = Number(process.env.PORT ?? 3000);

/** Runs against the production build. An already running preview on the same port is reused. */
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 3,
  timeout: 45_000,
  reporter: "line",
  use: { baseURL: `http://127.0.0.1:${port}`, launchOptions: { executablePath }, trace: "off" },
  webServer: {
    command: `npx next start -p ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: true,
  },
});
