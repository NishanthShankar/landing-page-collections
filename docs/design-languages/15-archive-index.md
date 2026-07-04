# 15. Archive Index

> The design language of a gallery's collection database given a public reading room. Everything on the page is an index: numbered rows, years, media, dimensions, provenance. Didone headlines with razor contrast sit against compressed mono data, and imagery earns its place by staying hidden until summoned: previews exist only under the cursor. The page feels like leafing through a beautifully kept card catalogue where every drawer slides perfectly. It flatters subjects with a body of work: studios, fashion houses, curricula, programmes, cultural software.

**Register:** light. **Density:** medium (rows are tight, margins are generous; the tension between the two IS the composition). **Best for page types:** portfolio, ecommerce (fashion), education, event, saas (culture and media tools).

## Tokens

```css
:root {
  --color-bg: #F5F5F3;         /* gallery wall */
  --color-surface: #FFFFFF;    /* mount board */
  --color-ink: #141414;
  --color-ink-soft: #6E6E6A;
  --color-accent: #002FA7;     /* Klein blue. Functional, never atmospheric. */
  --color-accent-ink: #F5F5F3;
  --color-line: #DCDCD6;

  --font-display: 'Bodoni Moda', serif;
  --font-body: 'Albert Sans', sans-serif;
  --font-mono: 'Martian Mono', monospace;
  --scale-hero: clamp(3rem, 9vw, 8rem);
  --scale-h2: clamp(1.7rem, 3.4vw, 2.9rem);
  --scale-h3: 1.1875rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.75rem;

  --space-unit: 0.5rem;
  --radius-interactive: 2px;
  --radius-surface: 0;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.19, 1, 0.22, 1);  /* a drawer on good runners */
  --dur-fast: 150ms; --dur-base: 340ms; --dur-slow: 750ms;
}
```

Palette variants (swap the full color group):

- **Vellum:** bg `#F6F2E9`, surface `#FDFBF4`, ink `#1A1712`, ink-soft `#756D5C`, accent `#8C2318` (archive red wax), line `#E0D9C8`. For heritage and print-adjacent briefs.
- **Slate Register:** bg `#191A1C`, surface `#212327`, ink `#EDEDEA`, ink-soft `#93938D`, accent `#3D6BFF` (Klein lifted for dark contrast), line `#33343A`. The evening reading room; one page per type maximum.

## Typography rules

- `@fontsource/bodoni-moda` (400, 700; use the optical-size axis via `@fontsource-variable/bodoni-moda` where available, opsz high for hero sizes). `@fontsource/martian-mono` (400; condensed width if the variable axis is available). `@fontsource/albert-sans` (400).
- Headlines: Bodoni Moda 400 at large sizes (the thin-stroke contrast only survives above ~2rem; below that use 700), `letter-spacing: 0`, `line-height: 1.0`. Never letterspace a didone's lowercase.
- Mono is the data voice: index numbers (`004`), years, dimensions, categories, tickers, footnote markers. `--scale-small`, uppercase, `letter-spacing: 0.04em`, `font-feature-settings: 'tnum' 1`.
- Body: Albert Sans 400, `line-height: 1.6`, max measure 64ch, reserved for descriptive paragraphs only. Most of the page speaks in display + mono.
- The collision rule: every section pairs the two voices visibly (a didone title with a mono meta line within 16px of it). A section speaking in only one voice is off-language.

## Layout system

- 12-column grid, max-width 1400px, 24px gutters. The primary layout primitive is the **index row**: `NN / title / meta / year` on a shared baseline, hairline below, spanning the full content width.
- Characteristic moves: a hero that is itself the first index entry, set enormous; a full-viewport list of 8 to 20 rows as the page's centerpiece; footnote superscripts in mono linking to a notes section; archival captions ("Fig. 04, north elevation") under any figure.
- Whitespace: outer margins are wide (up to 3 columns empty on desktop); rows inside are tight (12 to 16px block padding). Never even both.
- Grid violation options (pick one per page): the hero index number (`001`) set at `--scale-hero` and cropped by the viewport top; one row breaking rank, indented a full column with its preview pinned open; the running ticker rotated 90deg and bled into the right margin.
- Density: 4 to 6 sections maximum. This language would rather one long index than many short sections.

## Texture and background recipe

- Base: flat `--color-bg`. No gradients, no noise. The texture is the ruling: hairlines between all rows, double hairline (two 1px lines, 3px apart) closing each section.
- **Mount edge:** figures and previews sit on `--color-surface` with a 1px `--color-line` border and 12px of surface visible around the image, like a mounted print. No shadows.
- **Stamp:** one rubber-stamp element per page allowed (a rotated 1.5px accent-border box with mono text, e.g. "OPEN FOR ADMISSIONS"), 4 to 7deg rotation, `mix-blend-mode: multiply`.
- Registration marks in `--color-line` at the four corners of the main index block, 10px crosses.

## Component treatments

- **Nav:** a single hairline-bounded band: wordmark in Bodoni Moda 400 left, mono links right, a mono ticker fragment center on wide screens ("INDEX 025 ENTRIES / EST. 2019"). Sticky; gains only a solid `--color-bg` fill when scrolled.
- **Buttons:** rectangles at `--radius-interactive`. Primary: Klein blue bg, `--color-accent-ink` mono label, uppercase; hover: T21 fill sweep in ink from the left edge. Secondary: 1px ink border, mono label; hover fills ink with bg text. Focus: 2px accent outline at 2px offset. This language uses few buttons; most actions are index-row links.
- **Links:** the index row is the link. Whole-row hover: the index number flips to accent, the title's underline draws (T22), the year slides 4px left. Standalone text links: T22 in accent.
- **Cards/surfaces:** none in the template sense. Content is rows or mounted figures; anything card-like must justify itself as a "drawer" (a row that expands inline).
- **Forms:** underline inputs (1px `--color-line`, focus to 1.5px accent), mono entered text, labels as mono small caps above. The submit is a full-width index row that reads "SUBMIT / 30 SECONDS / NO SPAM" and fills accent on hover.
- **Tables/lists:** native territory: real `<table>` or `<ol>`, hairline rows, mono data columns, didone item titles.
- **Footer:** the colophon as a final index: every page link as a numbered row, then a mono line with fictional accession data ("CAT. NO. 2026-014 / SET IN BODONI MODA AND MARTIAN MONO").

## Motion signature

- `--ease-signature: cubic-bezier(0.19, 1, 0.22, 1)`: a heavy drawer on waxed runners; instant start, long precise settle.
- Entrance: T02 line-mask on the hero title while the hero's mono meta line types itself lightly (a fade-per-character stagger, 20ms steps, NOT the T04 terminal typewriter). Index rows then cascade in 30ms steps (T10), hairlines drawing via scaleX as each row lands.
- Scroll (at least two rich moments):
  1. **The living index** (T19, the signature): hovering any index row summons a preview (an SVG plate, treated figure, or typographic specimen, 280x200px at 16:10-ish) that trails the cursor, lerped at 0.12 per frame, swapping content instantly per row. Previews are `aria-hidden`, pointer-only; on touch, tapping the row expands the preview inline beneath it (a height + clip reveal at `--dur-base`). Rows must read perfectly with previews never appearing.
  2. **Progress ticker** (T15): a fixed mono ticker in the margin reading "INDEX 004 / 025", updating per row or section crossing 40% viewport, digits stepping (no tween).
  3. Optional third: T11 scrubbed reveal where the hero index number's strokes draw in via `stroke-dashoffset` on an SVG outline version, bound to the first viewport of scroll.
- Micro: whole-row hover choreography (number flips accent, underline draws, year nudges); button fill sweeps; input focus thickening; footnote superscripts underline on hover.
- Signature moves (pick one per page): **The living index** (default, above); **Drawer expand**: one featured row opens inline on click with a clip-path reveal showing plate + caption + mono provenance table; **Accession stamp**: on form submit, the stamp element scales from 1.15 to 1 with a 2-frame settle onto the confirmation row, like a wax stamp landing.
- Reduced motion: rows render visible with hairlines complete, ticker updates without stepping animation, previews appear and disappear at cursor position without trailing (or not at all if the page opts to disable), drawer expands instantly. Nothing about comprehension may depend on the trailing preview.

## Voice

- Curatorial: precise nouns, years, places, media. States facts and lets them be impressive.
- Meta lines are structured: "IDENTITY / PACKAGING / 2025" not "branding project".
- Understatement over pitch: superlatives are banned; provenance is the persuasion.
- Generic: "We craft unforgettable brand experiences." In this voice: "Twenty-two identities since 2019. Eight still unchanged."
- Generic: "Enroll now to transform your career!" In this voice: "Cohort 12 opens 6 October. 24 seats, as always."

## Hard don'ts

- Nearest slop neighbor: "minimal portfolio template with Inter": airy grey text, uniform thumbnail grid, whisper headlines. The difference is the didone/mono collision, the living index rows, and imagery that only exists on demand. If thumbnails are visible at rest, the language has failed.
- Never a grid of identical thumbnails. Ever. The index IS the browsing surface.
- Klein blue never tints backgrounds, borders of non-interactive elements, or large areas. It marks action and the current position, nothing else.
- Never letterspace Bodoni lowercase, never set it small for body text, never fake its contrast with font-weight tricks.
- No drop shadows anywhere; mounting and hairlines do all separation.
- The cursor-follow preview never carries text content that exists nowhere else (screen readers and touch users must lose nothing).
- Do not add a third typeface. Two voices plus their weights is the entire cast.
