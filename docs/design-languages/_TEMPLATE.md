# NN. Language Name

> One-paragraph identity: the world this language comes from, the feeling it produces, the kind of product it flatters. Written with conviction, not marketing fluff.

**Register:** light | dark. **Density:** sparse | dense (MANIFESTO 2.5). **Best for page types:** list.

## Tokens (exact values, transcribe into `_tokens.css`)

```css
:root {
  --color-bg: #...;
  --color-surface: #...;
  --color-ink: #...;
  --color-ink-soft: #...;
  --color-accent: #...;
  --color-accent-ink: #...;
  --color-line: #...;

  --font-display: '...', <fallback stack>;
  --font-body: '...', <fallback stack>;
  --font-mono: '...', monospace;   /* or unset if unused */
  --scale-hero: clamp(...);
  --scale-h2: clamp(...);
  --scale-h3: ...;
  --scale-body: ...;
  --scale-small: ...;

  --space-unit: ...;
  --radius-interactive: ...;
  --radius-surface: ...;
  --line-weight: ...;

  --ease-signature: cubic-bezier(...);
  --dur-fast: ...; --dur-base: ...; --dur-slow: ...;
}
```

Palette variants: 1-3 alternate palettes (full color group re-specified) so multiple pages in this language do not twin. Name each variant.

## Typography rules

Exact fonts (with @fontsource package names), weights used, tracking, case rules, where display vs body vs mono appear, line-height rules, any special settings (`font-feature-settings`, `font-variation-settings`, optical sizing).

## Layout system

Grid definition (columns, gutters, max-width), how sections divide, the language's characteristic composition moves, the REQUIRED grid violation options, density rules, how whitespace behaves.

## Texture and background recipe

Exact, implementable recipes (gradients with stops, SVG noise/grain parameters, pattern tiles, vignettes, rules/hairlines). This is what gives pages atmosphere instead of flat solid backgrounds.

## Component treatments

For each: nav bar, buttons (primary/secondary), links, cards/surfaces, forms/inputs, tables/lists, footer. Exact treatment in this language: shape, border, hover/focus behavior (referencing technique numbers from 02-MOTION).

## Motion signature

- `--ease-signature` rationale and feel.
- Entrance: which techniques (T01-T05) and how they are flavored here.
- Scroll: allowed techniques, what the rich sections should be.
- Micro: mandatory treatments for buttons/links/cards here.
- Signature moves: 2-4 named options (T30+ or bespoke) unique to this language. Every page picks one.

## Voice

3-5 rules for how copy sounds in this language (sentence length, case, punctuation habits) plus 2 example headline rewrites: a generic headline and its version in this voice.

## Hard don'ts

5-8 bullets of the specific ways THIS language goes wrong (its nearest slop neighbor, its cliches, its overuse failure).
