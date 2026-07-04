# 02. Editorial Broadsheet

> The design language of a serious print newspaper that moved to the web without losing its soul. Everything is typography: nameplates, decks, datelines, column rules, drop caps, pull quotes. The page reads as edited, not assembled; someone with a red pencil approved every line. It feels like the Saturday long-read: cream paper, ink that has opinions, one color used the way a broadsheet uses its masthead red. It flatters products with a story to tell: education, publishing, portfolios, nonprofits, and any SaaS that wants gravitas instead of gloss.

**Register:** light. **Density:** sparse to medium (measured column density; air lives between rules, never inside vague padding). **Best for page types:** education, portfolio, nonprofit, saas, event.

## Tokens

```css
:root {
  --color-bg: #F8F3E8;         /* aged cream newsprint */
  --color-surface: #FFFDF6;    /* fresh page for raised blocks */
  --color-ink: #191510;        /* warm black, letterpress not laser */
  --color-ink-soft: #6B6154;
  --color-accent: #7A2121;     /* oxblood. Masthead red, used editorially. */
  --color-accent-ink: #F8F3E8;
  --color-line: #D8CFBB;       /* hairline rules */

  --font-display: 'Fraunces Variable', Georgia, serif;
  --font-body: 'Newsreader', Georgia, serif;
  --font-mono: unset;          /* this language has no mono voice */
  --scale-hero: clamp(3rem, 8.5vw, 7.5rem);
  --scale-h2: clamp(1.9rem, 3.4vw, 2.75rem);
  --scale-h3: 1.375rem;
  --scale-body: 1.125rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;     /* print has no rounded corners */
  --radius-surface: 0;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.33, 1, 0.68, 1);  /* a page settling flat */
  --dur-fast: 160ms; --dur-base: 380ms; --dur-slow: 850ms;
}
```

Palette variants (swap the full color group):

- **Evening Edition:** dark inversion, one page maximum per type: bg `#201B14`, surface `#2A241B`, ink `#EFE7D4`, ink-soft `#A99C86`, accent `#B4483A`, accent-ink `#201B14`, line `#423A2D`.
- **Financial Pink:** salmon paper, business desk: bg `#F6E3D5`, surface `#FBEFE5`, ink `#1C1410`, ink-soft `#75604F`, accent `#143A5C` (navy replaces oxblood entirely), accent-ink `#F6E3D5`, line `#DCC3AE`.

## Typography rules

- `@fontsource-variable/fraunces` (optical size + SOFT + WONK axes). `@fontsource/newsreader` (400, 500, plus italics).
- Hero headline: Fraunces at `font-variation-settings: 'opsz' 144, 'SOFT' 0, 'WONK' 1`, weight 560-620, `line-height 1.02`, `letter-spacing -0.01em`. WONK is reserved for the hero; h2 and below run `'WONK' 0` so the quirk stays a single act.
- Headlines are sentence case (UK broadsheet register), never title case, never all caps except small-cap furniture.
- Body: Newsreader 400, `line-height 1.58`, measure 62-68ch, `font-feature-settings: 'onum' 1` (old-style figures in running text). Tables and prices switch to `'lnum' 1, 'tnum' 1`.
- Furniture (datelines, bylines, folios, section labels) is Newsreader in small caps: `font-variant-caps: small-caps; letter-spacing: 0.08em`, `--scale-small`.
- Drop caps on the first paragraph of the problem/story section: `initial-letter: 3` in Fraunces 600, oxblood; `@supports not (initial-letter: 3)` falls back to a floated span sized 3.2em with manual line-height.
- Pull quotes: Fraunces italic, `--scale-h2`, opening quotation mark oversized to 2.5em in `--color-line`, hanging into the margin.

## Layout system

- 12-column grid, max-width 1280px, 20px gutters. Reading is the point; wide sections are composed of columns, not stretched.
- Rules do the structural work: 1px `--color-line` column rules between running-text columns (`column-rule` on multi-column blocks), and section dividers as a double rule (4px ink top line + 1px line 3px beneath, built with border + pseudo-element).
- Masthead composition: hairline top strip with dateline left ("Saturday 4 July 2026") and edition right ("Vol. 01 / No. 014"), nameplate centered in Fraunces, nav strip ruled above and below.
- Characteristic moves: a two-line deck under every h2; bylines with fictional staff names on capability sections; a "continued below" folio at section ends; story blocks divided by rules instead of boxed cards.
- Grid violation options (pick one per page): a pull quote spanning two columns and severing their rule; the hero drop cap or opening word crossing into the left margin; one full-bleed duotone illustration interrupting the column rhythm with its caption set in the margin.
- Density: section padding 56-88px. Text sits in ruled compartments; whitespace is between rules, never a 160px void.

## Texture and background recipe

- Base: flat `--color-bg` with an optional paper mottle: inline SVG `feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"` mapped to alpha at 0.025-0.035 opacity, tiled as a data-URI background on `<body>`. Never stronger.
- Rules are the texture. Double rules for major divisions, single hairlines for minor, a 3px solid ink rule only under the nameplate.
- A single typographic fleuron glyph (a printer's ornament from the display face, e.g. an asterism set in `--color-line`) may center a section divider. One glyph style per page.
- Oxblood usage rule: masthead accents, links on hover, drop cap, primary CTA, and one headline word maximum. Never a background wash except the final CTA band.

## Component treatments

- **Nav:** the masthead described above. On scroll, the whole masthead scrolls away and a thin sticky strip appears: nameplate at `--scale-small` left, three anchors + CTA right, hairline bottom rule. No blur, no shadow.
- **Buttons:** rectangles. Primary: oxblood bg, cream small-caps label, letterpress inset on active (`translateY(1px)` + inner top shadow `inset 0 1px 0 rgba(0,0,0,0.25)`). Hover: T21 fill sweep downward in `--color-ink`, like ink soaking through. Secondary: 1px ink border, transparent, hover fills `--color-surface` with underline drawing beneath the label. Focus: double-rule outline (1px ink offset 2px, 1px ink offset 5px, via outline + box-shadow).
- **Links:** underlined by default at 1px (newspapers underline), `text-underline-offset: 3px`. Hover: underline thickens to 2px and turns oxblood via T22 redraw.
- **Cards/surfaces:** story blocks, not cards. No border box; each block is ruled above, with small-caps kicker, headline, two-line deck, byline. Hover: headline color to oxblood, `--dur-fast`. If a surface must be raised (pricing), use `--color-surface` with a 1px line border and a 4px ink rule on top only.
- **Forms:** classified-ad register. Labels small caps above; inputs transparent with 1px ink bottom rule; focus turns the rule oxblood and 2px (T25). Errors set in italic Newsreader, oxblood, prefixed "Correction:".
- **Tables:** financial pages. Hairline row rules, lining tabular figures, first column flush left, numerals right. Header row small caps with double rule beneath.
- **Footer:** the colophon. Centered small nameplate, double rule, link columns under small-cap headers, and a final printer's line: "Set in Fraunces and Newsreader. Edition No. 014."

## Motion signature

- `--ease-signature: cubic-bezier(0.33, 1, 0.68, 1)`: a sheet of paper settling onto a desk. Nothing snaps, nothing bounces, ever.
- Entrance: T02 line-mask on the hero headline, lines rising like slugs of type being set, 90ms stagger; the double rules draw via scaleX (transform-origin left) while the dateline and folio fade in last. Total under 1100ms.
- Scroll: T10 with this flavor: rules scaleX in, headings mask up, body copy fades with 8px rise, drop cap arrives 120ms after its paragraph. T15 is encouraged: a 2px oxblood reading-progress rule under the sticky strip. Rich section candidates: one T12 pinned sequence (a story assembling: kicker, then headline, then deck, then figure) or one T11 scrub (a chart drawing itself in ink).
- Micro: mandatory: link underline thicken/redraw, button ink-soak hover, story-block headline color shift, input rule focus. Cursor stays native.
- Signature moves (pick one): **Ink spread** (T31): on primary CTA click an oxblood circle clips outward from the button, briefly turning the section Evening Edition before settling; **Typeset**: hero headline characters start 2-4px off their baselines with 0.5deg scatter and settle into perfect alignment (a composed T02 flavor); **Below the fold**: the second section reveals with a one-time horizontal crease, `rotateX(-7deg)` to 0 under `perspective(1200px)`, like a broadsheet being opened flat.

## Voice

- Reported, not sold. Headlines state facts a journalist could defend: subject, verb, consequence.
- Decks (subheads) expand the headline in one sentence with one concrete number.
- Furniture is institutional: kickers like "THE CASE FOR", datelines, "From our correspondents" over testimonials.
- No exclamation marks. Semicolons allowed; this language can carry them.
- Generic: "Powerful analytics for modern teams." In this voice: "The numbers desk your team never had."
- Generic: "Get started for free today!" In this voice: "Begin your subscription. The first fortnight is on us."

## Hard don'ts

- Nearest slop neighbor: the "elegant serif template" (Playfair Display, gold accents, huge white voids). The difference is editorial FURNITURE: rules, datelines, bylines, folios. If the furniture disappears, the page collapses into that template. Keep the furniture.
- Never substitute Playfair Display, Cormorant, or DM Serif for Fraunces. Never pair with a geometric sans.
- No rounded corners, no drop shadows, no gradients anywhere.
- Never center running text. Centered type is for the nameplate and section fleurons only.
- WONK on anything except the hero reads as a novelty font. One act of wonk per page.
- Oxblood is editorial, not decorative: never as section background washes (final CTA band excepted), never as body text color.
- No fake nostalgia: no sepia photo filters, no "EST. 1892", no parchment textures. The paper is cream, the sensibility is current.
- Pull quotes are rationed: one per page, two only if the page exceeds eight sections.
