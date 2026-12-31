---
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
