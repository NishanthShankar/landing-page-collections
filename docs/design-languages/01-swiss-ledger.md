# 01. Swiss Ledger

> The design language of the international typographic style filtered through an accountant's ruled ledger. Everything sits on an exposed hairline grid that the visitor can see. Type does all the work; color is a single act of violence on an otherwise disciplined page. It feels like a Swiss railway timetable that decided to sell you software: calm, absolute confidence, nothing to hide. It flatters products whose pitch is precision, reliability, or data truth.

**Register:** light. **Density:** dense (controlled, ruled density; whitespace lives inside cells, not around them). **Best for page types:** saas, service, portfolio, event, hardware (instruments).

## Tokens

```css
:root {
  --color-bg: #F2EFE9;         /* warm paper, never pure white */
  --color-surface: #FAF8F4;    /* raised cell */
  --color-ink: #14150F;        /* near-black with green-brown cast */
  --color-ink-soft: #5C5A50;
  --color-accent: #E2311D;     /* signal red. The only color on the page. */
  --color-accent-ink: #F2EFE9;
  --color-line: #C9C4B6;       /* hairline grid */

  --font-display: 'Archivo', 'Helvetica Neue', sans-serif;
  --font-body: 'Archivo', 'Helvetica Neue', sans-serif;
  --font-mono: 'Fragment Mono', monospace;
  --scale-hero: clamp(3.2rem, 9.5vw, 8.5rem);
  --scale-h2: clamp(1.8rem, 3.5vw, 3rem);
  --scale-h3: 1.25rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;     /* nothing is rounded in this language */
  --radius-surface: 0;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.16, 1, 0.3, 1);  /* fast strike, long settle */
  --dur-fast: 140ms; --dur-base: 320ms; --dur-slow: 700ms;
}
```

Palette variants (swap the full color group):

- **Ledger Blue:** bg `#EDF0F2`, surface `#F7F9FA`, ink `#0E1418`, ink-soft `#4E5A61`, accent `#0047E0`, line `#BFC8CD`. Cooler, more institutional.
- **Ledger Ink:** dark inversion for one page maximum per type: bg `#181A16`, surface `#20231E`, ink `#EDEAE0`, ink-soft `#9A988C`, accent `#FF3D22`, line `#3A3D35`.

## Typography rules

- `@fontsource/archivo` (weights 400, 500, 700; also load the variable width axis if using `@fontsource-variable/archivo` for expanded headline settings). `@fontsource/fragment-mono` (400).
- Headlines: Archivo 700, `letter-spacing: -0.03em`, `line-height: 0.95`, sentence case or all-caps eyebrow, never title case. Where the variable font is available, hero may use `font-variation-settings: 'wdth' 125` for a plakat feel.
- Body: Archivo 400, `line-height: 1.55`, max measure 68ch.
- Mono is mandatory for: numerals in stats, table figures, index numbers ("01", "02"), timestamps, prices, form values. `font-feature-settings: 'tnum' 1` everywhere numbers align.
- Every section carries a mono index label ("01 - Overview") in `--scale-small`, uppercase, `letter-spacing: 0.08em`.

## Layout system

- 12-column grid, max-width 1440px, 24px gutters. THE GRID IS DRAWN: column rules and section dividers are visible 1px lines in `--color-line`. Use real borders on cells, not background images, so the grid is honest.
- Sections are ruled horizontal bands. Content within a band is packed into cells; a cell is never centered text floating in space.
- Characteristic moves: a hero headline crossing a column rule; stat cells sharing borders like a spreadsheet; a tall vertical rule with rotated mono text as a section label.
- Grid violation options (pick one per page): the accent-red CTA block sits astride two bands, breaking the horizontal rule; one word of the hero headline set in the accent and hanging into the margin; a full-bleed figure interrupting the 12-column rhythm with its own 5-column grid.
- Density: rows tight, `--space-unit` multiples only (8/16/24/40/64). Section padding 64-96px, never 160px of vague air.

## Texture and background recipe

- Base: flat `--color-bg`. No gradients anywhere in this language.
- The grid itself is the texture: 1px rules, plus a faint dotted baseline pattern allowed inside data cells: `background-image: radial-gradient(circle, var(--color-line) 1px, transparent 1px); background-size: 24px 24px;` at 40% opacity.
- Registration marks (crop marks, small crosses) in `--color-line` at section corners, 12px, drawn as CSS borders or inline SVG.
- One accent usage rule: red appears in at most 4 places per viewport (CTA, one headline word, active states, one rule).

## Component treatments

- **Nav:** full-width ruled band, wordmark left in Archivo 700, links right in mono small caps, active link underlined by a 2px accent rule sitting ON the band's bottom border. No pill buttons in nav, no blur, no shadow; nav is `position: sticky` and gains only a bottom hairline when scrolled.
- **Buttons:** rectangles, `--radius-interactive: 0`. Primary: accent bg, `--color-accent-ink` text, mono uppercase label with index prefix ("-> 01 Start audit" style optional). Hover: T21 fill sweep from left in `--color-ink`. Focus: 2px offset outline in accent. Active: translate 1px down, no shadow play.
- **Links:** T22 underline draw, 1px, ink; external links get a mono superscript arrow.
- **Cards/surfaces:** cells. Border 1px `--color-line`, no radius, no shadow. Hover: border-color to ink and the cell's index numeral flips to accent, `--dur-fast`.
- **Forms:** underline-only inputs (bottom 1px rule), mono entered text, label as small caps above; focus thickens rule to 2px accent (T25). Validation messages in mono, prefixed "ERR" or "OK".
- **Tables:** the native element of this language. Shared borders, mono figures, row hover tints surface. Use real `<table>` markup.
- **Footer:** a full ledger: multi-column ruled index of every link, colophon line in mono with fictional coordinates and the page's index number.

## Motion signature

- `--ease-signature: cubic-bezier(0.16, 1, 0.3, 1)`: strikes fast then settles precisely, like a stamp. Nothing bounces, ever.
- Entrance: T30 grid materialize is the canonical entrance (rules draw via scaleX/scaleY 0 to 1, 500ms, staggered; then content T01 rises 16px inside cells, 60ms stagger). Alternative: T02 line-mask on the hero headline while rules draw.
- Scroll: T10 role-based reveal with this flavor: rules scaleX in, mono indices tick up (T05), headings mask up. Rich sections: one T12 pinned sequence (e.g. a spec/ledger filling row by row) OR one T11 scrub (a chart drawing). T15 progress artifacts encouraged: a mono "03 / 07" section ticker fixed in the margin.
- Micro: buttons T21 + focus rules above; links T22; cells' index-flip hover; table row hover. Cursor stays native.
- Signature moves (pick one): **Grid materialize** (T30); **Red stamp**: on primary CTA click, an accent rectangle scales from the button to briefly frame the form section, like a rubber stamp hitting paper; **Ledger tick**: as each section enters, its mono index in the margin ticker flips like a split-flap board (3-frame steps, stepped timing function).

## Voice

- Short declaratives. Full stops. No exclamation marks in this language at all.
- Numbers are the adjectives: "Reconciles 40,000 rows in 1.8 seconds." not "Blazingly fast reconciliation."
- Eyebrows are mono classifications: "SECTION 02 / METHOD", "EST. 2019 / ZURICH".
- Generic: "Powerful analytics for modern teams." In this voice: "Every number on one page. Checked twice."
- Generic: "Get started for free today!" In this voice: "Open an account. 14 days, no card."

## Hard don'ts

- No rounded corners, no shadows, no gradients. One exception nowhere.
- Nearest slop neighbor: "minimal SaaS template with thin grey borders". The difference is the VISIBLE structured grid and mono data voice. If the rules disappear, the page collapses into that template. Keep the grid drawn.
- Never center a section's content column. This language is flush-left everywhere except tables.
- Never use the accent for decoration (blobs, background tints). Red is functional: action, emphasis, state.
- Do not add a second accent color. The Ledger Blue variant replaces red, never joins it.
- Do not soften the density with 150px+ paddings; discipline IS the aesthetic.
- No photography. Data figures, diagrams, and typographic compositions only. Screenshots must be reframed inside ruled cells with mono captions.
