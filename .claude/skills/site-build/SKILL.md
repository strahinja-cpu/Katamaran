---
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
