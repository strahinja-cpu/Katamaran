# How we build this website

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
