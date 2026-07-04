# 20. Acid Utility

> A rave flyer printed on a garment care label. The page is soot-dark and information-dense, ornamented only with the things utility actually produces: barcodes, batch codes, coordinates, care instructions, tape banners. Then one color arrives, an acid chartreuse that reads like a highlighter under UV light, and it carries every action on the page. The feeling is technical clothing for going out: everything load-tested, everything labeled, and underneath it a pulse. It flatters brands that live between fashion and function.

**Register:** dark. **Density:** dense (label-packed; whitespace exists inside tags and boxes, not around them). **Best for page types:** event (festivals, club nights), ecommerce (streetwear, technical apparel), portfolio, prelaunch (music, fashion drops), mobile-app (nightlife, culture).

## Tokens

```css
:root {
  --color-bg: #0C0C0C;         /* soot. Not pure black; it has ash in it. */
  --color-surface: #161616;    /* raised label blocks */
  --color-ink: #F2F2EF;
  --color-ink-soft: #8F8F88;
  --color-accent: #C8FF00;     /* acid. Yellow-green, fashion, never phosphor. */
  --color-accent-ink: #0C0C0C;
  --color-line: #2B2B28;
  --color-utility: #9EA3A8;    /* EXTENSION token: care-tag borders, label text */

  --font-display: 'Archivo Black', 'Arial Black', sans-serif;
  --font-body: 'DM Mono', monospace;
  --font-mono: 'DM Mono', monospace;
  --scale-hero: clamp(3rem, 11vw, 9rem);
  --scale-h2: clamp(1.6rem, 3.6vw, 2.8rem);
  --scale-h3: 1.125rem;
  --scale-body: 0.9375rem;
  --scale-small: 0.75rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;
  --radius-surface: 0;         /* tags are cut square. Nothing rounds. */
  --line-weight: 1px;

  --ease-signature: steps(3, end);   /* the language moves in frames, not curves */
  --dur-fast: 120ms; --dur-base: 240ms; --dur-slow: 700ms;
}
```

Palette variants:

- **Hazard Orange:** accent `#FF5F00`, accent-ink `#0C0C0C`, utility `#A8A29B`. For drops and events that want heat instead of acid. Everything else identical.
- **Daylight Proof:** the inversion for one page maximum per type: bg `#E8E8E3` (unbleached tag stock), surface `#F2F2EE`, ink `#111110`, ink-soft `#5E5E58`, accent `#B3E600` (acid darkened for AA on light), line `#C9C9C2`. Reads as the same garment photographed in daylight.

## Typography rules

- `@fontsource/archivo-black` (single 400 cut, it is already black). `@fontsource/dm-mono` (400, 500).
- Display: Archivo Black, uppercase, `letter-spacing: -0.02em`, `line-height: 0.9`. Set huge and cropped tight; headlines may touch container edges deliberately. One word per hero line where the brief allows.
- Body: DM Mono 400, `font-size: 0.9375rem`, `line-height: 1.7`, max measure 60ch, in `--color-ink`. Mono body is legal in this language ONLY at these settings; smaller or tighter fails review.
- Labels and codes: DM Mono 500, `--scale-small`, uppercase, `letter-spacing: 0.08em`, in `--color-utility`. Every section carries a batch code ("BATCH 20-04 / CUT 003").
- Acid is display-and-action only: headline fragments, CTAs, active states, one stat numeral. Acid body text is banned below 1.5rem.

## Layout system

- 6-column grid, max-width 1360px, 16px gutters. The grid is invisible; the LABELS are the structure. Every content block sits inside a bordered tag (1px `--color-line` or `--color-utility`) with a mono label at its top edge, like a stitched-in garment tag.
- Sections are separated by full-width tape banners (see textures) or by a 1px rule with a batch code sitting on it.
- Characteristic moves: a hero headline stacked in 2-3 cropped lines with a barcode block filling the leftover column; care-label boxes arranged in an off-kilter masonry that still aligns to the 6 columns; oversized arrow glyphs (SVG chevrons at 80px+) pointing to CTAs.
- Grid violation options (pick one per page): one tape banner running at exactly -3deg across a section boundary; the hero's final word breaking out of its tag border; a barcode block bleeding off the right viewport edge.
- Density rule: at least two-thirds of viewport area carries content or label ornament. Empty soot is allowed only around the hero headline.

## Texture and background recipe

- Base: flat `--color-bg`. No gradients as mood; gradients exist only inside the barcode recipe.
- **Barcode recipe:** `background: repeating-linear-gradient(90deg, var(--color-ink) 0 2px, transparent 2px 5px, var(--color-ink) 5px 6px, transparent 6px 11px, var(--color-ink) 11px 14px, transparent 14px 17px);` on a block 48-80px tall, with a DM Mono number row beneath (`letter-spacing: 0.3em`). Use 1-3 per page as structural ornament, never clickable.
- **Care-label block:** `border: 1px solid var(--color-utility); padding: 12px 16px;` containing 3-6 rows of DM Mono 500 `--scale-small` instructions ("DO NOT TUMBLE DRY" energy, rewritten for the product). One per page minimum; it is the language's signature content object.
- **Tape banner:** full-width strip, `background: var(--color-accent); color: var(--color-accent-ink);` DM Mono 500 uppercase repeated text with `&middot;` separators, 36-44px tall. Maximum two per page, one may be rotated -3deg.
- **Coordinates:** decorative geo strings ("51.5074N 0.1278W / DOOR 22:00") in `--color-utility` at section corners.
- No noise, no grain. This language is sharp; texture comes from information density.

## Component treatments

- **Nav:** a thin top strip on `--color-bg` with a 1px bottom rule; wordmark in Archivo Black uppercase small; links in DM Mono 500 uppercase; the primary CTA is a small acid tag (`background: var(----color-accent)`) that glitch-steps on hover (T39). Sticky; gains a barcode strip along its bottom edge when scrolled past the hero.
- **Buttons:** rectangles, zero radius. Primary: acid bg, soot text, DM Mono 500 uppercase with an index ("ENTER 001"). Hover: T39 glitch step (see motion), then settles with inverted colors (soot bg, acid text, 1px acid border). Active: 1-frame translate 2px right-down. Focus: 2px acid outline offset 2px.
- **Links:** DM Mono, underlined 1px at rest (utility grey), hover swaps underline to acid and prefixes a `>` glyph in one step.
- **Cards/surfaces:** care-label blocks (above). Hover: border switches to acid and the block's batch code inverts into a tiny acid tag, 1 step, no fade.
- **Forms:** boxed inputs with 1px utility borders, DM Mono entered text, labels as tag headers ON the border (background bg, negative margin). Focus: border to acid, no glow. Errors print as "ERR 04 / FIELD EMPTY" rows.
- **Tables:** real tables with 1px rules, DM Mono, row numbers as batch codes. Row hover: number flips to acid.
- **Footer:** the full garment tag: fiber-content style breakdown of the site (percentages of sections), coordinates, barcode, legal line in utility grey.

## Motion signature

- `--ease-signature: steps(3, end)`. Nothing in this language tweens smoothly except marquee translation. State changes happen in visible frames, like a flyer being re-pinned.
- Entrance: hero lines slam in via T01 rewritten as 3-step drops (opacity 0 to 1 in steps, translateY 24px to 0 in steps), 80ms stagger; the tape banner then wipes across in a single fast T03 pass (300ms, linear).
- Scroll signature A, **Flyer wall (T18):** capability or lineup sections run as a sticky stack; each incoming panel lands with a 1-frame rotation snap (from rotate(1.5deg) to 0 in steps(1)) and a 1-frame shadow pop, like a flyer slapped over the last one. Covered panels dim to 60% and scale to 0.97.
- Scroll signature B, **Counter charge (T05):** stat and countdown numerals tick up in DM Mono with steps() so digits flip rather than blur; the final frame flashes the numeral to acid once (single flash, well under 3Hz).
- Marquees (T16): two full-width mono marquees running opposite directions at different speeds (28s and 40s), content is codes and lineup names. Pause on hover, stop under reduced motion.
- Micro: T39 glitch step is the mandatory hover for buttons and nav CTA. Spec: 3 keyframes over 180ms, steps(3): frame 1 offsets the element -2px x with a `text-shadow: 2px 0 #FF2E4D, -2px 0 #35D0E0` RGB split; frame 2 offsets +1px x with the split reversed; frame 3 settles clean with inverted colors. Never applied to body text, never loops.
- Signature moves (pick one per page): **Flyer wall** (above); **Tape re-route:** on primary CTA click, the tape banner re-runs across the viewport carrying the confirmation text; **Batch reveal:** the hero headline prints line by line preceded by its batch code, like a label printer (T04 flavored, stepped, no cursor).
- Reduced motion: stacks render as plain stacked sections at final state, marquees freeze as static rows, counters print final values, glitch hovers become instant color inversion, tape banners render in place. The page must still read as designed: the labels and barcodes carry the aesthetic without any motion.

## Voice

- Short imperative lines in uppercase for display; sentence case mono for body. Punctuation is minimal; slashes replace commas in labels ("DOORS 22:00 / LAST ENTRY 01:00").
- Specifics are the style: batch numbers, times, coordinates, fabric-weight energy applied to whatever the product is.
- Generic: "Join us for an unforgettable night!" In this voice: "ROOM 2 OPENS 23:00. 450 CAPACITY. NO REENTRY."
- Generic: "Premium quality streetwear for everyone." In this voice: "310 GSM FLEECE. CUT 003. DYED IN SOOT."

## Hard don'ts

- Nearest slop neighbor 1: **Matrix/hacker green.** Acid `#C8FF00` is a yellow-green fashion color. If any element reads as "hacking" (phosphor `#00FF00`, cascading characters, terminal prompts), it failed. Prompts and cursors belong to language 03, never here.
- Nearest slop neighbor 2: **Y2K sticker chaos.** This language is utility-disciplined: every ornament is a real information pattern (barcode, care label, coordinate, batch code) and everything aligns to the tag grid. Random stickers, chrome hearts, and scattered rotation fail review.
- Strobing is banned. Nothing flashes more than once, nothing cycles faster than 3Hz, no rapid opacity loops. The rave is in the density, not in flicker.
- Acid never colors body text below AA contrast, and never becomes a background wash or gradient stop.
- No rounded corners, no soft shadows, no blur anywhere. Sharpness is the material.
- No grain or grunge textures, no distressed type. The garment is new.
- Never mix in a second accent; the Hazard Orange variant replaces acid, never joins it.
- Body text is always `--color-ink` on `--color-bg` or `--color-surface`; never acid, never grey below AA.
