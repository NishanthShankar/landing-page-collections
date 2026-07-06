# 21. Soft Inflate

> Every surface on the page looks gently pumped with air: matte, dimensional, and pleasant to press. Not glassy, not clay-rendered, not embossed plastic; think a well-made inflatable pool toy photographed in soft daylight. Type is round and generous, corners are deep, and the one hot color (bubblegum) is reserved for the thing you are supposed to press. The page feels like it would squeak politely if you squeezed it. It flatters products that sell comfort, care, softness, or friendliness without infantilizing the visitor.

**Register:** light. **Density:** sparse-to-medium (inflated objects need air around them; never more than three inflated surfaces per viewport). **Best for page types:** mobile-app (wellness, social), education (kids, hobby), ecommerce (beauty, comfort goods), saas (consumer), nonprofit (community).

## Tokens

```css
:root {
  --color-bg: #F0F4F5;         /* cool mist, one degree blue of white */
  --color-surface: #FFFFFF;
  --color-ink: #3A3A44;        /* soft graphite, never pure black */
  --color-ink-soft: #7C7C88;
  --color-accent: #FF7AB6;     /* bubblegum. The only pressable color. */
  --color-accent-deep: #E84D93; /* bubblegum for surfaces carrying white text: #FF7AB6 with white is 2.4:1 and fails AA large-text; the deep cut is 3.6:1. Buttons and filled pills use deep; rings, shapes, and outlines use the bright cut. */
  --color-accent-ink: #FFFFFF;
  --color-line: #E2E8EA;
  --color-sky: #6FC7E1;        /* EXTENSION: shapes and illustration only */
  --color-butter: #FFD97A;     /* EXTENSION: shapes and illustration only */

  --font-display: 'Baloo 2', 'Trebuchet MS', sans-serif;
  --font-body: 'Baloo 2', 'Trebuchet MS', sans-serif;
  --font-mono: unset;          /* this language has no data voice */
  --scale-hero: clamp(2.8rem, 8vw, 6.5rem);
  --scale-h2: clamp(1.7rem, 3.4vw, 2.6rem);
  --scale-h3: 1.25rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 999px; /* pills, always */
  --radius-surface: 28px;
  --line-weight: 1.5px;

  --ease-signature: cubic-bezier(0.34, 1.35, 0.5, 1);  /* one soft overshoot, then rest */
  --dur-fast: 160ms; --dur-base: 340ms; --dur-slow: 750ms;
}
```

Palette variants:

- **Peach Float:** bg `#F6F1EC`, accent `#FF8A5C` (soft coral), accent-ink `#FFFFFF`, sky swapped for sage `#9CC9A8`, butter unchanged. Warmer; for comfort goods and community briefs.
- **Deep Lagoon:** the committed dark cousin, one page maximum per type: bg `#233238`, surface `#2C3E45`, ink `#F1F5F4`, ink-soft `#9FB3B4`, accent `#FF7AB6` unchanged (it glows on lagoon), line `#3B4F55`. The inflate shadow recipe inverts (see textures note).

## Typography rules

- `@fontsource/baloo-2` (weights 400, 500, 700, 800). One family carries the whole page; hierarchy comes from size and weight contrast, which must therefore be steep: display at 700-800, body at 400, UI labels at 500. Never use 600; the middle weight muddies the contrast.
- Display: Baloo 2 800, `line-height: 1.02`, `letter-spacing: -0.015em`, sentence case. Headlines are short (max 6 words per line) because round type at scale eats space.
- Body: Baloo 2 400, `line-height: 1.6`, max measure 60ch. Emphasis via 700, never italics (Baloo has none worth shipping).
- Giant rounded numerals are the stat move: Baloo 2 800 at `--scale-hero`, in ink, with the unit in `--scale-small` 500 sitting at the baseline inside a small butter pill.
- Eyebrows: 500, `--scale-small`, uppercase, `letter-spacing: 0.14em`, in `--color-ink-soft`.

## Layout system

- 12-column grid, max-width 1240px, 32px gutters. Compositions are round-cornered islands floating in mist; alignment is felt through consistent 8pt spacing, not rules.
- Section rhythm: hero (one inflated object + copy), then alternating full-width mist sections and inflated island sections. Never two inflated sections adjacent; air between them is mandatory.
- Characteristic moves: the hero object (an inflated blob-shape SVG or an inflated device/product silhouette) overlapping the headline's baseline; a stats row of three giant numerals with butter pills; a single inflated panel holding the entire pricing or signup module.
- Blob shapes: SVG blobs must all share the same squash ratio (2:3, wider than tall) so the family reads as one species. Maximum two blobs per viewport, always in sky or butter at 100% opacity, always behind content.
- Grid violation options (pick one per page): the hero object bleeding off the right edge by a third of its width; one stat numeral escaping its panel's top edge; the dotted seam divider (see textures) running at a gentle 2deg tilt across one section boundary.
- Whitespace: section padding 96-128px vertical. If a section feels empty, it is correct.

## Texture and background recipe

- **The inflate recipe** (the language, verbatim on every raised surface): `border-radius: 24px to 32px` (interactive elements use the pill radius) plus the dual shadow: `box-shadow: inset 0 -6px 12px rgba(58, 58, 68, 0.06), inset 0 6px 12px rgba(255, 255, 255, 0.9), 0 12px 32px rgba(58, 58, 68, 0.08);`. The top inner light and bottom inner shade are what read as pumped; omitting either flattens it to a card. On Deep Lagoon the insets swap intensity: top `rgba(255,255,255,0.14)`, bottom `rgba(0,0,0,0.25)`.
- **Dotted seam dividers:** section dividers are stitching lines: `background-image: radial-gradient(circle, var(--color-ink-soft) 1.5px, transparent 1.5px); background-size: 14px 3px; background-repeat: repeat-x; height: 3px;` at 50% opacity.
- Base background: flat `--color-bg`, plus at most one huge soft blob (sky or butter, `filter: blur(0)`, real shape, NOT a blurred glow) anchored behind the hero.
- No noise, no grain, no glassy highlights, no specular streaks. Matte is the finish; the inset shadows do all dimensional work.

## Component treatments

- **Nav:** a floating inflated pill bar, 12px inset from viewport top, containing wordmark (700), 3-4 links (500), and the bubblegum CTA pill. The whole bar uses the inflate recipe at small scale (`border-radius: 999px`, shadows halved).
- **Buttons:** pills. Primary: bubblegum bg, white 700 text, inflate recipe. Press: squash to `scale(0.94, 0.9)` then re-inflate with the signature bezier (single overshoot to 1.02, settle at 1). Hover: rises 2px, drop shadow deepens one step. Focus: 3px outline in bubblegum at 20% opacity plus 1.5px solid inner ring. Secondary: white pill with inflate recipe, ink text.
- **Links:** ink 700, underline 2px rounded (via border-bottom), hover bounces the underline to bubblegum with one soft overshoot of `text-underline-offset`.
- **Cards/surfaces:** inflated panels (recipe above), `--radius-surface`. Hover (only when clickable): the panel breathes: scale to 1.015 with the signature ease. Never a border change.
- **Forms:** inputs are white pills with the inset pair only (no drop shadow), 16px 24px padding, labels floating above in 500. Focus: the pill gains a 3px bubblegum outer ring at 25% opacity and re-inflates (scale 1.01). Valid: the field's seam briefly stitches in sky. Errors: coral text below, the pill wobbles ONCE (rotate -1deg to 1deg to 0, 300ms); never a harsh shake.
- **Toggles/pricing switches:** the showcase component: a large inflated toggle whose knob squashes against the end wall on switch.
- **Footer:** a full-width inflated panel rising from the bottom edge (rounded only on top), holding links in 500 and a small deflated (flat) legal line.

## Motion signature

- `--ease-signature: cubic-bezier(0.34, 1.35, 0.5, 1)`: one soft overshoot then rest, like air settling. This is the ONLY overshoot curve on the page; anything sharper reads as toybox-pop (language 06), which is flat and springy where this is dimensional and soft.
- Entrance: T01 flavored as floating up: hero children drift up 20px from `scale(0.97)` with 90ms stagger; the hero object arrives last and slightly overshoots. Total choreography under 1000ms.
- Idle: the hero object may carry ONE gentle float loop: `translateY` 6px amplitude, 6s period, ease-in-out. Nothing else idles. Stops entirely under reduced motion.
- Scroll signature A, **Seam draw (T11):** the dotted seam dividers stitch themselves in as they enter the viewport: dots appear left to right via a scrubbed mask (`animation-timeline: view()` where supported, IntersectionObserver-triggered 500ms fallback). Quiet, felt more than seen.
- Scroll signature B, **Breath section (T12 lite):** one section per page (stats or how-it-works) pins briefly while its inflated panels arrive one at a time, each with the squash-then-settle landing (scaleY 0.96 to 1). Maximum three panels; the pin releases immediately after the third.
- Micro: button squash-and-stretch is mandatory on every press; toggles squash their knobs; cards breathe on hover; form pills re-inflate on focus.
- Signature moves (pick one per page): **Pump-up hero:** on load the hero object inflates from `scale(0.85)` with two decreasing overshoots, like two pumps of air; **Squeeze confirm:** on primary CTA click, the button squashes deeply (scale(0.88, 0.82)) and releases the success state as it re-inflates; **Balloon count:** stat numerals inflate from 0.8 scale as they count up (T05), landing with the signature overshoot.
- Reduced motion: floats stop, entrances render final, seams render fully stitched, pins become static stacks, presses become instant color/state changes with no scaling. The inflate recipe itself (pure CSS shadow) carries the aesthetic without motion.

## Voice

- Warm, short, second person. Sentence case everywhere, including CTAs ("Start resting better", not "START NOW").
- Concrete comfort over abstract wellness: name the sensation or the outcome, never "your journey".
- One gentle exclamation mark allowed per page, nowhere near the CTA.
- Generic: "The ultimate wellness companion for your daily routine." In this voice: "Ten quiet minutes, whenever your day gets loud."
- Generic: "Sign up now to unlock all features!" In this voice: "Try every feature free for two weeks. Squeeze it, see if it squeaks."

## Hard don'ts

- Nearest slop neighbor 1: **claymorphism render dumps.** No 3D-rendered blobs, no Blender characters, no imported clay illustrations. Every ounce of depth on the page is the CSS inflate recipe; if a screenshot of the page could pass for a Dribbble clay render, it failed.
- Nearest slop neighbor 2: **pastel corporate blob.** The palette is committed: bubblegum at full saturation is the single CTA color, sky and butter are real colors, not washes. If the page reads as beige-friendly-fintech, re-saturate.
- Never more than three inflated surfaces per viewport; inflation is special because it is rationed.
- Ink is never pure black (`#000`); softness dies at maximum contrast edges.
- No glass, no gloss, no specular highlights, no gradients on type.
- Sky and butter never color a CTA or a link; pressable equals bubblegum, always.
- No more than one idle animation on the page, ever.
- Round type never excuses baby talk; the copy stays adult (see Voice).
