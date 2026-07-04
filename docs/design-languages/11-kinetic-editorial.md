# 11. Kinetic Editorial

> The design language of type that refuses to sit still. There is no imagery here: the headline is the hero, the paragraph is the layout, the punctuation is the decoration. What makes it alive is the variable axis: headlines physically widen as the reader scrolls, words gain weight under the cursor, and section dividers are sentences in motion. Underneath the kinetics runs a strict editorial grid, because type can only afford to move when its home is absolutely fixed. It flatters products with a strong verbal identity: opinionated tools, publications, studios, anything whose pitch survives being said out loud in twelve words.

**Register:** light. **Density:** medium (dense type blocks separated by decisive air; never floaty). **Best for page types:** saas, portfolio, event, prelaunch, education.

## Tokens

```css
:root {
  --color-bg: #F1F0EC;         /* bone, warmer than white */
  --color-surface: #FAF9F6;    /* barely-raised panels, used rarely */
  --color-ink: #0E0E0C;
  --color-ink-soft: #5F5E58;
  --color-accent: #2E22EE;     /* ultramarine. Ink pretending to be electricity. */
  --color-accent-ink: #F1F0EC;
  --color-line: #D6D4CC;

  --font-display: 'Anybody Variable', 'Archivo Black', sans-serif;
  --font-body: 'Public Sans', 'Helvetica Neue', sans-serif;
  --font-mono: unset;          /* this language has no mono voice */
  --scale-hero: clamp(4rem, 13vw, 12rem);
  --scale-h2: clamp(2.2rem, 5vw, 4.5rem);
  --scale-h3: 1.375rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;
  --radius-surface: 0;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.65, 0, 0.35, 1);  /* symmetric power: type arrives and leaves with authority */
  --dur-fast: 150ms; --dur-base: 350ms; --dur-slow: 800ms;
}
```

Palette variants (swap the full color group):

- **Signal:** bg `#EFEFEF` (neutral gallery grey), ink `#0B0B0B`, ink-soft `#5A5A5A`, accent `#E8320C` (vermilion), accent-ink `#EFEFEF`, line `#D2D2D2`. Hotter, event-flavored.
- **Reversal:** dark inversion for one page per type maximum: bg `#101010`, surface `#181816`, ink `#F1F0EC`, ink-soft `#98968E`, accent `#B7FF2E` (chartreuse, used only as ink on interactive elements, never as a wash), line `#2C2C28`.

## Typography rules

- `@fontsource-variable/anybody` (the variable file carries wdth 50 to 150 and wght 100 to 900; both axes are load-bearing here). `@fontsource/public-sans` (400, 500).
- Headlines: Anybody, base state `font-variation-settings: 'wdth' 80, 'wght' 700`, uppercase, `line-height: 0.88`, `letter-spacing: -0.01em`. The hero renders at `--scale-hero` and is expected to fill the viewport width at its widest scrubbed state.
- The wdth axis is reserved for motion (see Motion signature). Never bake two different static widths into one composition: a headline is one width at rest, and only movement changes it.
- Body: Public Sans 400, `line-height: 1.6`, max measure 64ch. Body text NEVER animates, never changes weight on hover, never moves. The stillness of the body is what makes the display kinetics read.
- Oversized punctuation as graphic elements: a 20vw comma, bracket, or asterisk in `--color-line` (or accent at 12% opacity) placed behind or beside a section heading. One per page maximum, drawn as text, not SVG.
- Eyebrows: Public Sans 500, uppercase, `letter-spacing: 0.14em`, `--scale-small`.

## Layout system

- 12-column grid, max-width 1520px, 24px gutters. The grid is invisible but absolute: kinetic type needs a rigid home, so every text block's left edge sits on a column line with no exceptions.
- Sections are separated by full-width marquee dividers (T16): a single sentence in Anybody uppercase at `--scale-h3`, looping, acting as both ornament and section label.
- Characteristic moves: a hero that is nothing but one sentence at 12vw; a two-column spread where the left column is a single word set vertically; capability sections as a sticky stack (T18) of full-width typographic posters; a statement paragraph at `--scale-h2` doing the job a hero image would do elsewhere.
- Grid violation options (pick one per page): the hero's final word breaking the right margin by half a glyph; a marquee divider running at a 2deg cant across the section seam; the oversized punctuation mark overlapping the headline by 30%.
- Density: type blocks are packed tight internally (headline, deck, CTA within 24px rhythm), separated by 120 to 160px of empty bone. Contrast of density IS the composition.

## Texture and background recipe

- Base: flat `--color-bg`. No gradients, no grain, no patterns. The texture of this language is letterforms.
- Text-as-texture recipe: a background layer of the product's one-line claim repeated in Anybody `'wdth' 50, 'wght' 200` at `--scale-h3`, `--color-line`, 8 rows, clipped to the section, `user-select: none`, `aria-hidden`. Use at most once per page, behind a proof or final CTA section.
- Rules: 1px `--color-line` horizontal rules above eyebrows, full column width. The accent never appears as a rule.
- The accent appears only as: interactive ink (links, buttons), ONE headline word per viewport, and the scrub progress indicator.

## Component treatments

- **Nav:** wordmark left in Anybody `'wdth' 110, 'wght' 800`, links right in Public Sans 500 small caps. Active link: ultramarine with a 2px underline. On scroll the nav's bottom rule appears and the wordmark scrubs from wdth 110 to 80 over the first 200px of scroll (the nav itself teaches the language). Reduced motion: wordmark stays at 80.
- **Buttons:** rectangles, no radius. Primary: accent bg, bone text, Anybody `'wdth' 90, 'wght' 700` uppercase label. Hover: label scrubs to `'wdth' 120` over `--dur-base` (the button gets louder, not bigger; the box does not change size, so reserve horizontal padding for the widest state). Focus: 2px offset accent outline. Active: wdth snaps to 70 for 80ms.
- **Links:** T22 underline draw in accent, 2px thickness. On hover the link word also scrubs `'wght' 400` to `700` at `--dur-fast` (body links excepted: body text never animates, so body links get underline-draw only).
- **Cards/surfaces:** avoided. Where a panel is unavoidable (pricing), `--color-surface` with a 1px `--color-line` border, no radius, no shadow.
- **Forms:** underline inputs, 2px ink rule, Public Sans. Focus: rule to accent and the field label scrubs from wght 400 to 600. Errors in accent, plain words, no icons.
- **Footer:** a full-viewport-width sentence in Anybody at `--scale-h2` ("Say the thing. Ship the thing.") above a plain Public Sans link index. The footer sentence is the page's last kinetic moment: it scrubs wdth 60 to 100 as it enters (T17, view-timeline).

## Motion signature

- `--ease-signature: cubic-bezier(0.65, 0, 0.35, 1)`: symmetric, decisive, no lag at either end. Weight and width changes read as intent, not decoration.
- **The law: T17 variable axis scrub.** The hero headline's `'wdth'` is bound to scroll progress: 80 at rest, 150 when the hero's bottom reaches the viewport center. Implementation: `@supports (animation-timeline: view())` uses a CSS keyframe animation on `font-variation-settings` with `animation-timeline: view()`; the fallback binds scroll progress in a rAF loop throttled to one read per frame, writing `font-variation-settings` only when the rounded axis value changes by >= 1 (this is what keeps reflow cost sane). The scrubbed element is a single line, `contain: layout` on its wrapper, nothing below it depends on its width. Reduced motion: the headline renders statically at `'wdth' 100` and never scrubs.
- Entrance: T02 line-mask on the hero (lines rise staggered 90ms), then the scrub takes over. No other element animates on load. Reduced motion: lines render in place.
- Scroll: T18 sticky stack for the capabilities section (each poster-panel pins, the covered panel scales to 0.96 and its headline scrubs down to wdth 60 as it is buried). One T16 marquee divider between major sections, `linear`, 28s, pause on hover. Reduced motion: stack becomes plain stacked sections at full scale; marquees render as static centered sentences.
- Micro: button wdth-louden hover, link weight-gain hover, T22 underline draws, nav wordmark scrub. All micro-kinetics are single-axis and under 350ms.
- Signature moves (pick one): **Full-bleed scrub hero** (the law, above); **Weight cascade**: a manifesto paragraph at `--scale-h2` whose words gain weight one by one (wght 300 to 700) as the paragraph crosses the viewport, scrubbed, left to right, top to bottom (reduced motion: renders at 500 throughout); **Compression footer**: the footer sentence enters at wdth 150 and compresses to 80 as the page bottoms out, like the page exhaling (reduced motion: static at 100).

## Voice

- Declarative, present tense, no hedging. The type is loud so the words must be earned: cut every adjective that a number could replace.
- Headlines are short enough to survive 12vw: 2 to 6 words. If it needs seven, it is a deck, not a headline.
- One accent word per headline maximum, and it must be the verb or the number, never a brand name.
- Generic: "Powerful analytics for modern teams." In this voice: "READ YOUR NUMBERS LIKE HEADLINES."
- Generic: "Join thousands of happy customers today!" In this voice: "4,208 TEAMS. ONE HABIT."

## Hard don'ts

- Nearest slop neighbor: the awwwards-bait template with Lenis smooth scrolling, a percentage preloader, and split-text on everything. This language NEVER smooth-scrolls, never shows a preloader, and never animates body text. Native scroll, instant first paint, kinetics reserved for display type.
- Never scrub two different elements in the same viewport. One kinetic focal point at a time.
- Never animate letter-spacing or font-size as a substitute for the variable axis; if the variable font fails to load, the fallback face renders statically (spec `font-display: swap` with an Archivo Black fallback and no kinetics).
- No imagery. The moment a photograph or illustration enters, the type loses its job. Screenshots are allowed only inside the sticky-stack posters, duotoned to ink + bone.
- No second accent. The Reversal variant's chartreuse replaces ultramarine, never joins it.
- Body text is sacred ground: no weight changes, no movement, no accent color inside paragraphs except links.
- Do not center headlines. Kinetic type is flush-left on the grid; the marquee dividers are the only full-width centered moments.
