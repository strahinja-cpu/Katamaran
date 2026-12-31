---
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
