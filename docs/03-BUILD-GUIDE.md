# 03. Build Guide: Constructing One Page

Follow this order exactly. Each step has an output; do not start the next step without the previous step's output existing.

## 0. Inputs

You are building one page. You must know its roster entry: page id (e.g. `hardware-007`), fictional product brief, design language, mandated techniques if any. Find it in the relevant `docs/page-types/*.md` roster. Read, in full: `00-MANIFESTO.md`, `01-ARCHITECTURE.md`, `02-MOTION.md`, your one design language doc, your one page-type doc, this file.

## 1. Concept (output: a written block, kept as a comment in `index.astro`)

Write these five lines before any code:

```
PAGE: hardware-007 / <slug>
PRODUCT: <one sentence: what the fictional product is and for whom>
MEMORABLE: <one sentence: the thing a visitor remembers>
HERO ARCHETYPE: <one of section 2, checked against catalogue.json>
MOTION: entrance=<techniques> scroll=<techniques> micro=<techniques> signature=<technique>
```

## 2. Hero archetypes

The distinctiveness law (MANIFESTO 3) keys on these. Pick per your brief; never pick one already used with your headline face + palette combination in `catalogue/catalogue.json`.

| Key | Archetype | Description |
|---|---|---|
| A | Asymmetric split | Text block and media in unequal columns (60/40, 70/30). Never 50/50. |
| B | Type monument | No hero media. The headline IS the hero, set at 10vw+, composed like a poster. |
| C | Full-bleed immersion | Edge-to-edge media or atmosphere layer, type overlaid or carved out. |
| D | Editorial masthead | Nameplate row, rules, deck copy in columns, dateline details. Reads as print. |
| E | Stacked collage | Overlapping layers: type over media over swatch blocks, deliberate misalignment. |
| F | Console frame | The hero is a framed window/terminal/spec-panel containing live-feeling content. |
| G | Pedestal | Product centered like an object on display, copy orbiting it asymmetrically. |
| H | Diagonal axis | The composition runs on a tilted or stepped axis; sections shear along it. |
| I | Ledger sheet | Hero as structured data: spec table, index, manifest. Type-dense, ruled. |
| J | Split horizon | Horizontal band division (sky/ground). Type in one band, media breaking across. |
| K | Corridor | Strong one-point depth: nested frames or converging lines pulling into the CTA. |
| L | Marginalia | Small hero text block placed radically off-center, annotations in the margins. |

Two pages may share an archetype only if BOTH their display face and palette differ (that is the law's "combination" test).

## 3. Build order

1. **`_content.json` first.** Invent the fictional product. Write ALL copy now, as a copywriter, following the page-type doc's section anatomy and MANIFESTO 1.4. Copy written after layout always degrades into filler.
2. **`_tokens.css`.** Transcribe exact values from the design language doc. If the language offers palette variants, choose one and record it.
3. **`index.astro` markup.** Semantic skeleton, all content rendered from the JSON import at build time. Add the concept comment block (step 1). Wire `Base.astro` props: title, description, canonical, ogImage, jsonLd per ARCHITECTURE section 3. Wrap headline lines in spans if T02 is planned. Add `data-reveal` and `--reveal-index` attributes where the motion plan needs them.
4. **`_style.css`.** Layout and components, tokens only. MOBILE-FIRST: write the base styles for a 390px viewport and enhance upward with `min-width` queries (or use `max-width` queries only for trimming desktop-only ornament). Verify at 360px before styling anything wider. Any element that is wider than the viewport by design (marquees, rotated bands, bleeding glyphs) must sit inside an `overflow-x: clip` ancestor or rely on the body-level clip in `reset.css`; interactive elements and text may NEVER be clipped. Mono artifacts, tables, and code blocks get their own `overflow-x: auto` rail plus `min-width: 0` on their grid/flex parents. Include the language's texture/background recipe, the grid violation (MANIFESTO 2.6), focus styles, and `prefers-reduced-motion` overrides.
5. **`_page.js`.** The motion plan comment first, then implementation per 02-MOTION section 5. Entrance, observer, micro-interactions, signature move.
6. **Media.** Any illustration/diagram is authored as inline SVG or an asset in `public/media/<type>/<slug>/`. No stock photos, no placeholder-grey boxes, no unsplash hotlinks. If the design needs photography, use a duotone/treatment so the page owns it aesthetically, and source only local assets.
7. **Verify.** Run the full `04-QA-CHECKLIST.md`. Fix everything. Then `npm run build` must succeed with zero warnings.
8. **Register.** Add/update the page's entry in `catalogue/catalogue.json` (status, distinctiveness block, memorable_thing). Update `PROGRESS.md` counts.

## 4. Common failure modes (all observed, all fatal at review)

- Copy that drifts generic under time pressure. Reread MANIFESTO 1.4 before writing headlines.
- One design language diluted with another ("a bit of terminal green in the editorial page"). One page, one language, executed hard.
- Motion layer 3 skipped (buttons with default hover). Micro-interactions are where reviewers check craft first.
- The mobile layout as an afterthought. The QA checklist has mobile-specific gates.
- Forgetting the reduced-motion path. It is the first thing checked at review.
- Uniform `data-reveal` fades on every section (this is the exact slop the technique library exists to prevent). Reveals must differ by element role (T10).
