# 23. Midcentury Annual

> The design language of a 1958 corporate annual report drawn by a studio that admired Girard and the Eames office. Optimistic geometry, three printing inks used with devotion, charts composed as art plates, and type set with the confidence of a company that believes in the future. Nothing glows and nothing floats; everything is printed. It flatters organizations that want warmth with institutional weight: causes, consultancies, schools, funds with heritage.

**Register:** light. **Density:** medium (composed plates surrounded by disciplined air; neither sparse luxury nor ledger tightness). **Best for page types:** nonprofit, service (consultancies), education, saas (fintech with heritage), event.

## Tokens

```css
:root {
  --color-bg: #F3EBDD;         /* aged report paper */
  --color-surface: #FAF5EA;    /* plate background */
  --color-ink: #2B2A26;        /* warm print black */
  --color-ink-soft: #6E6A5E;
  --color-accent: #D9A514;     /* mustard. THE dominant ink of the page. */
  --color-accent-ink: #2B2A26;
  --color-line: #D8CDB6;

  /* Print trio extension tokens. See usage rule below. */
  --color-trio-2: #1F6E6B;     /* teal */
  --color-trio-3: #B5472E;     /* brick */

  --font-display: 'League Spartan', 'Futura', sans-serif;
  --font-body: 'Alegreya Sans', 'Gill Sans', sans-serif;
  --font-mono: unset;          /* this language has no mono voice; figures use display */
  --scale-hero: clamp(2.9rem, 8.5vw, 7rem);
  --scale-h2: clamp(1.75rem, 3.4vw, 2.8rem);
  --scale-h3: 1.25rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 2px;   /* the faintest print-corner softening */
  --radius-surface: 2px;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.33, 0, 0.2, 1);  /* a press roller: firm start, even landing */
  --dur-fast: 150ms; --dur-base: 340ms; --dur-slow: 750ms;
}
```

Trio usage rule: each page elects ONE of mustard, teal, or brick as `--color-accent` (the dominant ink for CTAs, emphasis, active states). The other two exist only inside illustrations, charts, and plate compositions. Body copy and buttons never touch the non-dominant inks.

Palette variants (swap which trio member is dominant, everything else identical):

- **Teal Annual:** `--color-accent: #1F6E6B`, accent-ink `#F3EBDD`, trio-2 `#D9A514`, trio-3 `#B5472E`. Cooler, civic.
- **Brick Annual:** `--color-accent: #B5472E`, accent-ink `#F3EBDD`, trio-2 `#1F6E6B`, trio-3 `#D9A514`. Warmer, campaign-flavored.

## Typography rules

- `@fontsource/league-spartan` (700; 500 permitted for subheads). `@fontsource/alegreya-sans` (400, 500, and 700 for emphasis).
- Headlines: League Spartan 700, uppercase or sentence case per section (hero uppercase, section heads sentence case), `letter-spacing: 0.01em` at hero size, `line-height: 0.98`. The face is geometric; let its circles do the decorating.
- Section openers: justified small caps in Alegreya Sans 500, `font-variant-caps: small-caps`, `letter-spacing: 0.14em`, preceded by a plate number ("FIG. 03" style, see below).
- Body: Alegreya Sans 400, `line-height: 1.58`, max measure 66ch. Pull figures into the margin as oversized display numerals when a statistic deserves a plate.
- Figure plates: every diagram, chart, and geometric illustration carries a caption line: "FIG. 04 / GRANTS DISTRIBUTED, 2019 TO 2025" in `--scale-small` small caps, `--color-ink-soft`, sitting on a 1px rule.
- Numerals in stats: League Spartan 700 at display sizes with `font-feature-settings: 'tnum' 1`.

## Layout system

- 12-column grid, max-width 1320px, 28px gutters. Sections read as report spreads: a plate (illustration or chart) on one side, justified prose on the other, ratio 5/7 or 7/5, alternating no more than twice in a row (MANIFESTO 1.3).
- Characteristic moves: a full-width "chapter divider" band in `--color-accent` carrying only a small-caps title and plate number; stat plates arranged as a 2x2 print sheet with shared rules; a hero where the headline sits ON a geometric plate composition, type overlapping shapes by 10 to 20 percent.
- Grid violation options (pick one per page): one circle of the hero plate composition bleeding off the top edge; a donut chart crossing the boundary between two sections; the chapter-divider band cut at a 4-column indent instead of full bleed, breaking the established rhythm once.
- Density: section padding 88 to 120px. Plates get 40px minimum clearance on all sides; geometry never crowds prose.

## Texture and background recipe

- Base: flat `--color-bg`. No gradients.
- **Print-offset recipe** (the language's fingerprint): every large geometric shape is duplicated once, offset 1px right and 1px down, filled with a second trio color at 30% opacity, layered UNDER the primary shape. In SVG: draw the shape twice, offset group first. This misprint whisper is what separates the page from flat vector illustration.
- **Plate compositions** (three canonical arrangements, adapt sizes to slot):
  1. *Sunrise:* a half-circle (r=120) sitting on a 1px horizon rule, a full circle (r=28) in trio-2 overlapping its left shoulder, three 1px arcs radiating above.
  2. *Orchard:* a 3x3 grid of circles (r=20) where two adjacent circles are replaced by one quarter-circle wedge in the dominant ink, one circle in trio-3.
  3. *Signal:* a tall quarter-circle (r=160) in the corner of the plate, a narrow rectangle (16x120) in trio-2 crossing it at 90 degrees, one small triangle at the intersection.
- Charts are hand-authored SVG in the trio. Ink order: dominant ink for the primary series, trio-2 for comparison series, trio-3 only for a single highlighted datum. Bars are flat rects with the print-offset duplicate; donuts are stroked circles with `stroke-dasharray`.
- Paper edge: sections may separate with a 1px `--color-line` rule plus a 6px band of `--color-bg` darkened 4% (simulating a fold shadow), used at most twice per page.

## Component treatments

- **Nav:** a thin report cover strip: wordmark in League Spartan 700 small size left, links in Alegreya Sans 500 small caps right, a 3px `--color-accent` rule under the whole bar (the report's binding tape). Sticky; the rule thins to 1px when scrolled.
- **Buttons:** Primary: `--color-accent` fill, accent-ink text, League Spartan 500 uppercase `letter-spacing: 0.08em`, radius 2px, no shadow. Hover: the print-offset trick live: a duplicate of the button in trio-2 at 30% opacity shifts out 2px behind it (T34 flavored for print), `--dur-fast`. Active: offset collapses to 0. Focus: 2px `--color-ink` outline offset 2px. Secondary: 1px ink border, ink text, hover fills `--color-surface`.
- **Links:** T22 underline draw in the dominant ink, 1px.
- **Cards/surfaces:** plates. `--color-surface` with 1px `--color-line` border and a caption rule at the bottom carrying the FIG. line. Hover (linked plates only): the caption's plate number flips to the dominant ink.
- **Forms:** boxed inputs with 1px ink borders on surface, labels as small caps above; focus swaps the border to 2px dominant ink (T25). Error messages in brick regardless of dominant ink (the one exception to the trio rule, since brick is the print world's correction color); if brick IS dominant, errors underline in double rule instead.
- **Tables:** report tables: 1px rules, small-caps column heads, League Spartan numerals, a total row separated by a double rule.
- **Footer:** the back cover: colophon in small caps ("PRINTED IN AN EDITION OF ONE / SET IN LEAGUE SPARTAN AND ALEGREYA SANS"), link columns under a 3px accent rule mirroring the nav.

## Motion signature

- `--ease-signature: cubic-bezier(0.33, 0, 0.2, 1)`: even and unhurried, a sheet moving through a press. No overshoot anywhere.
- Entrance: T01 staggered rise for hero text (16px, 80ms steps); the hero plate composition assembles: each geometric shape scales from 0.85 and fades in sequence, offset duplicates arriving 60ms after their primaries (the misprint settles).
- Scroll: T10 role reveals (rules scaleX, small-caps openers track-in from `letter-spacing: 0.3em` to 0.14em, plates rise). Rich sections, choose up to two: **Chart draw** (T11, the canonical signature: bars grow from the baseline or the donut sweeps via `stroke-dashoffset`, scrubbed with `animation-timeline: view()`, IO-triggered 700ms fallback); **Plate rotation** (one geometric plate rotates 6deg total across its section's scroll, transform only); T05 counters as annual figures (tabular, ease-out, 900ms).
- Micro: buttons use the print-offset hover; links T22; table row hover tints surface; plate-number flips.
- Signature moves (pick one): **Chart draw** as above; **Chapter turn**: chapter-divider bands wipe in from the left as a solid ink pass (scaleX from 0, origin left, 500ms) with the title appearing after the pass completes; **Edition stamp**: on primary CTA click, a circular "RECEIVED" mark in the dominant ink scales in over the form corner at 8deg, print-offset duplicate included.
- Reduced motion: all charts render complete, plates render assembled, chapter bands and counters appear at final state. The page must read perfectly as a static printed report.

## Voice

- Institutional optimism: plain declaratives with concrete nouns, first person plural allowed ("We funded 214 apprenticeships.").
- Figures carry the argument; adjectives stay home. Years and counts are spelled precisely.
- Section openers read like report chapters: "OPERATIONS", "THE YEAR IN GRANTS", "HOW FUNDS MOVE".
- Generic: "Making an impact together!" In this voice: "214 apprenticeships funded. Every one is named in this report."
- Generic: "Trusted expertise for your business." In this voice: "Thirty-one years of audits. The method has not changed; the tools have."

## Hard don'ts

- Nearest slop neighbor: flat corporate Memphis illustration (blob people, floating confetti shapes, evenly bright palette). The differences are print discipline: offset-duplicate texture on every large shape, numbered figure plates, and the one-dominant-ink rule. If shapes have no offset and no caption, the page has drifted.
- No blob people or character illustration of any kind, ever. Geometry and charts only.
- Never all three trio colors on one text element, one button, or one word.
- Geometry is composed into plates, never scattered as page decoration or section-corner confetti.
- No gradients, no shadows (the print-offset duplicate is the only depth), no photographic textures.
- Do not let the paper tint drift white; #F3EBDD is the floor of warmth.
- League Spartan never sets body paragraphs; Alegreya Sans never sets the hero.
- No skeuomorphic paper curls, staples, or ring binders; the print is evoked by ink behavior, not object props.
