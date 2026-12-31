// Verify project files separately from Git history and runtime discovery.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const local = ["site-directions", "site-build", "site-review"];
const upstream = ["frontend-design", "web-design-guidelines", "vercel-react-best-practices"];
const localOnly = process.argv.includes("--local");
const needCommit = process.argv.includes("--committed");
const git = (...args) => spawnSync("git", args, { encoding: "utf8" });
const branch = git("branch", "--show-current").stdout?.trim();
const commit = git("rev-parse", "--short", "HEAD");
console.log(
  "Current branch",
  branch || "(detached or unavailable)",
  "HEAD",
  commit.status === 0 ? commit.stdout.trim() : "(none)",
);
let failures = 0;
for (const name of [...local, ...(localOnly ? [] : upstream)]) {
  const file = `.claude/skills/${name}/SKILL.md`;
  let ok = false;
  let reason = "";
  try {
    const resolved = fs.realpathSync(file);
    const relative = path.relative(fs.realpathSync("."), resolved);
    if (relative.startsWith("..") || path.isAbsolute(relative)) throw Error("outside project");
    const text = fs.readFileSync(file, "utf8").replaceAll("\r\n", "\n");
    const front = text.match(/^---\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
    const declared = front?.[1].match(/^name:[ \t]*['"]?([a-z0-9-]+)['"]?[ \t]*$/m)?.[1];
    if (!front || declared !== name || !/^description:[ \t]*\S/m.test(front[1]) || !front[2].trim())
      throw Error("check name, description and instructions");
    ok = true;
  } catch (e) {
    reason = e.code === "ENOENT" ? "missing" : e.message;
  }
  const saved =
    ok &&
    git("cat-file", "-e", `HEAD:${file}`).status === 0 &&
    git("status", "--porcelain", "--", path.dirname(file)).stdout?.trim() === "";
  console.log(name, ok ? "valid" : reason, saved ? "in HEAD" : "outside HEAD or changed");
  if (!ok || (needCommit && !saved)) failures++;
}
if (!localOnly && !fs.existsSync("skills-lock.json"))
  console.log("No skills-lock.json. Check how external files were installed.");
console.log(
  "This checks files and Git. Confirm command discovery separately in a new Claude Code session.",
);
if (failures) process.exitCode = 1;
