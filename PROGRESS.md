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
  - [x] Specimen strip: 10 live-rendered language cards (real tokens + fonts), click-to-copy language id, filter-from-card. Verified in browser.
- [ ] Phase 3: Page production (250 pages, status tracked in catalogue.json)
  - [ ] saas 0/25, hardware 0/25, service 0/25, mobile-app 0/25, ecommerce 0/25,
        education 0/25, event 0/25, prelaunch 0/25, portfolio 0/25, nonprofit 0/25

## The 10 design languages (fixed identities, do not drift)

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

## Session log

- **2026-07-04 (session 1, addendum).** Built the specimen strip on the catalogue: one card per design language rendered with its actual fonts (fontsource packages + self-hosted Erode in public/fonts) and token values. Each card carries the referable language id (e.g. 10-riso-print) with click-to-copy, and a FILTER action that jumps the ledger to that language. To brief an implementing agent, reference the page id from the ledger (e.g. saas-014) plus the language id from the specimen card.
- **2026-07-04 (session 1, end).** All 20 spec docs complete (verified: zero dashes, 250 unique roster entries, zero distinctiveness collisions). Astro scaffolded, build green, catalogue page built and browser-verified (entrance, filters, 250 rows). Phase 3 is next: build pages.
- **2026-07-04 (session 1).** Researched taxonomy and motion practice. Chose Astro (user decision: SEO priority). Wrote core doctrine (00-04), both templates, swiss-ledger exemplar, saas exemplar with 25-brief roster. Spawned parallel writers for remaining 9 languages and 9 type docs. Next: verify their output, scaffold Astro, build catalogue.

## How to resume

1. Read this file, then `README.md`.
2. If Phase 1 boxes are unchecked: write those docs following `_TEMPLATE.md` files and matching the exemplars' specificity (01-swiss-ledger.md, saas.md). Language identities are fixed in the table above.
3. If Phase 2 is open: scaffold Astro per `docs/01-ARCHITECTURE.md` section 2, then build the catalogue page.
4. If Phase 3: pick briefs from rosters, build per `docs/03-BUILD-GUIDE.md`.
