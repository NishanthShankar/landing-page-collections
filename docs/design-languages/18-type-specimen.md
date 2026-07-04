# 18. Type Specimen

> The design language of a type foundry's specimen site: letters treated as objects worth staring at. A single glyph fills a third of the viewport like sculpture; the same sentence cascades down six sizes like a tested instrument; tables catalogue weights the way a jeweler catalogues stones. Everything else stands back. The page feels like a printed specimen book from a foundry that happens to be alive and interactive: confident, exact, quietly obsessive. It flatters makers whose product IS craft: studios, courses that teach making, design goods, anything sold to people who notice kerning.

**Register:** light. **Density:** sparse (scale does the work; the page alternates between monumental and catalogue-quiet). **Best for page types:** portfolio, education (creative), event, prelaunch, ecommerce (design goods).

## Tokens

```css
:root {
  --color-bg: #FBFAF8;         /* specimen paper */
  --color-surface: #F3F1EC;    /* catalogue panels, table zones */
  --color-ink: #101010;
  --color-ink-soft: #63615C;
  --color-accent: #0B7A3E;     /* forest. Green is ink here, never background. */
  --color-accent-ink: #FBFAF8;
  --color-line: #E0DDD5;

  --font-display: 'Instrument Serif', Georgia, serif;
  --font-body: 'Schibsted Grotesk', 'Helvetica Neue', sans-serif;
  --font-mono: unset;          /* this language has no mono; apparatus is small grotesk */
  --scale-hero: clamp(3.5rem, 11vw, 10rem);
  --scale-h2: clamp(1.8rem, 3.6vw, 3rem);
  --scale-h3: 1.25rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 2px;
  --radius-surface: 2px;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.2, 0.8, 0.25, 1);  /* set with a compositor's hand */
  --dur-fast: 130ms; --dur-base: 340ms; --dur-slow: 750ms;
}
```

Palette variants:

- **Proof Blue:** accent `#1D4ED0` swapped for forest, plus surface cooled to `#F0F1F0`. For tech-adjacent briefs.
- **Galley Black:** dark inversion, one page maximum per type: bg `#131312`, surface `#1C1C1A`, ink `#F2F0EA`, ink-soft `#8F8D86`, accent `#3FA96C`, line `#2C2C29`.

## Typography rules

- `@fontsource/instrument-serif` (400 roman and italic; the italic is a display voice, not an emphasis style). `@fontsource/schibsted-grotesk` (400, 500).
- Display: Instrument Serif 400, `line-height: 0.95`, `letter-spacing: -0.01em`. The italic appears LARGE: pull quotes, the hero's second line, one word inside a roman headline. Never italicize body text.
- Giant glyphs: single characters at `clamp(12rem, 30vw, 26rem)`, ink or outlined (1.5px stroke via `-webkit-text-stroke`, transparent fill), chosen to mean something for the page (an ampersand for partnership, a question mark for the FAQ, an asterisk for footnoted claims). One to three per page.
- Body and apparatus: Schibsted Grotesk 400 (500 for labels), `line-height: 1.6`, measure 64ch. Table and caption text at `--scale-small` with `letter-spacing: 0.02em`.
- Hanging punctuation on display quotes (`hanging-punctuation: first` where supported; manual negative text-indent fallback).
- Waterfall settings: the same sentence at 6 cascading sizes (spec: 2.8rem, 2.2rem, 1.7rem, 1.3rem, 1.05rem, 0.85rem), each row baseline-ruled, labeled at right with its size in Schibsted 500 small.

## Layout system

- 12-column grid, max-width 1360px, 28px gutters. Felt, not drawn, EXCEPT the baseline guides (see texture).
- The page alternates two modes: MONUMENT sections (one giant glyph or one huge setting, acres of paper, one caption) and CATALOGUE sections (dense specimen tables, waterfalls, ruled rows). Never blend the modes in one section.
- Characteristic moves: a giant outlined glyph behind (not under) a text block, offset so the text sits in its counter-space; a waterfall occupying a full column while prose annotates from the side; specimen tables with ruled rows listing weights/styles/sizes (repurposed for the product: plans, dates, materials); an oversized opening quotation mark hanging into the margin.
- Grid violation options (pick one per page): the hero glyph bleeding off the top-right of the viewport by 20%; a waterfall's largest row overflowing its column into the margin; the italic word of the headline swapping to a 6-degree rotation while its roman siblings stay set.
- Sparse rule: monument sections have exactly one focal object. Two monuments never share a viewport.

## Texture and background recipe

- Base: flat `--color-bg`.
- Baseline guides (the signature texture): horizontal rules every 4px of the root line grid, drawn at 3% ink opacity: `background-image: linear-gradient(rgba(16,16,16,0.03) 1px, transparent 1px); background-size: 100% 28px;` (28px = body line-height). Applied to CATALOGUE sections only, aligned so real baselines sit on guides. In MONUMENT sections the paper is bare.
- Outlined glyphs use `-webkit-text-stroke: 1.5px var(--color-ink)` with transparent fill; on the Galley Black variant, stroke lightens to ink at 60%.
- Specimen crop marks at catalogue section corners, 10px, 1px line.
- No gradients, no noise, no shadows. Ink on paper, ruled.

## Component treatments

- **Nav:** wordmark set in Instrument Serif roman, links in Schibsted 500 small caps spacing (`letter-spacing: 0.08em`), active link carries a small accent asterisk before it. Sticky with a 1px bottom line.
- **Buttons:** Primary: ink bg, paper text, Schibsted 500, `--radius-interactive: 2px`; hover swaps to accent bg (T21 fill sweep from the left edge, 260ms). Focus: 2px accent outline, 3px offset. Secondary: 1px ink border; hover fills ink.
- **Links:** T22 underline draw, 1px ink; already-visited styling omitted. Footnote links are superscript asterisks in accent.
- **Cards/surfaces:** surface bg with 1px line and crop-mark corners; hover on linked cards nudges the crop marks outward 2px (`--dur-fast`).
- **Forms:** underline inputs on the baseline grid, labels above in Schibsted 500 small; focus draws the underline to 2px accent left-to-right (T25). Error notes are italic Instrument Serif, small, in accent's red-shifted sibling `#B03A2E`.
- **Tables:** the native element: ruled rows, first column Schibsted 500, figures right-aligned, a specimen-style sample column where fitting (e.g. a plan name typeset in display).
- **Footer:** colophon in catalogue mode: "Set in Instrument Serif and Schibsted Grotesk. 28px baseline. Printed nowhere." with ruled link rows.

## Motion signature

- `--ease-signature: cubic-bezier(0.2, 0.8, 0.25, 1)`: brisk placement, no wobble, like type being set.
- Entrance: T02 line-mask on the hero setting while the hero glyph fades from 0 to full at 96% scale to 100% (no slide; monuments do not travel). Caption and apparatus follow via T01, 70ms stagger.
- Scroll (two signatures minimum per page):
  1. **Glyph slow-rotate** (T11): each giant glyph rotates from -4deg to 0deg (or 0 to 4deg) across its section's scroll range, scrubbed. Native `animation-timeline: view()` with observer fallback (fallback: settle to 0deg on entry, 700ms).
  2. **Waterfall reveal**: cascade rows rise 12px and fade in stepped sequence, 60ms apart, largest first, when the waterfall enters (T10 flavored; the stagger direction is the craft).
  - Catalogue tables reveal row-by-row (40ms stagger, opacity only). Headings mask (T02, triggered).
- Micro: T22 underlines; button fill sweeps; crop-mark nudges; footnote asterisks rotate 90deg on hover (`--dur-fast`).
- Interactive signature (mandatory once per page): **Try the weight** (T17): one designated headline's `font-variation-settings 'wght'` follows pointer x-position across its bounding box, mapped 300 to 700, rAF-throttled, snapping back to 400 on pointerleave over 300ms. Note: Instrument Serif has no weight axis; this moment is set in Schibsted Grotesk's variable range, labeled like a specimen control ("wght 300 · 700"). Touch devices: the same headline cycles the range once when it enters the viewport, then rests.
- Signature moves (choose one more if the brief allows): **Counter-space reveal** (a text block masked to appear only inside a giant glyph's counters, completing on scroll); **Asterisk trail** (the footnote asterisk stamps a rotated copy at each section it annotates, connected on the final section).
- Reduced motion: glyphs at 0deg, waterfalls and tables fully visible, weight-play headline fixed at 400 with its range label static, masks off.

## Voice

- Compositor's confidence: short, exact, slightly dry. Wit lives in footnotes and captions, not headlines.
- Craft vocabulary allowed and encouraged: set, cut, proof, galley, measure. Never explained.
- Headlines are settings, not slogans; they should survive being looked at for ten seconds.
- Generic: "Design that makes an impact." In this voice: "Twelve projects, set solid."
- Generic: "Join our design course today!" In this voice: "Eight weeks. One typeface of your own at the end."

## Hard don'ts

- Nearest slop neighbor: "generic minimal serif template" (a Playfair headline, grey body, lots of white). The difference is scale violence (30vw glyphs), specimen apparatus (waterfalls, tables, baseline guides, crop marks), and the italic used as an instrument. If none of those are present, the page has left the language.
- Never more than one typeface pair. No third font, no mono, no script.
- Green is ink: headlines, asterisks, fills on hover. Never a background wash, never a tint block.
- No decorative blur, no shadows, no gradients. Depth is scale, not atmosphere.
- Giant glyphs are typographic characters from the display face, never clip-art letterforms or SVG lettering.
- The weight-play moment appears exactly once; two makes it a gimmick.
- Do not center body prose. Monument captions may center; paragraphs never.
- No lorem-flavored specimen sentences ("The quick brown fox"); waterfall sentences must be product copy that rewards rereading.
