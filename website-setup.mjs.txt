// Website starter for a new GitHub repository. Run under Node 24 LTS.
// Preview with node website-setup.mjs --plan. Then run node website-setup.mjs.
// Writes text files only. No network, shell commands or changes to existing files.
// Read docs/setup.md after unpacking. The skill installer runs separately.
import { lstatSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
if(resolve('.')!==root) throw Error('Run from the folder containing website-setup.mjs.')
if(process.argv.slice(2).some(arg=>arg!=='--plan')) throw Error('Expected only --plan or no flags.')
const preview = process.argv.includes('--plan')
const writes = []
const conflicts = []
for(const [relative,body] of Object.entries(starterFiles())){
  const target = resolve(root,relative)
  if (!target.startsWith(root+sep)) throw Error('Invalid output path')
  let here = root
  for(const piece of relative.split('/')){
    here = resolve(here,piece)
    const entry = lstatSync(here,{throwIfNoEntry:false})
    if (entry?.isSymbolicLink()) throw Error('Refusing to follow symlink '+relative)
    if(entry && here!==target && !entry.isDirectory()) throw Error('Expected a folder at '+here)
  }
  const current = lstatSync(target,{throwIfNoEntry:false})
  if(!current) writes.push({target,relative,body})
  else if(current.isFile() && readFileSync(target,'utf8').replaceAll('\r\n','\n')===body) console.log('Unchanged',relative)
  else if(relative==='README.md') console.log('Keeping your README.md. See docs/setup.md for instructions.')
  else conflicts.push(relative)
}
if(conflicts.length) throw Error('No files written. Review existing paths before continuing — '+conflicts.join(', '))
for(const {target,relative,body} of writes){
  if(!preview){
    mkdirSync(dirname(target),{recursive:true})
    writeFileSync(target,body,{flag:'wx'})
  }
  console.log(preview?'Would create':'Created',relative)
}
console.log(preview?'Preview only. No files created.':'Starter ready. Read docs/setup.md and review tools/install-skills.mjs before installing external skills.')

// Each string below is one complete project file.
function starterFiles(){
  return {
    "README.md": `# Website starter

Open [the setup guide](docs/setup.md) and fill in [the site brief](docs/brief.md) with Claude. The starter homepage is a temporary browser-only brief editor. The studio commands are /site-directions, /site-build and /site-review.

Use Node 24 LTS. Install dependencies with npm install, then use npm run dev for local development. Follow the setup guide to install the external skills, run browser checks and confirm the project files are committed.
`,
    "docs/setup.md": `# Start a website with Claude Code

This is a starting point for a new website. The first page is a temporary brief editor. You can instead give Claude the brief directly in chat. Replace the editor before launch.

## First run

Use Node 24 LTS and npm. Start in the project root on your setup branch. The starter uses Next.js App Router, TypeScript, CSS Modules, Biome, Playwright and axe. It does not connect hosting, run global installers or change account settings.

1. Run \`npm install\` on first use. Commit the resulting package-lock.json. On subsequent clean checkouts use \`npm ci\`.
2. Check the built-in project skills with \`npm run check:skills -- --local\`.
3. Inspect the external commands with \`npm run setup:skills -- --plan\`. Use \`npm run setup:skills\` to install the three named skills. This step needs access to npm and the two public GitHub repositories. Review all incoming files before committing them.
4. Run \`npm run check:skills\`. All six files should be valid. The script checks local files even if the external install is incomplete. The \`--local\` option checks only the three original commands.
5. Run \`npm run lint\`, \`npm run typecheck\` and \`npm run build\`. Run \`npx playwright install chromium\` if needed. Start the preview with \`npm start -- --hostname 127.0.0.1 --port 3000\`. With the preview running, use \`npm run preview:check -- http://127.0.0.1:3000/ home\`.
6. Inspect .site-review/home/ for five screenshots and report.json. The automated report cannot judge visual quality or all accessibility issues. Keep screenshots private. If browser downloads are blocked, point CHROMIUM_PATH to a working Chromium binary or use the browser available in the environment.
7. After review, commit project files, .claude/skills and any generated project lockfiles on the task branch. Exclude .env files, caches, node_modules, credentials and screenshots. Run \`npm run check:skills -- --committed\` and check the branch name. Open the next session from a branch containing that commit. A fresh branch from main will only include it after the setup changes have been merged into main.

## Which skill does what?

| Project command | Purpose |
| --- | --- |
| /site-directions | Use a brief to create two working concepts. Compare phone and desktop previews. |
| /site-build | Implement the chosen concept and real visitor flows. |
| /site-review | Inspect screenshots, accessibility and usability. Request fixes explicitly. |

| External skill | Source | Purpose |
| --- | --- | --- |
| frontend-design | [Anthropic](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Distinctive art direction, hierarchy and typography |
| web-design-guidelines | [Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | Interaction and interface review |
| vercel-react-best-practices | [Vercel](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) | React and Next.js performance |

The installer uses the [Vercel skills CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) in project copy mode. It skips existing folders or lock entries so it cannot silently replace a custom skill with an upstream one. If an entry exists without its files, inspect the lock and working tree before restoring the missing files. If the installer cannot access GitHub, report exactly which external skills are missing. Use the three local workflows in the meantime. Never bypass TLS verification or install a similarly named package as a substitute.

## Working in the cloud

[Claude Code project skills](https://code.claude.com/docs/en/skills) live in .claude/skills. The three custom workflows are intended for manual use. When slash commands are unavailable, ask Claude to read the named SKILL.md directly and follow its instructions. A local check confirms files and Git history, not runtime discovery or a remote push. If a session cannot see a file, compare its branch and commit with the setup commit first.

After the first successful setup, the original website-setup.mjs is unnecessary at runtime. Keep it as a record or remove it from the branch when requested. It only writes missing files. Do not rerun it after replacing the brief editor, since it can recreate deleted starter files.
`,
    "docs/brief.md": `# Website brief

Complete this from the owner's answers. Leave unknowns unresolved. Keep private information out of this document.

## Who and why

- Brand and one-sentence offer
- Primary visitor and the situation that brought them here
- Most important action and its destination
- Main hesitation and a verifiable answer
- Secondary visitors, if any

## What belongs on the site

- Pages or tasks needed at launch
- Genuine proof, examples or work samples and their sources
- Exact public facts, names and contact information
- Required integrations, languages and constraints
- What must stay out

## Visual references

- Existing logo, photos, typefaces and usage permissions
- Up to three references and the specific feature to learn from each
- Style preferences and things to avoid

## Open items

Record missing content, proposed assumptions and approvals here. Keep draft ideas separate from publishable claims.
`,
    "CLAUDE.md": `# How we build this website

Use the current request and the confirmed facts in docs/brief.md. Check docs/direction.md when it exists. Follow the framework guidance in AGENTS.md and the local Next.js docs. Use npm and the versions in the lockfile. Stay on the intended task branch. Preserve unrelated changes. Do not publish, merge, connect services, send messages or spend money without an explicit request.

## Design decisions

- Start with a real visitor, the one thing they came to do and the evidence that would let them act. Do not impose a business, logo or target audience on a new project.
- The starter page is a temporary, noindex brief editor. Its styling, metadata and text are disposable. Never use it as the visual reference for the finished site. Replace it when building the chosen design. Do not ship this editor or its metadata on public pages.
- During exploration use /site-directions. Use /site-build once a direction is chosen. Use /site-review for an evidence-based review. If a command is unavailable, read its .claude/skills/<name>/SKILL.md file and perform the steps directly.
- Use frontend-design for art direction, vercel-react-best-practices for implementation and web-design-guidelines for review when installed. Use the repository’s Node Playwright checks for browser testing. Only use relevant skills. If an external skill is absent, report it and continue with the project instructions.
- Use specific, ordinary language. No invented proof, reviews, numbers, clients, availability, credentials or guarantees. If any headline works equally well after swapping in a competitor's name, rewrite it. Remove empty sections. A real detail beats decorative filler.
- Design a hierarchy specific to the subject. Use an intentional type scale, spacing rhythm, image treatment and layout. Make a phone composition as carefully as the desktop one. Avoid a stock stack of centered slogan, generic badge, two buttons, feature cards, stats and FAQ. Use cards for genuinely repeatable items. Motion should explain a change of state and respect reduced motion.
- Use approved assets and preserve logo proportions. Record the origin and usage rights of photos, fonts and illustrations. Do not present simulated work as real or copy another brand's identity. Keep secrets, personal data and sensitive screenshots out of Git.

## Definition of done

Run npm run lint, npm run typecheck and npm run build. Start a local preview, run npm run preview:check -- http://127.0.0.1:3000/ home and actually view the captures. Test keyboard navigation, menus and the main user action with safe test data. Fix and recheck. Report the tested routes, images viewed, failing checks and remaining decisions. Do not claim any visual check that did not run.
`,
    "AGENTS.md": `<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in \`node_modules/next/dist/docs/\` (resolved from this file's directory; in monorepos the \`next\` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by \`next dev\` — verify at \`node_modules/next/dist/server/lib/generate-agent-files.js\`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during \`next dev\` or \`next build\` are part of the \`experimental.agentUpgrade\` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
`,
    ".gitignore": `# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

# Local QA and editor settings
/.site-review/
/playwright-report/
/test-results/
.claude/settings.local.json
`,
    "package.json": `{
  "name": "site-starter",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "biome lint app tools next.config.ts",
    "check:skills": "node tools/check-skills.mjs",
    "preview:check": "node tools/capture.mjs",
    "typecheck": "next typegen && tsc --noEmit",
    "setup:skills": "node tools/install-skills.mjs",
    "format": "biome format --write app tools next.config.ts"
  },
  "dependencies": {
    "next": "16.5.3",
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@axe-core/playwright": "4.14.1",
    "@playwright/test": "1.66.1",
    "@types/node": "20.19.43",
    "@types/react": "19.3.4",
    "@types/react-dom": "19.3.0",
    "typescript": "5.9.3",
    "@biomejs/biome": "2.6.12"
  }
}
`,
    "tsconfig.json": `{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts",
    "**/*.mts"
  ],
  "exclude": ["node_modules"]
}
`,
    "next.config.ts": `import type { NextConfig } from "next";

const config: NextConfig = { devIndicators: false };
export default config;
`,
    "biome.json": `{
  "formatter": { "enabled": true, "indentStyle": "space", "indentWidth": 2, "lineWidth": 100 },
  "linter": { "enabled": true },
  "css": { "parser": { "cssModules": true } }
}
`,
    ".claude/skills/site-build/SKILL.md": `---
name: site-build
description: Turn a selected website concept and approved content into responsive production pages and usable interactions.
disable-model-invocation: true
argument-hint: "[chosen concept and feedback]"
---

# Build the approved direction

Use $ARGUMENTS, docs/brief.md, the selected preview and the owner's feedback. If a choice is genuinely missing and no permission to choose was given, ask for the choice. Preserve what made the selected design work.

1. Write docs/direction.md. Record the selected concept, what to preserve, how the type scale, spacing, palette, images and breakpoints work, and the single organizing idea that connects the pages. Document font and asset sources. Describe what the visitor should do first on each route.
2. Build only the required routes. Use the approved content and a real navigation structure. Order sections around visitor questions. Avoid stretching a short story with generic benefits, repeated calls to action or decorative cards. Replace vague claims with specifics or omit them. Keep draft notes out of visitor-facing copy.
3. Use semantic HTML, native controls and server components by default. Share design tokens, navigation, footer and recurring patterns. Choose a distinct page layout when the visitor task changes. Keep sizes fluid and readable on narrow screens. Use responsive images with dimensions, meaningful alt text, local or licensed fonts and minimal client JavaScript.
4. Connect each action to its real destination. Label forms and make validation, progress, success, empty and failure states understandable. Preserve user input on errors. Do not claim a submission succeeded without a confirmed response. Keep missing integrations clearly identified for the owner. Never use real contact or payment data during tests.
5. Replace the temporary brief editor, its styles and its page-specific noindex metadata. Remove only the temporary concept routes created for this project after preserving the chosen design. Check title, description, language, icons, social previews and crawl settings for each public route. Generate canonical URLs or a sitemap only with confirmed public URLs. Avoid accidentally publishing test routes.
6. Use site-review instructions for the final checks. Share screenshots and give a short list of remaining launch blockers. Keep the site on the task branch for owner review.
`,
    ".claude/skills/site-directions/SKILL.md": `---
name: site-directions
description: Create two genuinely different responsive homepage concepts from a brand brief. Use when starting a site or comparing art directions before the full build.
disable-model-invocation: true
argument-hint: "[brief or preferences]"
---

# Choose an art direction

Use the supplied brief and $ARGUMENTS. Start with docs/brief.md. If the offer, audience or primary action is missing, ask for just those missing facts together. Ask for references and assets as optional inputs. Never infer a business from the repository name.

1. Record confirmed details and open assumptions separately in docs/brief.md. Choose a visitor's question to answer in the first screen, and one piece of proof or useful content that can answer the next question. Use the same factual content and action for both concepts.
2. Inspect supplied references if available. Note individual techniques like cropping, alignment or type contrast. Use the underlying idea and create an original composition. If no image is cleared for use, make the concept work with typography, original graphics or a useful real artifact. Never invent product screens, numbers or reviews as evidence.
3. Use frontend-design if available. Think of two different ways the visitor could experience this site. For each, name the central idea in one line, its tradeoff, and a visual detail grounded in the offer. The concepts must differ in at least three areas among content order, grid, type hierarchy, imagery and interaction. A colour or font swap is insufficient.
4. Build two small working previews at /concept-a and /concept-b on the task branch, each with navigation, the first screen, a meaningful next section and a working primary interaction. Keep both isolated from the production homepage. Mark each preview noindex. Use local demos for actions awaiting integration. No live submissions.
5. Serve the previews. Use npm run preview:check -- http://127.0.0.1:3000/concept-a concept-a and then the equivalent for concept-b, adjusting the port. Open the phone and desktop captures for each yourself. Check headline wraps, crop, legibility, alignment, what a visitor sees before scrolling, and where the main action leads. Improve the weaker points and recapture. If screenshots are unavailable, say what prevented them and provide a reproducible local command.
6. Show both concepts with phone and desktop screenshots when supported. Compare clarity, credibility, originality and ease of action, recommend one and explain the main compromise. Ask the owner which concept to use. Stop before building the remaining pages. Do not deploy.
`,
    ".claude/skills/site-review/SKILL.md": `---
name: site-review
description: Review real website screenshots and interaction flows for generic design, content, responsive layout, accessibility and performance problems. Use after implementation or before release.
disable-model-invocation: true
argument-hint: "[routes, report only or fix and retest]"
---

# Review the actual site

Read $ARGUMENTS and docs/brief.md. Review only unless asked to make fixes. Use the chosen direction in docs/direction.md when present. Separate defects from taste preferences.

1. Check the current branch, npm run check:skills, npm run lint, npm run typecheck and npm run build. Start the local site. For each distinct page type run npm run preview:check -- http://127.0.0.1:3000/path before-page with its own route and label. Use the correct port. Open the screenshots and read the JSON report. Screenshots alone cannot establish usability or accessibility.
2. Look first at 390 and 1440 pixels, then at 320, 768 and 1024. Are the offer, intended visitor and next action obvious? What could survive a competitor's logo swap? Look for unearned trust claims, overwritten marketing copy, repetitive sections, identical rounded containers, out-of-place ornament, awkward line breaks, overly dark imagery and empty space that buries key information. Keep visual choices that do real work.
3. Use web-design-guidelines if present. Check keyboard-only navigation, visible focus, tab order, skip links on repeated navigation, Escape and focus return, touch targets, accessible names, colour contrast, 200% zoom, reduced motion and long strings. Test the main flow, navigation, error recovery, broken links, status codes, form feedback and back navigation. Use local mocks for external writes. No real requests to leads, services or payment providers.
4. Inspect rendering cost, image sizes, layout shift, font loading, errors and unnecessary client code. Check metadata, preview-only pages, indexing and placeholders. Measure before reporting performance numbers. Distinguish local tests from real visitor data.
5. Report findings by impact. For each, give the route and width, specific evidence, consequence and proposed correction. Prioritize a broken user action above decoration. If asked for fixes, address the most important issues, then rerun affected checks with an after-page label. Open the new images. Share before/after evidence, any untested areas and remaining launch blockers. Never merge or deploy during review.
`,
    "tools/capture.mjs": `// Launch a clean browser context for each width. Do not submit forms.
import { chromium } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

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
    const image = path.join(output, \`\${width}.png\`);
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
      \`\${width}px\`,
      failed ? "CHECK" : "OK",
      \`\${metrics.overflow}px overflow\`,
      \`\${violations.length} automated findings\`,
      image,
    );
    if (failed) process.exitCode = 1;
    await context.close();
  }
} finally {
  await browser.close();
  const report = path.join(output, "report.json");
  await writeFile(report, \`\${JSON.stringify({ route: target.pathname, results }, null, 2)}\\n\`);
  console.log(\`Inspect screenshots and \${report}. Automated results require human review.\`);
}
`,
    "tools/check-skills.mjs": `// Verify project files separately from Git history and runtime discovery.
import fs from "node:fs";
import { spawnSync } from "node:child_process";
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
  const file = \`.claude/skills/\${name}/SKILL.md\`;
  let ok = false;
  let reason = "";
  try {
    const resolved = fs.realpathSync(file);
    const relative = path.relative(fs.realpathSync("."), resolved);
    if (relative.startsWith("..") || path.isAbsolute(relative)) throw Error("outside project");
    const text = fs.readFileSync(file, "utf8").replaceAll("\\r\\n", "\\n");
    const front = text.match(/^---\\n([\\s\\S]*?)\\n---\\s*\\n([\\s\\S]*)$/);
    const declared = front?.[1].match(/^name:[ \\t]*['"]?([a-z0-9-]+)['"]?[ \\t]*$/m)?.[1];
    if (!front || declared !== name || !/^description:[ \\t]*\\S/m.test(front[1]) || !front[2].trim())
      throw Error("check name, description and instructions");
    ok = true;
  } catch (e) {
    reason = e.code === "ENOENT" ? "missing" : e.message;
  }
  const saved =
    ok &&
    git("cat-file", "-e", \`HEAD:\${file}\`).status === 0 &&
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
`,
    "tools/install-skills.mjs": `// Run separately from the offline starter. Limit writes to project skills.
// Review upstream content and the resulting diff before committing.
import { existsSync, lstatSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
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
    throw Error(\`Inspect existing link first \${item}\`);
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
  console.log(\`npx \${args.join(" ")}\`);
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
`,
    "app/brief.module.css": `.sheet {
  --paper: #f5f3ec;
  --ink: #1e2925;
  --accent: #a3371e;
  --muted: #5a605b;
  min-height: 100svh;
  box-sizing: border-box;
  padding: clamp(24px, 4vw, 62px) clamp(20px, 7vw, 120px) 64px;
  color: var(--ink);
  background: var(--paper);
  font-family: Arial, Helvetica, sans-serif;
  font-size: 17px;
}
.top,
.grid {
  max-width: 1420px;
  margin: 0 auto;
}
.top {
  border-bottom: 1px solid;
  padding-bottom: 17px;
  display: flex;
  justify-content: space-between;
  gap: 6px;
  font:
    600 clamp(11px, 1vw, 13px) / 1.4 ui-monospace,
    monospace;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.top i {
  display: inline-block;
  width: 0.8em;
  height: 0.8em;
  background: var(--accent);
  margin-right: 0.7em;
  transform: rotate(-12deg);
}
.grid {
  display: grid;
  grid-template-columns: 1fr 1.04fr;
  gap: 8vw;
  padding-top: clamp(58px, 8vw, 140px);
}
.intro h1 {
  font:
    400 clamp(68px, 7.2vw, 124px) / 0.91 Georgia,
    "Times New Roman",
    serif;
  letter-spacing: -0.059em;
  margin: 0 0 36px -0.04em;
}
.intro em {
  color: var(--accent);
}
.intro p {
  max-width: 32ch;
  line-height: 1.5;
  font-size: clamp(18px, 1.6vw, 23px);
  letter-spacing: -0.018em;
  text-wrap: pretty;
}
.intro .caption {
  font-size: 14px;
  color: var(--muted);
  max-width: 38ch;
  margin-top: 46px;
  letter-spacing: 0;
}
.sheet label {
  font-weight: 600;
  line-height: 1.4;
}
.field {
  display: grid;
  grid-template-columns: 2.8rem 1fr;
  align-items: baseline;
  margin: 0 0 25px;
  gap: 6px 0;
}
.field small {
  font-size: 13px;
  font-weight: 400;
  color: var(--muted);
  padding-left: 12px;
}
.num {
  font:
    14px / 1.3 ui-monospace,
    monospace;
  color: var(--accent);
}
.field input,
.sheet textarea {
  border: none;
  border-radius: 0;
  border-bottom: 1px solid #878a80;
  color: inherit;
  background: transparent;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  grid-column: 2;
  padding: 8px 0 13px;
  font:
    400 17px / 1.4 Arial,
    Helvetica,
    sans-serif;
}
.field input::placeholder {
  color: #666961;
  opacity: 1;
}
.sheet textarea {
  margin: 16px 0;
  min-height: 325px;
  resize: vertical;
  border: 1px solid #878a80;
  padding: 16px;
}
.sheet button {
  margin-left: 2.8rem;
  padding: 16px 22px;
  cursor: pointer;
  border: none;
  background: var(--ink);
  color: var(--paper);
  font:
    600 16px / 1.2 Arial,
    Helvetica,
    sans-serif;
}
.sheet button svg {
  margin-left: 2rem;
  vertical-align: -3px;
}
.actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.actions button {
  margin-left: 0;
}
.sheet button:hover {
  background: var(--accent);
}
.actions .edit {
  background: transparent;
  color: var(--ink);
  text-decoration: underline;
}
.actions .edit:hover {
  color: var(--accent);
  background: transparent;
}
.sheet :focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 4px;
}
@media (max-width: 840px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 34px;
    padding-top: 45px;
  }
  .intro h1 {
    font-size: clamp(53px, 13.7vw, 86px);
    margin-bottom: 20px;
  }
  .intro h1 br {
    display: none;
  }
  .intro p {
    max-width: 45ch;
    margin: 12px 0;
  }
  .intro .caption {
    margin-top: 16px;
    max-width: 47ch;
  }
  .field {
    grid-template-columns: 2rem 1fr;
    margin-bottom: 22px;
    font-size: 16px;
  }
  .field input {
    font-size: 16px;
  }
  .sheet form button {
    margin-left: 2rem;
  }
}
@media (max-width: 430px) {
  .intro h1 br {
    display: block;
  }
  .intro h1 {
    font-size: clamp(58px, 16vw, 72px);
  }
  .field small {
    font-size: 12px;
  }
}
`,
    "app/brief.tsx": `"use client";

import { useState, type FormEvent } from "react";
import styles from "./brief.module.css";

const fields = [
  ["Name and offer", "Your brand and what it offers"],
  ["Primary visitor", "Who is the site for?"],
  ["Most important action", "What should they do first?"],
  ["Proof you can show", "A photo, project or result"],
  ["Visual references", "A link or a detail you like"],
];

export default function Brief() {
  const [output, setOutput] = useState("");
  const [copyLabel, setCopyLabel] = useState("Copy prompt");

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const notes = fields
      .map(([label]) => {
        const text = String(values.get(label) || "").trim();
        return text ? \`- \${label} — \${text}\` : "";
      })
      .filter(Boolean);
    setOutput(
      [
        "/site-directions",
        "",
        ...notes,
        "",
        "Use only confirmed facts. Show me two different homepage previews on phone and desktop. Recommend one, then wait for my choice.",
      ].join("\\n"),
    );
    setCopyLabel("Copy prompt");
    requestAnimationFrame(() => document.querySelector<HTMLTextAreaElement>("#prompt")?.focus());
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(output);
      setCopyLabel("Copied");
    } catch {
      document.querySelector<HTMLTextAreaElement>("#prompt")?.select();
      setCopyLabel("Select and copy the text above");
    }
  }

  return (
    <main className={styles.sheet}>
      <header className={styles.top}>
        <span>
          <i aria-hidden="true" />
          Project notebook
        </span>
        <span>Website / 01</span>
      </header>
      <div className={styles.grid}>
        <section className={styles.intro}>
          <h1>
            The website <br />
            <em>brief.</em>
          </h1>
          <p>
            Give Claude a clear audience, an offer and one reason to act. Then compare two homepage
            designs.
          </p>
          <p className={styles.caption}>
            This draft stays in your browser tab. Copy it before you close the page.
          </p>
        </section>
        <section aria-label="Brief editor">
          <form hidden={!!output} onSubmit={prepare} method="post" autoComplete="off">
            {fields.map(([label, hint], i) => (
              <label className={styles.field} key={label}>
                <span className={styles.num}>0{i + 1}</span>
                <span>
                  {label}
                  {i > 2 && <small>Optional</small>}
                </span>
                <input
                  aria-label={label}
                  name={label}
                  placeholder={hint}
                  required={i < 3}
                  pattern={i < 3 ? ".*\\\\S.*" : undefined}
                />
              </label>
            ))}
            <button type="submit">
              Prepare prompt{" "}
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 15L15 3M4 3H15V14" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </form>
          {output && (
            <div>
              <label htmlFor="prompt">Paste this into Claude Code</label>
              <textarea
                id="prompt"
                value={output}
                readOnly
                onFocus={(e) => e.currentTarget.select()}
              />
              <div className={styles.actions}>
                <button type="button" onClick={copy} aria-live="polite">
                  {copyLabel}
                </button>
                <button
                  type="button"
                  className={styles.edit}
                  onClick={() => {
                    setOutput("");
                    requestAnimationFrame(() =>
                      document.querySelector<HTMLInputElement>("form input")?.focus(),
                    );
                  }}
                >
                  Edit brief
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
`,
    "app/layout.tsx": `import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
`,
    "app/page.tsx": `import type { Metadata } from "next";
import Brief from "./brief";

export const metadata: Metadata = {
  title: "Website brief | Project notebook",
  description: "Prepare the brief for your first two homepage concepts.",
  robots: { index: false, follow: false },
};

export default function Home() {
  return <Brief />;
}
`,
  }
}
