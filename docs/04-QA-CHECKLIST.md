# 04. QA Checklist: The Acceptance Gate

A page is `built` only when every box below is checked honestly. A page is `reviewed` when a second pass (different session or different model) re-verifies the starred (*) items. Record status in `catalogue/catalogue.json`.

## A. Slop scan (all must be NO)

- [ ] * Does the page use any banned font, color treatment, layout pattern, copy pattern, or motion pattern from MANIFESTO section 1? Check each of the five lists explicitly.
- [ ] * Could this hero be mistaken for a template? (Test: describe the hero in one sentence. If the sentence matches "centered headline, subhead, two buttons, image below", it fails.)
- [ ] Is any section a three-identical-cards row?
- [ ] Is every reveal on the page the same fade-up? (T10 requires role-varied reveals.)
- [ ] Any em dash or en dash anywhere in copy?

## B. Distinctiveness (all must be YES)

- [ ] * The concept comment block exists in `index.astro` with all five lines filled.
- [ ] * The (hero archetype, display face, palette) combination does not collide with any entry in `catalogue/catalogue.json`.
- [ ] The memorable thing is real: a stranger shown the page for 5 seconds could describe it.
- [ ] The page uses exactly one design language and matches its token values exactly.
- [ ] The grid violation (MANIFESTO 2.6) exists and is deliberate.
- [ ] Typographic scale: h1 is at least 4x body size.

## C. Page-type anatomy (all must be YES)

- [ ] Every required section from the page-type doc is present, in a defensible order.
- [ ] One primary CTA goal, repeated at the mandated positions (per page-type doc).
- [ ] Social proof follows the page-type doc's placement rules and uses specific, plausible, non-round numbers.
- [ ] The fictional product is consistent across every section (name, claims, numbers agree).

## D. Motion (all must be YES)

- [ ] * All four budget layers implemented (entrance, scroll story, micro on EVERY interactive element, signature move) and declared in the `_page.js` header comment.
- [ ] * `prefers-reduced-motion` path: entrances instant, scrub/pin static at final state, loops stopped, counters final. Verified by toggling the OS/emulator setting.
- [ ] No-JS path: all content visible and readable with scripting disabled (the `js` class gate works).
- [ ] Only `transform` / `opacity` / `clip-path` / `filter` are animated.
- [ ] At most two rich scroll-linked sections; native scroll never hijacked.
- [ ] Easing: `--ease-signature` used consistently; no CSS default `ease`; no overshoot unless the language specs it.

## E. Craft floor (all must be YES)

- [ ] * Semantic landmarks, one `<h1>`, ordered headings, meaningful alt text everywhere.
- [ ] * AA contrast verified for body and large text against the real rendered backgrounds (including over textures/gradients).
- [ ] Keyboard pass: tab through the whole page; every interactive element reachable, focus visible and designed.
- [ ] * 360px, 390px, 768px, 1280px, 1920px checked. Mobile has at least one deliberate mobile-specific decision.
- [ ] * Zero body-level horizontal overflow at 360px and 390px: `document.documentElement.scrollWidth - document.documentElement.clientWidth` must be 0. Common causes to check: nav link rows that do not wrap, fixed-column grids that never stack, nowrap mono/code content inside grid items missing `min-width: 0`, screen-reader-only utilities losing their specificity fight, `100vw` widths (use `100%`), decorative bleeds outside a clipping ancestor. Designed rails (`overflow-x: auto` containers) are the only sanctioned horizontal scroll.
- [ ] Fonts self-hosted, `font-display: swap`, no CLS on load; media has explicit dimensions.
- [ ] `_style.css` contains zero raw colors/fonts/easings (tokens only). `_content.json` contains all copy.

## F. SEO floor (all must be YES)

- [ ] Title under 60 chars, description under 155 chars, both written as ad copy.
- [ ] Canonical, OG image path, and correct JSON-LD type for the page type (ARCHITECTURE section 3).
- [ ] `npm run build` passes with zero warnings; page appears in the sitemap.
- [ ] Lighthouse (or equivalent reasoning pass if no runner available): no CLS sources, LCP element is prerendered HTML, total JS under 30KB for the page (GSAP pages exempt but noted in catalogue).

## G. Registration

- [ ] `catalogue/catalogue.json` entry complete: status, memorable_thing, distinctiveness block.
- [ ] `PROGRESS.md` updated.
