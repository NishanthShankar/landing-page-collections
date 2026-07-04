# Landing Pages

A build system for 250 distinctive landing pages: 10 page types x 25 pages, each executing one of 25 fully-specified design languages (each type uses every language exactly once). The repo is an Astro project (static output, SEO-first). The docs are written so that any capable model or human can implement pages to a uniform quality bar without design skill of their own: every aesthetic decision is already made and recorded.

## The idea

- **Extra specific in design.** Each design language doc pins exact hexes, exact fonts, exact easings, component treatments, texture recipes, and named motion signatures.
- **Generic in product.** Every page markets a fictional product. All copy lives in `_content.json`, all skin in `_tokens.css`. Swap those two files and the page sells your product instead.
- **No slop.** `docs/00-MANIFESTO.md` is the law: banned fonts, banned layouts, banned motion, and a distinctiveness rule that prevents any two pages from sharing a (hero archetype, typeface, palette) combination.

## Reading order

| Doc | What it is |
|---|---|
| `docs/00-MANIFESTO.md` | Anti-slop law. Read first, always. |
| `docs/01-ARCHITECTURE.md` | Astro layout, swap points, catalogue registry. |
| `docs/02-MOTION.md` | Motion system: budget, physics, technique library T01-T34. |
| `docs/03-BUILD-GUIDE.md` | Step-by-step order for building one page. Hero archetypes A-L. |
| `docs/04-QA-CHECKLIST.md` | Acceptance gate. A page is done when this passes. |
| `docs/design-languages/` | The 10 languages. One page uses exactly one. |
| `docs/page-types/` | The 10 types: anatomy, schema, SEO, and a roster of 25 briefs each. |

## Status and continuation

`PROGRESS.md` is the living state of the project. Start every work session by reading it; end every session by updating it. `catalogue/catalogue.json` is the machine registry of all pages and their status (`specced` / `built` / `reviewed`).

## Building a page

```
1. Pick the next unbuilt brief from PROGRESS.md
2. Follow docs/03-BUILD-GUIDE.md to the letter
3. Gate through docs/04-QA-CHECKLIST.md
4. Update catalogue/catalogue.json and PROGRESS.md
```

## Development

```
npm install
npm run dev      # local preview
npm run build    # static build, must pass with zero warnings
```

The catalogue at `/` renders `catalogue/catalogue.json` as a browsable index of every page.
