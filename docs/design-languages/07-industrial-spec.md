# 07. Industrial Spec

> The design language of an engineering datasheet that someone went at with a safety-orange highlighter. DIN-flavored condensed capitals, dimension lines with real measurements, part numbers on everything, load ratings stated plainly. The page reads like documentation for a machine you can trust with your fingers. It flatters products that are bought on capability and tolerances: hardware, logistics, manufacturing software, trades, anything that ships on a pallet.

**Register:** mixed (bone-light base with graphite contrast panels). **Density:** dense (information-packed, ruled, labeled). **Best for page types:** hardware, saas (logistics, manufacturing), service (trades), event (expos).

## Tokens

```css
:root {
  --color-bg: #E9E7E2;         /* bone. Shop-floor paper, not white. */
  --color-surface: #F4F3EF;
  --color-ink: #1D2024;
  --color-ink-soft: #5B6066;
  --color-accent: #FF6A13;     /* safety orange. Functional, not decorative. */
  --color-accent-ink: #1D2024;
  --color-line: #B9B6AE;

  --font-display: 'Saira Condensed', 'Arial Narrow', sans-serif;
  --font-body: 'Barlow', 'Helvetica', sans-serif;
  --font-mono: 'Red Hat Mono', monospace;
  --scale-hero: clamp(3.4rem, 10vw, 9rem);   /* condensed faces earn bigger sizes */
  --scale-h2: clamp(2rem, 4.5vw, 3.6rem);
  --scale-h3: 1.25rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;
  --radius-surface: 0;
  --line-weight: 1px;          /* hairlines; structural borders may use 2px */

  --ease-signature: cubic-bezier(0.2, 0, 0.1, 1);  /* actuated: hard start, damped stop */
  --dur-fast: 130ms; --dur-base: 300ms; --dur-slow: 650ms;
}
```

Panel token (this language adds one; declare it with the color group):

```css
--color-panel: #24272C;        /* graphite. Dark contrast sections. */
--color-panel-ink: #E9E7E2;
--color-hazard: #F5C518;       /* hazard yellow. Tape recipe only, max once per page. */
```

Palette variants (swap the full color group):

- **Night Shift:** inverted emphasis: bg `#24272C`, surface `#2B2F35`, ink `#E9E7E2`, ink-soft `#9AA0A6`, accent stays `#FF6A13`, line `#3E434A`, panel becomes bone `#E9E7E2` (light sections carry the contrast). For security, energy, and 24/7-operations briefs.
- **Depot Blue:** bg `#E6E9EC`, surface `#F2F4F6`, ink `#161B22`, ink-soft `#4F5B66`, accent signal blue `#0B5FFF`, panel `#1B2430`, hazard stays `#F5C518`. For marine, aviation, and cold-chain briefs where orange reads wrong.

## Typography rules

- `@fontsource/saira-condensed` (600, 700). `@fontsource/allerta-stencil` (400, the stencil stamp face). `@fontsource/barlow` (400, 500). `@fontsource/red-hat-mono` (400, 500).
- Headlines: Saira Condensed 700, UPPERCASE, `letter-spacing: 0.01em`, `line-height: 0.92`. Condensed caps want size; err large.
- Stencil (Allerta Stencil) is a stamp, not a headline face: section stamps ("SPEC 03", "TESTED", "IN STOCK"), max one stamp per section, always uppercase, always small (`--scale-small` to `--scale-h3`), often rotated -2deg with a 1px border box like an inspection mark.
- Body: Barlow 400, `line-height: 1.55`, max measure 66ch. Barlow 500 for emphasis.
- Mono is mandatory for: part numbers ("REF 04-A"), tolerances ("+/- 0.05 mm"), capacities, dimensions on dimension lines, table figures, timestamps. `font-feature-settings: 'tnum' 1` wherever numbers stack.
- Every section header row carries: mono index left ("03/07"), Saira Condensed title center-left, stencil stamp right (optional).

## Layout system

- 12-column grid, max-width 1440px, 20px gutters, visible only where functional (spec tables, diagram zones). Unlike Swiss Ledger, the grid is implied; the LABELS are the visible structure.
- Rhythm: bone sections alternate with graphite `--color-panel` sections (at least one, at most three panels per page). Panels carry the heaviest content: spec tables, the exploded diagram, proof.
- Characteristic moves: dimension lines bracketing real elements (a hero product image measured "412 mm" with actual arrowed lines); part-number tags pinned to component corners (mono, 1px border, bg surface); crosshair registration marks at panel corners; a rivet row (4px filled circles, 24px apart) along panel tops.
- Dimension line recipe (inline SVG or CSS): 1px line in `--color-ink-soft` with 6px perpendicular end-ticks and a centered mono label on a `--color-bg` chip; arrowheads as 5px triangles. Used to measure REAL layout dimensions or product dimensions; a dimension line pointing at nothing is forbidden.
- Grid-paper recipe for diagram zones: `background-image: linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px); background-size: 32px 32px;` at 35% opacity, only inside bordered diagram containers.
- Hazard tape recipe (the single permitted use of `--color-hazard`): `background: repeating-linear-gradient(45deg, var(--color-hazard) 0 16px, var(--color-ink) 16px 32px);` as an 8px-tall strip, used once: top of the primary CTA section, or edging one critical stat. Never text on it.
- Grid violation options (pick one per page): the hero product/diagram bleeding across the bone-to-graphite panel boundary; one spec table column extending into the margin with its part numbers hanging outside the content width; a vertical mono label rail ("UNIT 04 / BATCH 22") running the full page height along one edge.
- Density: packed but ruled. Related data sits in bordered cells; whitespace is 24-48px, section padding 72-96px.

## Texture and background recipe

- Base: flat bone; panels flat graphite. No gradients except the hazard tape.
- Texture is notation: dimension lines, part tags, crosshairs, rivets, grid-paper zones, stencil stamps. A section with none of these is off-language.
- Allowed paper tooth on bone sections: SVG `feTurbulence baseFrequency="0.8"` overlay at `opacity: 0.02` (half the noir grain; barely there).
- Diagrams are line art: 1.5px strokes in ink (bone sections) or panel-ink (graphite sections), orange reserved for the ONE highlighted component or path per diagram.

## Component treatments

- **Nav:** a spec header, not a menu bar: top hairline carries mono metadata left ("DOC LP-07 / REV C") and right (date or fictional cert "ISO 9001"); below it the wordmark in Saira Condensed 700 caps, links as mono uppercase tabs with 1px separators, primary CTA as an orange block button flush right. Sticky: the metadata hairline row hides, the tab row stays, gains bottom 2px ink border.
- **Buttons:** rectangles, zero radius. Primary: `--color-accent` fill, ink label in Saira Condensed 600 uppercase with `letter-spacing: 0.06em`, 2px ink border (the outline makes it a control, not a sticker). Hover: T21 fill sweep to ink with label flipping to bone, `--dur-fast`. Press: `steps(2)` darkening, translate 1px down. Focus: 2px dashed ink outline offset 3px (reads as a technical selection box). Secondary: transparent, 2px ink border, mono label; hover fills surface.
- **Links:** mono, underlined by default (1px), hover swaps to a 2px `--color-accent` underline with zero transition delay; external links suffixed with mono "->".
- **Cards/surfaces:** bordered cells: 1px `--color-line`, zero radius, surface bg, a part-number tag in the top-right corner. Hover (interactive): border to ink and the part tag flips to accent bg. No shadows anywhere.
- **Forms:** inputs as data fields: surface bg, 1px ink border, zero radius, mono entered text, label as mono uppercase chip overlapping the top border. Focus: border 2px accent (T25, instant, no glow). Validation in mono: "CHECK PASS" / "FAULT: EMPTY FIELD".
- **Tables:** first-class citizens. Real `<table>`, shared 1px borders, mono figures right-aligned, header row in Saira Condensed 600 caps on ink bg with bone text, zebra via surface tint. One column may be orange-highlighted (the comparison winner or the featured tier).
- **Footer:** the title block of a technical drawing: a bordered multi-cell grid with wordmark, mono metadata (fictional drawing number, scale "1:1", revision, date), link columns under stencil-stamped headers, and the rivet row along the top edge.

## Motion signature

- `--ease-signature: cubic-bezier(0.2, 0, 0.1, 1)`: actuated movement, like a solenoid: instant engagement, firm damped stop. State changes may also use `steps(2)` or `steps(3)` for a mechanical feel (indicator lamps, tab switches). Nothing floats, nothing drifts, nothing bounces.
- Entrance: T01 flavored as assembly: hero elements translate in from 20px with the actuated ease, 70ms stagger, while dimension lines draw (scaleX from their end-ticks) AFTER their measured element lands. The stencil stamp arrives last: scales from 1.15 to 1 with a 2-frame opacity step, like a stamp hitting the sheet.
- Scroll: T10 role-based: rules and dimension lines draw, mono counters T05 tick with unit suffixes ("kg", "mm", "units/hr"), headings slide in condensed-fast, diagrams stroke-draw (SVG dashoffset). Rich section candidates: T12 pinned exploded diagram (T32: the machine separates into labeled layers, each layer's part tag appearing as it detaches) or a T11 scrubbed route/process diagram. T15 progress artifacts mandatory: a mono section ticker ("03/07") fixed in a margin or the nav. T16 spec marquee allowed once (part numbers, capacities, cert codes on a ruled band).
- Micro: buttons as specced (sweep + stepped press); links' instant underline swap; table row hover lifts zebra tint; input borders snap to accent; toggle switches move in `steps(3)` like a breaker. Indicator dots (online/stock states) blink at most once per 2s.
- Signature moves (pick one): **Exploded view** (T32) as the pinned centerpiece; **Stamp of approval**: on primary CTA click, an Allerta Stencil "LOGGED" stamp scales onto the form area with the 2-frame step and a 1deg rotation; **Line check**: as each section enters, its dimension lines draw and their mono measurements count up (T05) from 0 to the true pixel width they measure, then swap to the product measurement.
- Reduced motion: all draws render complete, counters show final values, the exploded view shows the fully-separated labeled state.

## Voice

- Datasheet declaratives. Capability, number, condition: "Lifts 240 kg. Rated for 10,000 cycles. IP67."
- Spec first, benefit second, in that order: the reader translates numbers into trust themselves.
- Mono voice for facts, body voice for context. Never adjectives where a number exists: not "heavy-duty", but "12-gauge steel".
- No urgency theatre. Availability is stated like inventory: "Ships in 4 days from Rotterdam."
- Generic: "Built to last, designed for professionals." In this voice: "Tested to 10,000 open-close cycles. Warrantied for 8 years."
- Generic: "Revolutionize your warehouse operations." In this voice: "Pick errors down 34% in the first quarter. Method below."

## Hard don'ts

- Nearest slop neighbor: "Y2K industrial grunge template" (rust textures, distressed stencils, fake warning dialogs, barcode clip-art). This language is a CLEAN datasheet: crisp lines, flat color, real measurements. If it looks weathered, it is wrong.
- No rust, grunge overlays, or distressed type. Stencil is printed, not spray-painted.
- No fake UI chrome (alert boxes, terminal windows); that belongs to 03-terminal-phosphor.
- Orange never becomes a background wash or a gradient; it highlights one action, one diagram component, one table column. If orange exceeds ~5% of a viewport, cut it back.
- Hazard tape once per page, 8px tall, never as a text background, never repeated as a rhythm device.
- Dimension lines must measure something true; decorative dimensioning is the fastest way to fake this language and reviewers check it.
- No rounded corners, no soft shadows, no glassmorphism panels on graphite.
- Do not let density collapse into clutter: every element sits in a ruled cell or carries a label. Unlabeled floating elements are off-language.
