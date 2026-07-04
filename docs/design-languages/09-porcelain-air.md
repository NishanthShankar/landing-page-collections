# 09. Porcelain Air

> The design language of a porcelain object photographed in north light. Nothing decorates; everything is milled. Surfaces separate by air and shadow instead of borders, type is thin and enormous, and the single blue accent reads like cold water. The page feels weightless but exact, the way a laboratory balance feels: you trust it because nothing on it is trying. It flatters products that trade on care and precision: health, legal, finance, medical hardware, wellness.

**Register:** light. **Density:** sparse (air is the material; every element earns its isolation). **Best for page types:** saas (health, legal, finance), service (clinics, practices), mobile-app (wellness), hardware (medical, instruments), prelaunch.

## Tokens

```css
:root {
  --color-bg: #F6F7F9;         /* porcelain, one degree cooler than paper */
  --color-surface: #FFFFFF;    /* true white reserved for raised surfaces */
  --color-ink: #232A33;        /* slate ink, never pure black */
  --color-ink-soft: #6B7683;
  --color-accent: #2B59C3;     /* glacial blue. Cold, exact, trustworthy. */
  --color-accent-ink: #F6F7F9;
  --color-line: #E1E5EA;       /* hairlines, used sparingly */

  --font-display: 'Hanken Grotesk', 'Helvetica Neue', sans-serif;
  --font-body: 'Hanken Grotesk', 'Helvetica Neue', sans-serif;
  --font-mono: 'Spline Sans Mono', monospace;
  --scale-hero: clamp(3rem, 8.5vw, 7.5rem);
  --scale-h2: clamp(1.75rem, 3.4vw, 2.75rem);
  --scale-h3: 1.1875rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;        /* strict 8pt system */
  --radius-interactive: 10px;  /* chosen, not defaulted; see hard don'ts */
  --radius-surface: 18px;
  --line-weight: 0.5px;        /* this language uses half-point hairlines */

  --ease-signature: cubic-bezier(0.22, 0.61, 0.36, 1);  /* soft launch, softer landing */
  --dur-fast: 160ms; --dur-base: 380ms; --dur-slow: 900ms;
}
```

Palette variants:

- **Celadon:** accent `#3E7A6C`, accent-ink `#F6F7F9`. Everything else identical. For wellness and clinical-calm briefs.
- **Graphite Dawn:** bg `#F4F4F6`, ink `#26262B`, ink-soft `#71717A`, accent `#4A4AD4` is too close to banned range, so instead accent `#B3541E` (kiln amber), accent-ink `#F4F4F6`, line `#E3E3E7`. The warm variant; use when the fictional product needs humanity over coolness.

## Typography rules

- `@fontsource-variable/hanken-grotesk` (use the variable font; weights 250 to 700 available from one file). `@fontsource/spline-sans-mono` (400).
- Display: Hanken Grotesk at weight 250 to 300, `letter-spacing: -0.025em`, `line-height: 1.02`. The thinness only works at scale: display weight is never used below 2.5rem. The contrast between hair-thin display and regular body IS the typography of this language.
- Body: weight 400 (500 for emphasis and labels), `line-height: 1.6`, max measure 64ch.
- Huge thin numerals are the signature typographic move: stats, dosages, percentages set at `--scale-hero` weight 250 with the unit in `--scale-small` weight 500 sitting at the baseline. `font-feature-settings: 'tnum' 1` on all figures.
- Mono (Spline Sans Mono) is reserved for data moments: reference codes, timestamps, measurements in tables, the colophon. Never for headings.
- Eyebrows: weight 500, uppercase, `letter-spacing: 0.12em`, `--scale-small`, in `--color-ink-soft`.

## Layout system

- 12-column grid, max-width 1280px, 32px gutters. The grid is felt, never drawn; alignment does the work borders would.
- Sparse density: section padding 128 to 160px vertical. One idea per viewport. If a section holds more than one message, split it.
- Surfaces separate by depth, not lines: the **ambient shadow recipe** (see textures) plus, rarely, a `0.5px` hairline via `box-shadow: 0 0 0 0.5px var(--color-line)`.
- Characteristic moves: the floating specimen (a product, interface fragment, or object isolated in whitespace with a soft contact shadow, no frame); a huge thin numeral anchoring a stats row; a single-column narrow text block (44ch) centered in acres of porcelain; asymmetric two-column splits at 7/5 with the narrow column top-aligned to the wide column's second line.
- Grid violation options (pick one per page): the floating specimen overlapping the boundary between two sections by 15 to 25 percent of its height; one stat numeral bleeding off the left viewport edge by half a character; the hero headline's last line indenting one full column right of the rest.
- Whitespace behaves like material: margins never collapse below 64px between blocks, and no element touches another without 8pt-system spacing.

## Texture and background recipe

- Base: flat `--color-bg`.
- **Ambient shadow recipe** (the only card treatment): `box-shadow: 0 1px 2px rgba(35,42,51,0.04), 0 8px 24px rgba(35,42,51,0.06), 0 24px 64px rgba(35,42,51,0.07);` on `--color-surface`. Three layers, tight to loose. Never the single mid-shadow of template cards.
- **Contact shadow** (under floating specimens): a separate element or pseudo-element, `background: radial-gradient(ellipse 50% 12% at 50% 100%, rgba(35,42,51,0.14), transparent 70%);` positioned under the object, 24px tall.
- **The atmospheric gradient** (one per page, mandatory somewhere): a barely-there radial tint lifting one region of the page, maximum 4 percent chroma shift from the bg: `background: radial-gradient(ellipse 80% 60% at 70% 10%, #EFF3FA 0%, var(--color-bg) 65%);` (recompute the tint hex toward the accent hue for variants). It must be almost subliminal: visible in a squint test, invisible in a glance.
- Hairlines: `0.5px` via box-shadow (real 0.5px borders render inconsistently). Used for table rows and section dividers only.
- No noise, no grain, no patterns. Porcelain is smooth. Texture in this language is shadow quality.

## Component treatments

- **Nav:** transparent over the page, wordmark weight 500 left, links weight 400 right, active link in `--color-accent`. On scroll it becomes a floating bar: `--color-surface` background, ambient shadow recipe, 12px inset from the viewport top and sides, `--radius-interactive`. The transition between states runs `--dur-base`.
- **Buttons:** Primary: `--color-accent` background, `--color-accent-ink` text, weight 500, `--radius-interactive`, no shadow at rest; hover lifts with layer two of the ambient recipe and brightens to `#3767D6`; active removes the shadow and translates 1px down. Focus: 2px accent outline at 3px offset. Secondary: `--color-surface` with the 0.5px hairline shadow; hover gains ambient layer one.
- **Links:** `--color-accent`, T22 underline draw at 1px with `text-underline-offset: 3px`; visited state stays identical (this language does not clutter).
- **Cards/surfaces:** `--color-surface`, `--radius-surface`, ambient shadow recipe. Hover (only when the card is a link): the shadow deepens one step and the card rises 2px, `--dur-fast`. Never a border color change; depth is the hover.
- **Forms (the showcase of this language, per T25):** inputs on `--color-surface` with the hairline shadow, `--radius-interactive`, 16px 20px padding. Labels float: at rest the label sits as placeholder-position text weight 400 in `--color-ink-soft`; on focus or filled it glides to a 0.75rem weight 500 label above the border, `--dur-fast`, `--ease-signature`. Focus: the hairline warms to a 1.5px accent ring that fades in (never snaps), plus a 4px accent glow at 8 percent opacity. Valid: a 16px SVG checkmark draws in via `stroke-dashoffset` (300ms) at the field's right edge in the accent. Error: the ring in `#B3452E`, the message below in `--scale-small` sliding down 4px with fade, never a shake.
- **Tables/lists:** hairline rows, generous 20px cell padding, mono for figures, no zebra striping. Row hover tints `--color-surface`.
- **Footer:** quiet: a hairline, then wordmark, link columns in weight 400, and a mono colophon line. The footer of this language is the least designed-looking element on the page, deliberately.

## Motion signature

- `--ease-signature: cubic-bezier(0.22, 0.61, 0.36, 1)`: everything decelerates like an object settling on felt. No overshoot, no bounce, nothing sudden.
- Entrance: **blur-in** (T01 blur flavor): hero children go from `opacity: 0; filter: blur(12px); transform: translateY(8px)` to clear, 700ms, staggered 90ms in reading order. The floating specimen arrives last with its contact shadow fading in beneath it 150ms after it settles.
- Scroll: T10 role-based reveal, flavored: headings blur-in (6px), body fades with 6px rise, hairlines scaleX from left, numerals count up (T05, 900ms, ease-out) with their thin digits in tabular figures. Rich sections: one T11 scrubbed line-draw (a vitals chart, a timeline, a dosage curve drawing via `stroke-dashoffset` bound to view progress) or one T12 pinned sequence of at most three states. T14 is allowed only on the atmospheric gradient (0.95x), never on content.
- Micro: buttons, cards, and the full form choreography as specced. Toggle switches glide with a slight trailing squash on the knob (scaleX 1.15 for 80ms) as the one moment of play.
- Restraint rules: no particles, no floating dots, no ambient looping motion. At most ONE gently breathing element per page (e.g. the specimen's contact shadow scaling 1.00 to 1.03 over 6s) and it stops under reduced motion.
- Signature moves (pick one): **Specimen turn**: the floating specimen rotates or parallax-shifts up to 6deg bound to scroll (T11) as if being examined; **Meniscus fill** (T31 flavor): on primary CTA click, an accent circle expands from the click point to fill the button before navigation, 450ms; **Calibration draw**: the page's one chart or diagram draws its axes first (scaleX/scaleY), then its data line, then its single annotated point pops in with the huge thin numeral counting up beside it.

## Voice

- Calm declaratives with clinical nouns and no urgency. The reader is never pushed.
- Numbers speak with units: "Results in 40 seconds." "Encrypted at rest and in transit." Never "lightning fast".
- Second person, present tense: "You see every claim before it is filed."
- One-sentence paragraphs are welcome. Silence is part of the voice.
- Generic: "The all-in-one platform for modern clinics." In this voice: "Every patient record, current, in one quiet place."
- Generic: "Sign up now and take control of your finances!" In this voice: "Open your ledger. Five minutes, nothing to install."

## Hard don'ts

- Nearest slop neighbor: the **glassmorphism pastel SaaS template**, and it is exactly the banned pattern from MANIFESTO 1.2. The operational differences: surfaces here are OPAQUE white separated by the three-layer ambient shadow, never translucent blurred cards with 1px white borders; the accent lives at hue 222 (or the variant hues), never in the banned 220-300 purple range as a primary paired with pink; radii are the chosen 10px and 18px, never uniform 12px on everything; and there is exactly one near-subliminal gradient, never a mesh of them.
- Never let it go sterile: the atmospheric gradient and at least one warm micro-moment (the toggle squash, the drawn checkmark, the breathing contact shadow) are mandatory, not optional.
- Display weight below 2.5rem is forbidden; thin type at small sizes reads as broken rendering.
- No borders on cards. If a surface needs an edge, it gets the 0.5px hairline shadow, and it should first justify why depth is not enough.
- No pure black text and no `#FFF` page background; porcelain is `#F6F7F9` and ink is `#232A33`.
- No icons doing content work. This language explains with type, numerals, and whitespace; an icon appears only inside a form state or a button, drawn as a 1.5px-stroke inline SVG.
- No stock photography of smiling professionals. Imagery is the floating specimen, treated interface fragments, or nothing.
- Motion never exceeds the restraint rules: if two things are moving in a viewport at rest, one of them is wrong.
