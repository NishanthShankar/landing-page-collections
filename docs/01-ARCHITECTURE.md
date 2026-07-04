# 01. Architecture: Astro, Swappable Content, Swappable Skin

This repo is a matrix: **10 page types x 25 pages each = 250 landing pages**, each page executing exactly one of **25 design languages** (each type uses each language exactly once). The whole repo is a single **Astro** project that builds to fully static HTML, because landing pages live or die on SEO and load speed. Every page is product-generic: the demo product is fictional, and all product-specific material lives in exactly two swap points (content and tokens) so a real product can be dropped in without touching layout or motion code.

## 1. Why Astro, and the rules that follow

- Static HTML at build time. No client framework runtime. JS ships only as small per-page vanilla scripts for motion and interaction.
- Every page gets real `<title>`, meta description, canonical, Open Graph, Twitter card, and JSON-LD structured data rendered server-side. This is not optional per page; the base layout enforces it.
- `client:*` island directives are not used. These are landing pages, not apps. Interactivity is vanilla JS in `<script>` tags (Astro bundles and scopes them per page).
- Fonts are self-hosted via `@fontsource` packages (or local `/public/fonts` with `@font-face`). Never runtime Google Fonts `<link>` tags: they cost a connection and hurt LCP.

## 2. Repository layout

```
landing_pages/                     Astro project root
├── README.md                      Project overview and quick start
├── PROGRESS.md                    Living build state. Update after every session.
├── astro.config.mjs               Static output, sitemap integration
├── package.json
├── docs/
│   ├── 00-MANIFESTO.md            Anti-slop law. Read first.
│   ├── 01-ARCHITECTURE.md         This file.
│   ├── 02-MOTION.md               Motion system and technique library.
│   ├── 03-BUILD-GUIDE.md          Step-by-step build order for one page.
│   ├── 04-QA-CHECKLIST.md         Acceptance gate.
│   ├── design-languages/          10 specs. One page uses exactly one.
│   └── page-types/                10 specs. Anatomy + roster of 25 briefs each.
├── catalogue/
│   └── catalogue.json             Machine-readable registry. Source of truth.
├── public/
│   └── media/<type>/<slug>/       Page media (SVG illustrations, posters)
└── src/
    ├── layouts/
    │   └── Base.astro             Head/SEO shell. The ONLY shared component.
    ├── styles/
    │   └── reset.css              The only shared stylesheet.
    └── pages/
        ├── index.astro            The catalogue (browsable, reads catalogue.json)
        └── <type>/<slug>/         One folder per landing page. Self-contained.
            ├── index.astro        Markup. Imports the three files below.
            ├── _content.json      SWAP POINT 1: all copy, media refs, links.
            ├── _tokens.css        SWAP POINT 2: all design tokens.
            ├── _style.css         Layout + components. References tokens only.
            └── _page.js           Motion + interaction. Content-agnostic.
```

Rules:

- **Underscore prefix.** Astro excludes `_`-prefixed files from routing. All page-local assets are underscore-prefixed and live inside the page folder. This is what keeps each page self-contained and copy-out-able.
- **Self-containment.** A page folder plus `Base.astro` plus `reset.css` is the entire page. No imports from other pages, no shared component library, no shared "Button.astro". Shared components are how 250 pages converge into slop; duplication here is deliberate.
- **`Base.astro` stays dumb.** It renders `<head>` SEO tags from props, imports `reset.css`, and slots the body. It contains zero visual opinion. It never grows page chrome.

## 3. SEO floor (every page, enforced by Base.astro props)

Every `index.astro` passes to `Base.astro`:

- `title` (under 60 chars, product promise first), `description` (under 155 chars, written like ad copy not a keyword list)
- `canonical`, `ogImage` (per-page 1200x630 image path), `ogType`
- `jsonLd`: at minimum `WebPage`; plus the schema that matches the page type (`Product` with offers for ecommerce and hardware, `SoftwareApplication` for saas and mobile-app, `Event` for event, `Service` + `LocalBusiness` for service, `Course` for education, `NonProfit`/`DonateAction` for nonprofit)

Page HTML must satisfy: one `<h1>`, ordered headings, semantic landmarks, descriptive `alt` on every meaningful image, `loading="lazy"` below the fold, explicit `width`/`height` on media to prevent CLS. The build must pass `astro build` with zero warnings and produce valid sitemap entries via `@astrojs/sitemap`.

## 4. Swap point 1: `_content.json`

Every string, image reference, and link on the page lives in `_content.json`, imported by `index.astro` and rendered at build time. Because rendering happens at build, the shipped HTML is fully static and SEO-real. Swapping the product = editing this one file and rebuilding. Keys are stable; never rename existing keys when extending.

Schema (extend as the page type requires):

```json
{
  "meta": {
    "product_name": "string",
    "product_category": "saas | hardware | service | ...",
    "page_type": "matches docs/page-types filename",
    "design_language": "matches docs/design-languages filename",
    "title_tag": "string",
    "meta_description": "string"
  },
  "brand": {
    "logo_text": "string, wordmark text",
    "tagline": "string"
  },
  "hero": {
    "eyebrow": "string | null",
    "headline": "string",
    "subhead": "string",
    "cta_primary": { "label": "string", "href": "#" },
    "cta_secondary": { "label": "string", "href": "#" },
    "media": { "kind": "illustration | screenshot | photo | none", "src": "string", "alt": "string" }
  },
  "sections": [
    { "id": "string", "kind": "features | proof | pricing | faq | ...", "...": "per page-type doc" }
  ],
  "footer": { "...": "per page-type doc" }
}
```

Content rules:

- The fictional product must be believable and internally consistent (name, category, claims, numbers). Invent one per page. Never reuse a fictional product name across pages.
- Numbers in social proof must be plausible, specific, and non-round where possible ("4,182 clinics" not "5,000+ users").
- Copy obeys MANIFESTO 1.4. Concrete nouns, active verbs, zero hype adjectives.

## 5. Swap point 2: `_tokens.css`

All design decisions that could vary between two products using the same layout live in CSS custom properties in `_tokens.css`. `_style.css` may not contain a single raw color, font-family, or easing curve. It references tokens only.

Required token groups (names are exact; every page defines all of them):

```css
:root {
  /* Color */
  --color-bg;            /* page background */
  --color-surface;       /* raised surfaces, cards */
  --color-ink;           /* primary text */
  --color-ink-soft;      /* secondary text */
  --color-accent;        /* THE accent. Usually only one. */
  --color-accent-ink;    /* text on accent */
  --color-line;          /* borders, rules, hairlines */

  /* Type */
  --font-display;        /* headline face, from the language doc */
  --font-body;           /* body face, from the language doc */
  --font-mono;           /* data/code face if the language uses one */
  --scale-hero;          /* clamp() for the h1 */
  --scale-h2; --scale-h3; --scale-body; --scale-small;

  /* Space and shape */
  --space-unit;          /* base spacing unit */
  --radius-interactive;  /* buttons, inputs */
  --radius-surface;      /* cards, media */
  --line-weight;         /* the language's hairline weight */

  /* Motion */
  --ease-signature;      /* the language's easing curve */
  --dur-fast; --dur-base; --dur-slow;
}
```

A design language doc gives exact values for every token. Swapping a brand onto a page means overriding tokens, not editing `_style.css`. Tokens swap safely within a language family; layout survives any token swap without breaking.

## 6. The matrix and the catalogue

`catalogue/catalogue.json` is the registry. Every page has one entry:

```json
{
  "id": "saas-014",
  "type": "saas",
  "slug": "pipeline-observability",
  "title": "Fictional product name",
  "design_language": "03-terminal-phosphor",
  "status": "specced | built | reviewed",
  "route": "/saas/pipeline-observability/",
  "memorable_thing": "One sentence, from MANIFESTO 2.1",
  "distinctiveness": {
    "hero_archetype": "see 03-BUILD-GUIDE section 2",
    "display_face": "exact font name",
    "palette_key": "bg/ink/accent hexes joined, e.g. 0A0A0A/E8E4D8/FF4D00"
  }
}
```

The distinctiveness law (MANIFESTO 3) is checked against this file. `src/pages/index.astro` renders this JSON as the browsable catalogue.

## 7. Design language assignment

Each page-type roster (in `docs/page-types/*.md`) assigns a design language to each of its 25 briefs. Each of the 25 languages appears exactly once per type, so no two pages of the same type ever share a look. Where the same (language, hero archetype) pair recurs across different types, the pages must use different palette variants (the build guide's distinctiveness test enforces this). The roster is authoritative; do not reassign languages ad hoc.

## 8. Naming

- Page type ids: `saas`, `hardware`, `service`, `mobile-app`, `ecommerce`, `education`, `event`, `prelaunch`, `portfolio`, `nonprofit`.
- Design language ids: two-digit prefix + name, e.g. `05-noir-atelier`. Filenames in `docs/design-languages/`.
- Page ids: `<type>-<three digit number>`, e.g. `hardware-007`. Slugs are kebab-case and describe the fictional product, not the design.
