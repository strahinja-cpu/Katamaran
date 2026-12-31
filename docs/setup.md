# Start a website with Claude Code

This is a starting point for a new website. The first page is a temporary brief editor. You can instead give Claude the brief directly in chat. Replace the editor before launch.

## First run

Use Node 24 LTS and npm. Start in the project root on your setup branch. The starter uses Next.js App Router, TypeScript, CSS Modules, Biome, Playwright and axe. It does not connect hosting, run global installers or change account settings.

1. Run `npm install` on first use. Commit the resulting package-lock.json. On subsequent clean checkouts use `npm ci`.
2. Check the built-in project skills with `npm run check:skills -- --local`.
3. Inspect the external commands with `npm run setup:skills -- --plan`. Use `npm run setup:skills` to install the three named skills. This step needs access to npm and the two public GitHub repositories. Review all incoming files before committing them.
4. Run `npm run check:skills`. All six files should be valid. The script checks local files even if the external install is incomplete. The `--local` option checks only the three original commands.
5. Run `npm run lint`, `npm run typecheck` and `npm run build`. Run `npx playwright install chromium` if needed. Start the preview with `npm start -- --hostname 127.0.0.1 --port 3000`. With the preview running, use `npm run preview:check -- http://127.0.0.1:3000/ home`.
6. Inspect .site-review/home/ for five screenshots and report.json. The automated report cannot judge visual quality or all accessibility issues. Keep screenshots private. If browser downloads are blocked, point CHROMIUM_PATH to a working Chromium binary or use the browser available in the environment.
7. After review, commit project files, .claude/skills and any generated project lockfiles on the task branch. Exclude .env files, caches, node_modules, credentials and screenshots. Run `npm run check:skills -- --committed` and check the branch name. Open the next session from a branch containing that commit. A fresh branch from main will only include it after the setup changes have been merged into main.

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
