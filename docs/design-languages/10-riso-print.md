# 10. Riso Print

> The design language of a risograph studio's proof wall: two-ink overprints, misregistered layers, grain in everything, headlines shouting in Anton while Space Mono mutters corrections in the margins. It looks handmade because the machine that made it is charmingly imprecise, but underneath the chaos every scrap snaps to a grid. It feels like a gig poster you peeled off a wall because you wanted to keep it. It flatters products with a scene attached: studios, zines, festivals, streetwear, activism, anything that would rather be loved by some than ignored by all.

**Register:** light. **Density:** dense (poster-wall energy; the page is crowded on purpose and organized in secret). **Best for page types:** portfolio, event, education (creative), ecommerce (zines, streetwear, records), nonprofit (activism), mobile-app (social).

## Tokens

This language runs on an ink system: paper, black ink, and exactly two color inks. `--color-accent` is ink one; `--color-ink-2` is the required extension token for ink two.

```css
:root {
  --color-bg: #F4EDDE;         /* uncoated stock, slightly toothy */
  --color-surface: #F4EDDE;    /* riso has no elevation; "surface" = paper */
  --color-ink: #1A1A1A;        /* black ink, soft not #000 */
  --color-ink-soft: #55524A;
  --color-accent: #0078BF;     /* riso blue, ink one */
  --color-accent-ink: #F4EDDE;
  --color-ink-2: #FF48B0;      /* fluorescent pink, ink two (EXTENSION) */
  --color-line: #1A1A1A;       /* rules are printed black */

  --font-display: 'Anton', 'Impact', sans-serif;
  --font-body: 'Karla', 'Helvetica Neue', sans-serif;
  --font-mono: 'Space Mono', monospace;
  --scale-hero: clamp(3.4rem, 11vw, 9.5rem);
  --scale-h2: clamp(2rem, 4.5vw, 3.5rem);
  --scale-h3: 1.25rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;     /* cut paper has corners */
  --radius-surface: 0;
  --line-weight: 2px;          /* printed rules are chunky */

  --ease-signature: cubic-bezier(0.6, 0, 0.3, 1);  /* snappy: fast commit, quick stop */
  --dur-fast: 120ms; --dur-base: 260ms; --dur-slow: 650ms;
}
```

Overprint law: wherever the two inks overlap, they must darken like real ink: put the overlapping element in `mix-blend-mode: multiply`. Two-ink discipline: any single element uses at most two inks (black counts as an ink for this rule; paper does not).

Palette variants (swap both inks together, never singly):

- **Federal:** ink one `#2B4BD7` (blue), ink two `#FF4911` (red-orange). Civic-poster energy, good for nonprofit and event briefs.
- **Garden:** ink one `#00A95C` (green), ink two `#FF6C2F` (orange). Fresh and loud, good for education and ecommerce briefs.

## Typography rules

- `@fontsource/anton` (400, its only weight). `@fontsource/space-mono` (400, 400-italic, 700). `@fontsource/karla` (400, 500, 700).
- Headlines: Anton, uppercase, `letter-spacing: 0.01em`, `line-height: 0.92`, set HUGE. Anton is allowed to touch the viewport edges. Multi-line headlines may mix ink colors per line (one ink per line, never per word).
- Annotations: Space Mono 400, italic allowed, `--scale-small` to `--scale-body`. This is the margin voice: captions, arrows' labels, footnotes, stamps, image credits. Often rotated 90deg along edges.
- Body: Karla 400 (500 for leads, 700 for inline emphasis), `line-height: 1.55`, max measure 60ch. Body stays black ink; color inks are for display and artifacts.
- Numbers in Space Mono 700 wherever they matter (prices, dates, counts), often inside stamp or tag artifacts.
- Underline styling on display text uses thick printed rules: `text-decoration-thickness: 0.08em; text-underline-offset: 0.12em;`.

## Layout system

- The secret grid: 6 columns, max-width 1360px, 20px gutters. EVERYTHING snaps to it: every rotated scrap, sticker, and stamp has its bounding box aligned to column edges and to an 8px baseline. Rotation happens INSIDE the aligned box (transform on the child, not the placed wrapper). This is the mechanism that keeps chaos composed; without it the language collapses.
- Density: dense. Sections butt against each other with 2px black rules or torn-edge dividers, padding 48 to 80px. Empty space appears as deliberate "unprinted paper" blocks, one or two per page, never as default airiness.
- Characteristic moves: a giant Anton headline overprinting a halftone image; a column of Space Mono annotations running vertically up the page edge; cut-paper blocks in the two inks shingled like a poster wall; a price tag rotated 6deg pinned by a tape artifact; black-rule boxes packed with mono facts like a zine's back page.
- Rotation discipline: allowed rotations are -6, -3, -2, 2, 3, 6 degrees only, assigned so adjacent elements never share a rotation. Headlines rotate at most 2deg.
- Grid violation options (pick one per page): a headline word escaping the viewport edge (clipped mid-letter); one collage scrap crossing a section's black rule divider; a marquee strip (T16) running at 3deg through two sections' boundary.

## Texture and background recipe

- **Grain (mandatory, everywhere):** one fixed full-page overlay layer with inline SVG turbulence: `<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 0"/></filter>` rendered in a `<svg>` sized 300x300 used as a repeating background, opacity 0.05 on light areas; additionally, large ink-color fills get their own grain at opacity 0.12 with `mix-blend-mode: overlay` so flats look printed, not digital.
- **Misregistration:** structural, not just hover (see T34 for the motion version): display headlines and key icons carry a duplicate in the other ink offset 2 to 3px at 100% opacity underneath with `mix-blend-mode: multiply`. Implement via `text-shadow: 3px 2px 0 var(--color-ink-2)` for text or a duplicated absolutely-positioned SVG for shapes. At most three misregistered elements per viewport.
- **Halftone:** `background-image: radial-gradient(circle, var(--color-accent) 1.2px, transparent 1.3px); background-size: 7px 7px;` for tint blocks; for images, apply `filter: grayscale(1) contrast(1.15)` and overlay a halftone tint block in an ink color with multiply.
- **Cut paper:** blocks get rough edges via `clip-path: polygon()` with 8 to 12 points deviating up to 6px from the true rectangle. Never smooth blob curves; riso scraps are cut with scissors, not lava lamps.
- **Tape:** a 90x28px semi-opaque strip: `background: rgba(244,237,222,0.7); box-shadow: 0 1px 2px rgba(26,26,26,0.18); transform: rotate(-4deg);` with 2px torn ends via clip-path, placed over a scrap's corner.
- **Stamps:** circular or rounded-rect Space Mono text with a 2px ink border, slightly rotated, `mask` with the grain filter at 0.35 so the stamp prints imperfectly.
- **Torn divider:** section boundary as a 14px-tall SVG path of an irregular tear, filled with the next section's ink tint.

## Component treatments

- **Nav:** a printed strip: 2px black rules top and bottom, wordmark in Anton uppercase left, links in Space Mono 700 uppercase right, active link highlighted with a hand-drawn-looking ink circle (SVG ellipse, 2px stroke, slightly open at the join). Sticky, opaque paper background; on scroll a 3deg-rotated marquee tab may peek from under it.
- **Buttons:** cut-paper rectangles: ink-one fill, paper-color Anton or Space Mono 700 uppercase label, rough clip-path edges, misregistered duplicate in ink two offset 2px beneath. Hover: T34 (the offset jumps to 4px and swaps direction, `steps(2)`). Focus: 2px dashed outline in ink two at 3px offset. Active: the two layers stamp together (offset to 0) for one frame.
- **Links:** black ink with thick 2px underline; hover flips text to ink one and underline to ink two, instant (no tween).
- **Cards/surfaces:** paper scraps: rough-cut blocks with a 2px black rule OR an ink tint (halftone or flat + grain), pinned by a tape or stamp artifact. Hover: rotation eases from its assigned angle toward 0 (`--dur-fast`), like flattening the scrap to read it.
- **Forms:** zine mail-order coupon: fields as 2px black underlines on paper, Space Mono entered text, labels in Karla 700 uppercase small. Focus: the underline redraws in ink one at 3px (T25 flavor). The submit button is a stamp artifact that "inks" on click (scale 0.96, grain opacity bump). A dashed cut-here border with a scissors glyph frames the whole form.
- **Tables/lists:** back-page listings: 2px rules, Space Mono, alternating rows carry a 6% halftone tint in ink one. Prices and dates in ink two.
- **Footer:** the colophon block: dense mono type between heavy rules stating edition ("PRINTED IN AN EDITION OF 2,000"), fictional print date, inks used ("2-COLOR RISO: BLUE + FLUO PINK"), and links as a run-on mono index separated by slashes.

## Motion signature

- `--ease-signature: cubic-bezier(0.6, 0, 0.3, 1)`, but half of this language's motion refuses easing entirely: state changes prefer `steps(2)` or `steps(3)` flips, because print has no tweens. Smooth motion is rationed to entrances and scroll reveals; interactions snap.
- Entrance: **press pass**: layers arrive like print passes: first the black plate (structure, rules, body) fades in almost instantly (150ms), then ink one elements stamp in (opacity + 4px settle, `steps(3)`, staggered 80ms), then ink two misregistration layers land last with a 2px offset snap. Total under 1s. Alternative: T33 physics drop for sticker/scrap clusters (rotation scatter within the allowed angles).
- Scroll: T10 flavored: scraps rotate from 0 to their assigned angle as they enter (settling INTO chaos), rules draw scaleX, halftone blocks fade in with a brief `steps(4)` dither. Rich sections: one T16 marquee (keywords, tour dates, product names; 2px-ruled strip; may run at 3deg as the grid violation) and at most one T13 horizontal rail for galleries. No parallax; paper is flat.
- Micro: T34 overprint shift is the signature micro (hover swaps/exaggerates the misregistration offset, stepped); link ink-flips; card flattening; stamp buttons. T26 custom cursor: a 12px ink-one dot (`mix-blend-mode: multiply`) trailing the pointer by one frame, scaling to 28px with a 2px ink-two ring over interactive elements; pointer devices only, OS cursor remains visible (`cursor: crosshair` base).
- Signature moves (pick one): **T34 structural**: scrolling past the hero increases every misregistered element's offset from 2px to 5px and back, bound to scroll velocity (rAF, clamped), as if the drum slipped; **Edition counter**: a stamp artifact counts up to the edition number with `steps()` digit flips (T05 flavored as a numbering machine); **Peel**: the hero's top scrap peels off on first scroll (rotate + translate + shadow growing, 500ms) revealing the headline beneath.

## Voice

- Zine voice: first person plural, present tense, opinionated. "We print what we like."
- Annotations do the persuading: the body states facts, the Space Mono margins add the attitude ("(yes, really)", "EST. IN A GARAGE, STILL THERE").
- ALL CAPS is punctuation here, used for the shout lines; body copy stays lowercase-calm to compensate.
- Specifics over superlatives: edition sizes, dates, ink names, city names.
- Generic: "Join thousands of happy creators worldwide." In this voice: "2,143 members. 61 cities. One very tired photocopier."
- Generic: "Premium quality prints delivered fast." In this voice: "Printed Tuesday. Shipped Wednesday. Fading never."

## Hard don'ts

- Nearest slop neighbor: the **neobrutalism template** (black borders, hard offset shadows, default sans, yellow highlights). The operational differences: riso texture is GRAIN and OVERPRINT (multiply blends), not clean vector borders; shadows here are misregistered second-ink layers, never solid black box-shadows; edges are rough-cut clip-paths, not crisp rectangles; and the palette is two named inks on toothy paper, not arbitrary saturated fills on white. If the grain layer is missing, it has become neobrutalism.
- Never more than two color inks plus black and paper on one page. The third color is the language dying.
- Chaos never breaks the secret grid: every element's unrotated bounding box aligns to the 6-column grid and 8px baseline. Audit this before shipping.
- No gradients anywhere. Ink is flat; tints are halftone dots.
- No smooth blob shapes, no rounded corners, no soft drop shadows. Scissors, not splines.
- Misregistration is rationed: at most three misregistered elements per viewport, offsets 2 to 5px. At 10px it is a glitch effect from a different, worse language.
- Rotation only from the allowed set; a 15deg element reads as clip-art.
- Do not fake distressing with grunge texture images or "letterpress" Photoshop styles; every artifact is built from the recipes (SVG turbulence, clip-path, halftone gradients) so it stays crisp at every resolution.
