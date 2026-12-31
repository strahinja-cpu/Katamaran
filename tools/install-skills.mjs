// Run separately from the offline starter. Limit writes to project skills.
// Review upstream content and the resulting diff before committing.

import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

if (resolve(".") !== resolve(dirname(fileURLToPath(import.meta.url)), ".."))
  throw Error("Run from the project root.");
const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 20)) throw Error("Select Node 22.20+ or Node 24 LTS.");
const sources = [
  ["anthropics/skills", ["frontend-design"]],
  ["vercel-labs/agent-skills", ["web-design-guidelines", "vercel-react-best-practices"]],
];
const inspect = process.argv.includes("--plan");
const lock = existsSync("skills-lock.json")
  ? JSON.parse(readFileSync("skills-lock.json", "utf8")).skills
  : {};
for (const item of [".claude", ".claude/skills", ".agents", ".agents/skills", "skills-lock.json"]) {
  if (lstatSync(item, { throwIfNoEntry: false })?.isSymbolicLink())
    throw Error(`Inspect existing link first ${item}`);
}
let issues = 0;
for (const [repo, items] of sources) {
  const names = items.filter((n) => {
    const existing = [".claude/skills/", ".agents/skills/"].some((base) =>
      lstatSync(base + n, { throwIfNoEntry: false }),
    );
    if (existing || lock?.[n]) {
      console.log("Preserving existing skill or lock entry", n);
      if (lock?.[n]?.source && lock[n].source !== repo) {
        console.warn("Inspect different source for", n);
        issues++;
      }
      return false;
    }
    return true;
  });
  if (!names.length) continue;
  const args = [
    "--yes",
    "skills@1.13.1",
    "add",
    repo,
    "--skill",
    ...names,
    "--agent",
    "claude-code",
    "--project",
    "--copy",
    "--yes",
    "--no-telemetry",
    "--no-config",
  ];
  console.log(`npx ${args.join(" ")}`);
  if (inspect) continue;
  const r = spawnSync("npx", args, { stdio: "inherit", shell: process.platform === "win32" });
  if (r.status !== 0) {
    console.error("Could not install from", repo, r.error?.message ?? "");
    issues++;
  }
}
if (!inspect) {
  const checked = spawnSync(process.execPath, ["tools/check-skills.mjs"], { stdio: "inherit" });
  if (issues || checked.status !== 0) process.exitCode = 1;
}
