# 04. Terra Workshop

> The design language of a field naturalist's workbook: unbleached paper, botanical plates, specimen labels, notes made outdoors by someone who knows what they are looking at. Nothing is machine-perfect; rules wobble a little, cards sit slightly askew under washi tape, illustrations are drawn in one confident line weight. The warmth is earned through material honesty, not through rounded corners and friendly gradients. It flatters services with hands (clinics, gardens, workshops, trades), honest goods, education, nonprofits, and any product whose promise is care rather than speed.

**Register:** light. **Density:** sparse (a workbook page with wide margins for notes; density lives in the marginalia, not the body). **Best for page types:** service, ecommerce, education, nonprofit, saas (agriculture, environment, health).

## Tokens

```css
:root {
  --color-bg: #EDE4D2;         /* unbleached paper */
  --color-surface: #F6F0E3;    /* fresh leaf of paper */
  --color-ink: #33291A;        /* walnut ink */
  --color-ink-soft: #7A6B52;
  --color-accent: #5C6B3B;     /* moss. Growth, actions, links. */
  --color-accent-ink: #F6F0E3;
  --color-accent-2: #B0532B;   /* clay. Warmth, highlights, annotations. This language runs two accents. */
  --color-line: #C8B999;       /* faded pencil rules */

  --font-display: 'Erode', Georgia, serif;
  --font-body: 'Atkinson Hyperlegible', Verdana, sans-serif;
  --font-mono: 'Courier Prime', monospace;   /* specimen labels, captions, figures */
  --scale-hero: clamp(2.8rem, 7.5vw, 6.5rem);
  --scale-h2: clamp(1.75rem, 3vw, 2.5rem);
  --scale-h3: 1.25rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 3px;   /* hand-cut, not machine-rounded */
  --radius-surface: 6px;
  --line-weight: 1px;          /* but prefer drawn SVG rules, see texture */

  --ease-signature: cubic-bezier(0.36, 0.64, 0.28, 0.99);  /* unhurried, organic settle */
  --dur-fast: 180ms; --dur-base: 420ms; --dur-slow: 1000ms;
}
```

Palette variants (swap the full color group):

- **Alpine:** cooler meadow: bg `#E8E9E0`, surface `#F3F4EC`, ink `#26301F`, ink-soft `#6D7861`, accent pine `#3E5C48`, accent-2 lichen gold `#A98A2F`, line `#C2C6B0`.
- **Kiln:** clay promoted to primary: bg `#EFDFD1`, surface `#F8ECE1`, ink `#38251C`, ink-soft `#8A6F5C`, accent `#A34A26`, accent-2 indigo dye `#3A4A6B`, line `#D3BCA6`. For ceramics, craft goods, warm services.

## Typography rules

- Display: **Erode** (Fontshare, free ITF license; self-host woff2 in `public/fonts/` with `@font-face`, `font-display: swap`), weights 500 and 600. Body: `@fontsource/atkinson-hyperlegible` 400 and 700. Labels: `@fontsource/courier-prime` 400.
- Headlines: Erode 600, `line-height: 1.08`, natural tracking, sentence case. Italic Erode for species-name asides ("for gardens that feed people").
- Body: Atkinson Hyperlegible 400, `line-height: 1.6`, measure 62-66ch. This face is built for legibility; let it be plain.
- Courier Prime is the labeling voice: figure captions ("Fig. 3b  root system, week six"), specimen tags ("No. 014 / collected June"), form values, dates, prices. Small labels run uppercase with `letter-spacing: 0.06em`.
- The two accents split duties in type: moss for interactive text and emphasis, clay for annotations and highlights. Never both inside one element.

## Layout system

- 12-column base, max-width 1360px, generous outer margins (7-9% of viewport). The signature composition is asymmetric: a 7-column body with a 3-4 column marginalia rail holding annotations, labels, and small drawings.
- Sections divide by hand-drawn rules (an inline SVG path 1200x8 with 2-3px of vertical wobble, stroke `--color-line`, 1.5px) or by torn paper edges: `clip-path: polygon()` with 14-20 irregular points varying 4-10px in depth, surface color shifting between `--color-bg` and `--color-surface`.
- Characteristic moves: a botanical line illustration bleeding across two sections; a specimen card pinned at `rotate(-2deg)` under a washi-tape strip; marginalia notes with a thin connector line pointing into the body content.
- Grid violation options (pick one per page): the hero illustration overflowing the text column into the margin rail; one annotation escaping into the outer page margin; a torn-edge band cutting a section boundary at a slight angle (0.5-1deg).
- Density: airy. Section padding 80-120px. But margins are never empty: the marginalia rail keeps them working.

## Texture and background recipe

- Paper grain, the base texture: inline SVG filter `feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2"` through `feColorMatrix` to alpha ~0.04, tiled as a data-URI on `<body>`. Both bg and surface receive it.
- Drawn rules: prefer wobbly SVG paths over CSS borders for every visible divider. Straight 1px borders are allowed inside tables and forms only.
- Botanical plates: single-weight (1.5px) line illustrations in `--color-ink`, drawn as inline SVG with named stroke paths (they animate; see motion). Subjects match the fictional product literally, never generic leaves.
- Washi tape: pseudo-elements 90x28px, `--color-accent-2` at 35% opacity, `rotate(3deg)`, straddling a card's top edge.
- Duotone treatment for any photographic asset: ink shadows, bg highlights (SVG feComponentTransfer or CSS `filter: grayscale(1) sepia(0.4) ...` recipe recorded per page). Raw photography never ships.

## Component treatments

- **Nav:** a workbook cover strip: wordmark in Erode 600, links in Atkinson with wobbly SVG underlines appearing on hover, CTA as the moss button. Sticky nav gains the paper-grain surface and a drawn bottom rule.
- **Buttons:** primary: moss bg, `--color-accent-ink` text, `--radius-interactive`, label in Atkinson 700. Hover: deepens to `#4C5A31` with T23 icon nudge (the arrow is a drawn stem). Active: `translateY(1px)`. Focus: 2px clay outline, offset 2px. Secondary: 1px ink border on transparent; hover fills `--color-surface`.
- **Links:** moss, underlined by a hand-drawn SVG squiggle (`background-image` data-URI, `background-repeat: repeat-x`, bottom); hover swaps the squiggle to clay (T22 flavored as redraw).
- **Cards/surfaces:** specimen cards: `--color-surface`, 1px `--color-line` border, washi-tape corner, Courier Prime tag row. Hover: lifts 2px with `box-shadow: 0 2px 10px rgba(51,41,26,0.10)` and the tape tilts 1deg further.
- **Forms:** field-notebook register. Labels in Courier Prime uppercase; inputs transparent with 1px dashed `--color-line` bottom border; focus: solid moss border and the label warms to clay. Checkboxes are drawn boxes whose check strokes itself in (SVG `stroke-dashoffset`, T25).
- **Tables:** harvest ledgers: hairline rows, Courier Prime figures, first column in Atkinson 700, row hover tints `--color-surface`.
- **Footer:** the end-papers: a deeper paper band (`#E2D6BE`), drawn divider on top, link columns under Courier Prime headers, colophon line ("Printed on unbleached paper. No. 014.").

## Motion signature

- `--ease-signature: cubic-bezier(0.36, 0.64, 0.28, 0.99)`: things settle like paper laid down, with the faintest final drift. No bounce, no snap.
- Entrance: T01 flavored as "settle": hero elements rise 12px while rotating from 0.6deg to 0, staggered 90ms; simultaneously the hero botanical plate draws itself (T11 technique run time-based: `stroke-dasharray`/`stroke-dashoffset` over 1200ms). Headline may use T02 with soft 4px blur clearing.
- Scroll: the signature family is scroll-drawn SVG strokes (T11): vines, rules, and diagram lines draw as the visitor scrolls (CSS `animation-timeline: view()` with IntersectionObserver fallback playing time-based). T03 wipes behave like page turns for media. T14 parallax allowed at 0.92x on illustration layers only, never text. T10 reveals: drawn rules sketch in, labels type nothing (they fade), cards settle with 0.5deg rotation decay.
- Micro: mandatory: squiggle-underline hover, button stem nudge, card lift + tape tilt, checkbox stroke, input label warm. Cursor stays native.
- Signature moves (pick one): **Field sketch**: the page's central illustration draws itself over one pinned scroll section (T12 + stroke draw), labels fading in as parts complete; **Pressed and labeled**: proof cards drop gently with rotation scatter (a calmer T33: 8px fall, 1-2deg settle) and their washi tape appears last; **Season turn**: on primary CTA click, a soft radial wash (T31 flavored) warms the section from moss to the Kiln palette for 600ms before settling.

## Voice

- Warm, concrete, unhurried. Written by someone with soil under their fingernails, edited by someone strict.
- Sensory nouns and worked verbs: "sown", "grafted", "fired", "stitched". Zero hype adjectives; care is shown through specificity.
- Field-note cadence for proof: "Sown March. Thinned April. Market by June."
- Numbers stay humble and exact: "31 beds restored last spring", never "1000s of happy customers".
- Generic: "Powerful analytics for modern teams." In this voice: "Know every bed, vine, and row by name."
- Generic: "Get started for free today!" In this voice: "Book a first visit. We bring the tools."

## Hard don'ts

- Nearest slop neighbor: the "eco startup template" (pure white, #4CAF50 green, leaf icons, rounded everything, stock forest photos). The difference is paper, drawn lines, and labels. If the grain and the Courier tags vanish, the page collapses into that template.
- No neon or saturated greens. Moss stays muted; check every accent tint against the palette.
- No leaf emoji, no icon-font foliage, no clip-art plants. Every illustration is bespoke single-weight line work.
- No stock nature photography. Duotone-treated, art-directed images only, and sparingly.
- Wobble is 2-3px maximum. More reads as a children's book, which is a different language.
- The two accents never appear inside the same element, and clay never becomes a button color (Kiln variant excepted, where duties swap).
- No pure white (#FFF) anywhere, including form fields and cards.
- Do not add rustic cliches: no burlap textures, no rope dividers, no "handwritten" script fonts. The naturalist is literate and precise.
