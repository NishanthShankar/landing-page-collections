# PROGRESS

Living state of the repo. Read this first when resuming work. Update it before ending any session.

## Current phase

**Phase 3: Page production.** Docs and catalogue complete. Next action: build pages from the rosters per docs/03-BUILD-GUIDE.md.

## Phase plan

- [x] Phase 0: Research (landing page taxonomy, 2026 motion practice, conversion anatomy)
- [x] Phase 1: Documentation
  - [x] docs/00-MANIFESTO.md
  - [x] docs/01-ARCHITECTURE.md (Astro-native)
  - [x] docs/02-MOTION.md (technique library T01-T34)
  - [x] docs/03-BUILD-GUIDE.md (hero archetypes A-L)
  - [x] docs/04-QA-CHECKLIST.md
  - [x] design-languages/_TEMPLATE.md
  - [x] design-languages/01-swiss-ledger.md (exemplar)
  - [x] design-languages/02-editorial-broadsheet.md
  - [x] design-languages/03-terminal-phosphor.md
  - [x] design-languages/04-terra-workshop.md
  - [x] design-languages/05-noir-atelier.md
  - [x] design-languages/06-toybox-pop.md
  - [x] design-languages/07-industrial-spec.md
  - [x] design-languages/08-deco-marquee.md
  - [x] design-languages/09-porcelain-air.md
  - [x] design-languages/10-riso-print.md
  - [x] design-languages/11-kinetic-editorial.md
  - [x] design-languages/12-depth-field.md
  - [x] design-languages/13-brutalist-poster.md
  - [x] design-languages/14-chrome-liquid.md
  - [x] design-languages/15-archive-index.md
  - [x] design-languages/16-bento-console.md
  - [x] design-languages/17-scrolly-atlas.md
  - [x] design-languages/18-type-specimen.md
  - [x] design-languages/19-grain-cinema.md
  - [x] design-languages/20-acid-utility.md
  - [x] design-languages/21-soft-inflate.md
  - [x] design-languages/22-terminus-board.md
  - [x] design-languages/23-midcentury-annual.md
  - [x] design-languages/24-sketch-margin.md
  - [x] design-languages/25-pixel-arcade.md
  - [x] page-types/_TEMPLATE.md
  - [x] page-types/saas.md (exemplar, roster of 25)
  - [x] page-types/hardware.md
  - [x] page-types/service.md
  - [x] page-types/mobile-app.md
  - [x] page-types/ecommerce.md
  - [x] page-types/education.md
  - [x] page-types/event.md
  - [x] page-types/prelaunch.md
  - [x] page-types/portfolio.md
  - [x] page-types/nonprofit.md
- [x] Phase 2: Catalogue
  - [x] Astro project scaffold (astro.config.mjs, package.json, Base.astro, reset.css)
  - [x] catalogue/catalogue.json seeded from all rosters (script: scripts/sync-catalogue.mjs), 250 entries validated
  - [x] src/pages/index.astro catalogue page (Swiss Ledger, filters verified in browser)
  - [x] Specimen strip: 25 live-rendered language cards (real tokens + fonts), click-to-copy language id, filter-from-card. Verified in browser.
- [ ] Phase 3: Page production (250 pages, status tracked in catalogue.json)
  - [x] Reference set: 25 pages built, one per design language (2026-07-06). Every language now has a living exemplar.
  - [ ] saas 3/25, hardware 3/25, service 2/25, mobile-app 3/25, ecommerce 2/25,
        education 2/25, event 3/25, prelaunch 3/25, portfolio 1/25, nonprofit 3/25

## The 25 design languages (fixed identities, do not drift)

| id | name | register | one-line identity |
|---|---|---|---|
| 01 | swiss-ledger | light | Exposed hairline grid, Archivo + Fragment Mono, paper + ink + signal red |
| 02 | editorial-broadsheet | light | Print newspaper: Fraunces display, columns, rules, drop caps, cream + oxblood |
| 03 | terminal-phosphor | dark | CRT console: IBM Plex Mono, phosphor green (amber variant), scanlines, typed reveals |
| 04 | terra-workshop | light | Field naturalist's workbook: earthy palette, paper grain, hand-drawn SVG strokes |
| 05 | noir-atelier | dark | Luxury atelier: near-black, champagne gold, Marcellus caps, slow cinematic motion |
| 06 | toybox-pop | light | Chunky toy shapes, springy physics, sticker shadows, saturated primaries on cream |
| 07 | industrial-spec | mixed | Engineering datasheet: condensed caps, safety orange, dimension lines, stencil accents |
| 08 | deco-marquee | dark | Art deco theatre: Limelight display, emerald + brass, symmetric frames, fan motifs |
| 09 | porcelain-air | light | Weightless precision: pale porcelain, thin grotesk, soft layered depth, glacial accents |
| 10 | riso-print | light | Risograph collage: Anton headlines, 2-ink overprint, misregistration, grain, cutouts |
| 11 | kinetic-editorial | light | Motion-first type: Anybody variable axes scrub with scroll, ultramarine on bone, marquee headlines |
| 12 | depth-field | dark | Immersive layered depth: Clash Display, abyss teal, glow cyan planes, parallax dolly camera |
| 13 | brutalist-poster | light | Web brutalism: Bebas Neue monuments, raw link-blue and highlighter yellow, text as texture |
| 14 | chrome-liquid | light | Y2K liquid metal: Unbounded, silver gradients, chrome sweeps, one crimson signal |
| 15 | archive-index | light | Gallery database: Bodoni Moda + Martian Mono, Klein blue, cursor-follow previews, everything an index |
| 16 | bento-console | dark | Modular product console: Familjen Grotesk + Fira Code, graphite panels, amber data, assembling grid |
| 17 | scrolly-atlas | light | Scrollytelling long-read: Source Serif 4, cartographic red and blue, pinned evolving diagrams |
| 18 | type-specimen | light | Foundry aesthetic: Instrument Serif glyph monuments, waterfall text, forest green ink accents |
| 19 | grain-cinema | dark | Film titles: Cinzel, letterbox bars, timecode mono, silver on black, slow dissolves |
| 20 | acid-utility | dark | Rave utilitarian: Archivo Black + DM Mono, acid chartreuse on soot, barcodes, glitch steps |
| 21 | soft-inflate | light | Inflatable 3D softness: Baloo 2, puffy gradient surfaces, bubblegum and butter accents |
| 22 | terminus-board | dark | Departure hall: Overpass + B612 Mono, split-flap flips, amber on board black, wayfinding arrows |
| 23 | midcentury-annual | light | Mid-century annual report: League Spartan, mustard-teal-brick print trio, geometric plates |
| 24 | sketch-margin | light | Designer's notebook: Shantell Sans annotations, marker highlights, wobbly rules, pen-blue links |
| 25 | pixel-arcade | dark | 8-bit cabinet: Silkscreen display type, sprite palette, stepped motion only, insert-coin energy |

## Session log

- **2026-07-06 (session 3, mobile pass).** Device-width audit of all 27 routes at 390px via same-origin iframes. 11 routes had body-level horizontal overflow; all fixed at the source: nav rows now wrap on phones (tidesong-tins, upstream-summit, packet-ghost), wide data grids stack or get designed rails (onyx-cell titleblock, catalogue ledger), nowrap mono content got min-width: 0 parents and overflow rails (oncall-relay, night-bell), broken sr-only utilities strengthened (granary-commons, patch-notes), long inline code wraps (field guide), and reset.css gained a body-level overflow-x: clip so designed bleeds never cause sideways scroll. Re-audit: all 27 routes at zero overflow. Doctrine hardened: MANIFESTO craft floor and 03-BUILD-GUIDE step 4 now mandate mobile-first authoring (base styles at 390px, enhance upward), and 04-QA has an exact zero-overflow test with the common causes listed.
- **2026-07-06 (session 3).** Built the 25-page reference set: one page per design language, spread across all 10 types, via 13 parallel forked builders. All pages: full page-type anatomy, four motion layers with the language's signature move, reduced-motion and no-JS paths, JSON-LD, tokens-only styles. Build green (27 routes). Catalogue entries flipped to built with distinctiveness blocks (all 25 triples unique). Spec amendment: 21-soft-inflate gained --color-accent-deep (#E84D93) because white on #FF7AB6 fails AA large-text. Known non-bug: entrances gated on requestAnimationFrame do not play in occluded tabs (Chrome throttling); they play on focus, which is correct. Noted for later: Clash Display weight 500 not yet self-hosted (starwheel uses 600 throughout).
- **2026-07-04 (session 2).** Expanded from 10 to 25 design languages (user request: more languages, modern scroll-based aesthetics). New: 11-kinetic-editorial through 25-pixel-arcade, all specced at exemplar depth with scroll-first motion signatures. Motion doc gained T17-T19 (variable axis scrub, sticky stack, cursor-follow preview) and T35-T40 (depth dolly, split-flap, chrome sweep, letterbox, glitch step, pixel step). All 10 rosters redistributed: each type now uses each of the 25 languages exactly once; hero archetypes diversified so no (language, archetype) pair exceeds 3 uses across the repo (palette variants cover recurrences). Specimen strip now renders all 25 languages live with in-card motion; field guide covers all 25. sync-catalogue.mjs now always refreshes hero letters from rosters. All validations green, build green.
- **2026-07-04 (session 1, addendum).** Built the specimen strip on the catalogue: one card per design language rendered with its actual fonts (fontsource packages + self-hosted Erode in public/fonts) and token values. Each card carries the referable language id (e.g. 10-riso-print) with click-to-copy, and a FILTER action that jumps the ledger to that language. To brief an implementing agent, reference the page id from the ledger (e.g. saas-014) plus the language id from the specimen card.
- **2026-07-04 (session 1, end).** All 20 spec docs complete (verified: zero dashes, 250 unique roster entries, zero distinctiveness collisions). Astro scaffolded, build green, catalogue page built and browser-verified (entrance, filters, 250 rows). Phase 3 is next: build pages.
- **2026-07-04 (session 1).** Researched taxonomy and motion practice. Chose Astro (user decision: SEO priority). Wrote core doctrine (00-04), both templates, swiss-ledger exemplar, saas exemplar with 25-brief roster. Spawned parallel writers for remaining 9 languages and 9 type docs. Next: verify their output, scaffold Astro, build catalogue.

## How to resume

1. Read this file, then `README.md`.
2. If Phase 1 boxes are unchecked: write those docs following `_TEMPLATE.md` files and matching the exemplars' specificity (01-swiss-ledger.md, saas.md). Language identities are fixed in the table above.
3. If Phase 2 is open: scaffold Astro per `docs/01-ARCHITECTURE.md` section 2, then build the catalogue page.
4. If Phase 3: pick briefs from rosters, build per `docs/03-BUILD-GUIDE.md`.
