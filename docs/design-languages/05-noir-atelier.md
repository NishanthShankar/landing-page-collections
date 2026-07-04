# 05. Noir Atelier

> The design language of a couture atelier after closing time. Near-black rooms, one brass lamp still lit, ivory cards laid out on dark velvet. Nothing shouts because nothing needs to: the confidence is in how little is shown and how precisely it is placed. Light behaves like theatre lighting, pooling and falling off. It flatters products that sell scarcity, taste, or discretion: luxury goods, high-end services, private clubs, boutique finance, fine hospitality.

**Register:** dark. **Density:** sparse (the sparsest language in the repo; whitespace is the luxury). **Best for page types:** ecommerce (luxury), service (high-end), portfolio, saas (fintech, hospitality), event (galas).

## Tokens

```css
:root {
  --color-bg: #0D0B08;         /* warm near-black, never #000 */
  --color-surface: #16130E;    /* velvet panel, one step lighter */
  --color-ink: #EAE2D0;        /* aged ivory, never pure white */
  --color-ink-soft: #8F887A;
  --color-accent: #C6A15B;     /* champagne brass. Light, not paint. */
  --color-accent-ink: #0D0B08;
  --color-line: #2A251D;       /* hairlines barely there */

  --font-display: 'Marcellus', 'Times New Roman', serif;
  --font-body: 'Jost', 'Futura', sans-serif;
  --font-mono: 'Cormorant', serif;  /* repurposed: the italic deck face, not a mono */
  --scale-hero: clamp(2.8rem, 7.5vw, 6.5rem);
  --scale-h2: clamp(1.6rem, 3vw, 2.6rem);
  --scale-h3: 1.1875rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.75rem;

  --space-unit: 0.5rem;        /* but section padding runs 120-200px; see layout */
  --radius-interactive: 0;
  --radius-surface: 2px;       /* the faintest softening, like a cut card corner */
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.25, 0.1, 0.25, 1);  /* long, even, unhurried */
  --dur-fast: 200ms; --dur-base: 450ms; --dur-slow: 1200ms;
}
```

Note on `--font-mono`: this language has no data voice. The token is repurposed to carry Cormorant for italic deck copy so the required token set stays complete. Never render code or tabular data in it.

Palette variants (swap the full color group):

- **Bordeaux:** bg `#120B0C`, surface `#1D1114` (deep wine), ink `#EADFD3`, ink-soft `#93837D`, accent `#B0763F` (copper), accent-ink `#120B0C`, line `#2E1D20`. Warmer, more intimate; for hospitality and wine-adjacent briefs.
- **Vestibule:** bg `#0B0D0C`, surface `#131614` (green-black), ink `#E6E4DA`, ink-soft `#878C83`, accent `#A9B49B` (dry sage silver), accent-ink `#0B0D0C`, line `#232723`. Cooler and more austere; for private-bank and members-club briefs.

## Typography rules

- `@fontsource/marcellus` (400, the only weight it has). `@fontsource/cormorant` (300 italic, 400 italic). `@fontsource/jost` (300, 400, 500).
- Headlines: Marcellus, always. Two modes: sentence-case at `line-height: 1.08`, or ALL CAPS at `letter-spacing: 0.14em` and one size step smaller. Caps mode is for short lines only (5 words or fewer).
- Decks and pull-quotes: Cormorant 300 italic, 1.35rem to 1.6rem, `line-height: 1.4`. This is the only italic on the page and the only place Cormorant appears.
- Body: Jost 300 at `--scale-body`, `line-height: 1.7`, max measure 58ch. Emphasis via Jost 500, never bold 700, never italic body.
- Eyebrows: Jost 400, `--scale-small`, uppercase, `letter-spacing: 0.28em`, `--color-accent`. The widest tracking in the repo; it must read as engraved.
- Numerals in prices: Marcellus, one size step above body, with the currency symbol in `--color-ink-soft`.

## Layout system

- Single-column spine, max-width 1200px, but content blocks are narrow (520-680px) and placed OFF the center line: alternating 8% left / 8% right offsets section by section, so the page breathes asymmetrically down its whole length.
- Section padding: 120px minimum, 200px around the hero and final CTA. Emptiness is intentional and must never be filled.
- Characteristic moves: a lone hairline rule in `--color-accent`, 80-120px wide, centered above section eyebrows like a jeweler's mark; media presented as "cards on velvet" (image inside a `--color-surface` mat with 32-48px of matting); one oversized Marcellus numeral (e.g. "No. 3") ghosted at 8% opacity behind a content block.
- Grid violation options (pick one per page): hero headline set vertically down the left margin (writing-mode: vertical-rl) beside the composition; a media card overlapping the section boundary by exactly half its height; the final CTA block rotated 90deg reading bottom-to-top along the page edge.
- Density: never more than two content blocks share a viewport at 1280px height. If a section needs six items, it becomes a paged/pinned sequence, not a grid.

## Texture and background recipe

- Vignette lighting is the language's texture. Every section carries one radial pool: `background: radial-gradient(ellipse 90% 60% at 50% 0%, rgba(198,161,91,0.07) 0%, rgba(198,161,91,0.02) 35%, transparent 65%);` positioned per section (hero pools from top, CTA pools from center). Never more than one pool per section.
- Global grain: an SVG turbulence overlay on `<body>` via a fixed pseudo-element, `feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2"`, rendered at `opacity: 0.035`, `mix-blend-mode: overlay`. Grain keeps the blacks from banding and is mandatory.
- Photography duotone recipe (any photo must pass through this): the `<img>` gets `filter: grayscale(1) contrast(1.05) brightness(0.9);` and sits under a gradient veil pseudo-element `background: linear-gradient(160deg, rgba(198,161,91,0.28) 0%, rgba(13,11,8,0.55) 100%); mix-blend-mode: color;` plus a second pseudo-element `background: rgba(13,11,8,0.25); mix-blend-mode: multiply;`. Result: brass-and-black duotone. No untreated photography anywhere.
- Hairlines: 1px in `--color-line`; the accent hairline (see layout) is the only gold line, `height: 1px`, no glow, no gradient stroke.

## Component treatments

- **Nav:** transparent over the hero, no background, wordmark centered in Marcellus caps with 0.2em tracking, links split left and right of it in Jost small caps. On scroll it gains `background: rgba(13,11,8,0.85)` with `backdrop-filter: blur(8px)` and a bottom hairline. The primary CTA in nav is text-only with an accent underline, never a filled button.
- **Buttons:** primary is a thin-framed rectangle: 1px `--color-accent` border, transparent fill, ink label in Jost 400 uppercase, `letter-spacing: 0.18em`, generous padding (18px 44px). Hover: T21 fill sweep in `--color-accent` rising from the bottom edge over `--dur-base`, label transitions to `--color-accent-ink`; plus T20 magnetic pull (2px max, this language keeps it barely perceptible). Focus: the border doubles to 2px and the eyebrow-style accent rule appears 6px below the button, full width. Active: fill deepens 8% darker, no movement.
- **Links:** T22 underline draw in accent, 1px, drawn slowly (`--dur-base`); visited/hover states never change the text color, only the rule.
- **Cards/surfaces:** the velvet mat: `--color-surface`, `--radius-surface`, 1px `--color-line` border, inner padding 40px+. No shadows; separation comes from the surface step and the vignette. Hover (when interactive): the border transitions to `--color-accent` at 40% opacity and the mat's vignette brightens from 0.07 to 0.1 alpha.
- **Forms:** single-line underline inputs: transparent bg, 1px bottom rule in `--color-line`, ink text in Jost 300, label floated above in eyebrow style at 60% scale on focus/fill (T25). Focus: the rule draws to accent from left (scaleX). Placeholders in `--color-ink-soft` italic Cormorant.
- **Tables/lists:** avoid tables; this language itemizes. Lists render as spaced rows separated by hairlines, item title in Marcellus, detail in Jost, price/figure right-aligned. Row hover lifts the row's ink from `--color-ink-soft` to `--color-ink`.
- **Footer:** a quiet colophon: centered accent hairline, wordmark, one line of links in small caps, a Cormorant italic sign-off line ("By appointment only"), generous 160px padding. No link farm.

## Motion signature

- `--ease-signature: cubic-bezier(0.25, 0.1, 0.25, 1)`: a long even glide, like a dolly move. Nothing in this language ever overshoots, snaps, or bounces. If a motion feels efficient, slow it down.
- Entrance: T02 line-mask is canonical: hero eyebrow, then headline lines (110ms stagger), then deck, then CTA, total choreography 1200ms. The vignette pool fades in first (from black) so the light "comes up" before the type walks in. Alternative: T03 wipe-in on a hero media card, matting first, image after.
- Scroll: T10 role-based with this flavor: accent hairlines scaleX from center outward, headings mask up slowly, media cards wipe. T14 parallax allowed on vignette pools and ghost numerals only (0.92x factor), never on text or media. Rich section candidates: one T12 pinned sequence (a collection viewed piece by piece; a tasting menu course by course) with crossfades at `--dur-slow`.
- Micro: buttons as specced (T21 + T20); links T22; list-row ink lift; input rule draw (T25). Cursor stays native (a custom cursor is too loud for this room).
- Signature moves (pick one): **Ink spread** (T31): on primary CTA click, a `--color-accent` circle clips outward from the click point and the confirmation section arrives inside it; **Lamp up**: the page loads fully dark and the hero vignette brightens from 0 to full over 900ms before the T02 entrance begins (reduced-motion: skip straight to lit state); **Ghost numeral drift**: the oversized section numerals track scroll at 0.85x (T14) so they slide behind content like set pieces.

## Voice

- Few words, placed like objects. Sentences under 12 words. No exclamation marks, ever.
- Understatement outranks claim: name the fact and stop. The reader is assumed to be discerning.
- Second person is rare; the product speaks about itself and its craft, not about "you".
- No superlatives ("best", "finest") and no urgency ("now", "today"). Scarcity is stated as fact: "Twelve rooms." "One sitting each evening."
- Generic: "Premium analytics for modern finance teams." In this voice: "The numbers, prepared properly."
- Generic: "Book your unforgettable stay today!" In this voice: "Twelve rooms above the harbour. Reserved by letter or below."

## Hard don'ts

- Nearest slop neighbor: "generic dark mode with a gold serif". The difference is lighting and restraint: if you remove the vignette pools, the grain, and the offset spine, the page collapses into that template. Keep all three.
- Never more than one gold element per viewport region (one rule, or one framed button, or one eyebrow; not all three in the same view).
- No faux-marble, no foil textures, no gold gradients (`linear-gradient` gold-to-yellow is the tell of fake luxury). The accent is always flat `--color-accent`.
- No pure black `#000` and no pure white `#FFF` anywhere; both read as digital, not material.
- Never fill a primary button by default; the frame-then-sweep is the identity. A page of solid gold buttons is a casino.
- No overshoot, no springs, no motion under 200ms. Speed reads as cheap here.
- Do not crowd sections to shorten the page. This language is allowed to be long and quiet; the scroll is part of the experience.
- No stock-luxury photo cliches (champagne flutes, watch macro, marble desk flatlay), even duotoned. Prefer abstract material detail or typographic composition.
