# 06. Toybox Pop

> The design language of a well-made wooden toybox: chunky shapes, primary colors, springs you can feel, and joinery that is dead precise under all the play. Everything looks like it could be picked up, squeezed, and put back. The joy is engineered: outlines are crisp, shadows are stamped, motion has real physics. It flatters products that want to feel friendly, hands-on, and confidence-inspiring at the same time: consumer apps, creator tools, kids' education, playful DTC brands.

**Register:** light. **Density:** medium-dense (busy hands, tidy box: many elements, strict alignment). **Best for page types:** mobile-app, education (kids, creators), ecommerce (fun DTC), saas (consumer), event (festivals).

## Tokens

```css
:root {
  --color-bg: #FFF4E4;         /* warm cream, never white */
  --color-surface: #FFFFFF;    /* toy faces are white */
  --color-ink: #2B2440;        /* deep plum-navy, never black */
  --color-ink-soft: #6E6683;
  --color-accent: #2F49D1;     /* cobalt. THE action color. */
  --color-accent-ink: #FFF4E4;
  --color-line: #2B2440;       /* outlines are ink-colored */

  --font-display: 'Bricolage Grotesque', 'Arial Black', sans-serif;
  --font-body: 'Quicksand', 'Verdana', sans-serif;
  --font-mono: 'Quicksand', sans-serif;  /* repurposed: no data voice; numbers use body face bold */
  --scale-hero: clamp(2.9rem, 8.5vw, 7rem);
  --scale-h2: clamp(1.9rem, 4vw, 3.2rem);
  --scale-h3: 1.375rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.875rem;

  --space-unit: 0.5rem;
  --radius-interactive: 14px;
  --radius-surface: 24px;
  --line-weight: 2px;          /* the cartoon outline weight */

  --ease-signature: cubic-bezier(0.34, 1.56, 0.64, 1);  /* the overshoot. Only language allowed it. */
  --dur-fast: 160ms; --dur-base: 340ms; --dur-slow: 750ms;
}
```

Support colors (shapes, badges, illustration ONLY; never on CTAs, never as text on light bg):

```css
--color-sunshine: #FFC53D;
--color-tomato: #FF5C47;
```

Palette variants (swap the full color group; support colors follow):

- **Crayon Grass:** bg `#F0F7E6`, surface `#FFFFFF`, ink `#22331F`, ink-soft `#5F7059`, accent `#2E7D32` swapped for a fir green `#1F7A4D`, accent-ink `#F0F7E6`, sunshine stays `#FFC53D`, tomato becomes coral `#FF7A59`. For outdoorsy and kids-nature briefs.
- **Grape Soda:** bg `#F6EFFF`, surface `#FFFFFF`, ink `#33204A`, ink-soft `#71618A`, accent `#7A2FD1` is FORBIDDEN by MANIFESTO 1.2; instead accent teal `#0E8A8A`, accent-ink `#F6EFFF`, sunshine `#FFB03A`, tomato `#FF5C8A` (pink shift). For music and creator briefs. Note: the bg sits at hue 270 but is a surface tint, not a gradient; no purple accents.

## Typography rules

- `@fontsource-variable/bricolage-grotesque` (use weights 700-800, and its width axis for the hero: `font-variation-settings: 'wdth' 90` tightens the chunky look). `@fontsource/quicksand` (500, 700).
- Headlines: Bricolage 800, `letter-spacing: -0.02em`, `line-height: 1.0`. One word per hero headline may be "toy-blocked": wrapped in a span with `--color-sunshine` rounded background, 2px ink outline, slight rotation (`transform: rotate(-2deg)`), and its own sticker shadow.
- Body: Quicksand 500, `line-height: 1.6`, max measure 62ch. Bold moments in Quicksand 700.
- Numbers and stats: Quicksand 700 with `font-feature-settings: 'tnum' 1`, one size step up, inside pill badges.
- Eyebrows: Quicksand 700, `--scale-small`, uppercase, `letter-spacing: 0.12em`, set inside a small outlined pill.
- Never use Bricolage below `--scale-h3`; it turns to mush small. Never set body copy in it.

## Layout system

- 12-column grid, max-width 1280px, 24px gutters, but composition is "arranged toys": blocks sit at slight rotations (-3deg to 3deg, assigned deliberately, never random-per-render) while their CONTAINERS align exactly to the grid. Tidy box, tilted toys.
- Sections alternate full-cream and white "play mat" panels (`--color-surface` with `--radius-surface` and 2px outline, inset 24px from viewport edges).
- Characteristic moves: overlapping shape clusters (a circle, a squircle, a star from the shape system) peeking from behind content cards; stat pills hanging off card corners; a wavy SVG divider between sections (single sine path, 2px ink stroke, amplitude 12px).
- Shape system (inline SVG, reused): circle, squircle (`rx` 35% rect), 5-point rounded star, semicircle, and a "flower" (5 overlapping circles). Filled in support colors with 2px ink outlines. 2-4 shapes per section maximum.
- Grid violation options (pick one per page): hero mascot-shape cluster breaking the nav boundary from below; one feature card rotated 3deg and overlapping the next section's panel; a marquee (T16) of outlined shapes running under the hero text and clipping off both viewport edges.
- Density: cards may sit close (24-32px gaps) but every rotation and overlap is specified in CSS with exact degrees; nothing is haphazard.

## Texture and background recipe

- Base: flat `--color-bg`. Depth comes from outlines and stamped shadows, not gradients.
- The sticker shadow (the language's signature depth): `box-shadow: 4px 4px 0 var(--color-ink);` on surfaces and buttons. Interactive elements shift shadow on press (see buttons). Never a blurred shadow anywhere.
- Dotted play-mat texture allowed inside panels: `background-image: radial-gradient(circle, rgba(43,36,64,0.12) 1.5px, transparent 1.5px); background-size: 22px 22px;`.
- Confetti restraint rule: confetti/particle moments are allowed ONLY inside the signature move, capped at 24 particles, all drawn from the shape system, all obeying reduced-motion. Never ambient floating shapes.
- Section dividers: the sine-wave SVG divider or a row of semicircle "scallops"; pick one per page and repeat it consistently.

## Component treatments

- **Nav:** a floating toy shelf: white pill bar (radius 999px, 2px outline, sticker shadow) inset 16px from the top, wordmark left in Bricolage 800, links center in Quicksand 700, primary CTA right as a proper button. On scroll: the bar compresses (padding shrinks 4px) with the overshoot ease.
- **Buttons:** primary: `--color-accent` fill, `--color-accent-ink` label in Quicksand 700, `--radius-interactive`, 2px ink outline, sticker shadow. Hover: T20 magnetic pull (3px) plus shadow grows to 6px 6px 0 while the button lifts `translate(-2px,-2px)`. Press: squash to `scale(0.96)` and shadow collapses to 1px 1px 0 (the button visibly "clicks"), release springs back with `--ease-signature`. Secondary: white fill, ink label, same outline and shadow grammar. Focus: 3px `--color-sunshine` ring outside the outline.
- **Links:** T22 underline draw but 2px thick and slightly wavy (SVG underline via `background-image`), ink color; hover bounces the wave 1px.
- **Cards/surfaces:** white, `--radius-surface`, 2px outline, sticker shadow, 28px+ padding. Interactive cards get T24 tilt (max 3deg) with the specular highlight replaced by a support-color shape peeking 4px further out on hover.
- **Forms:** inputs as toy slots: white fill, 2px ink outline, `--radius-interactive`, inner shadow none; focus swells the outline to 3px accent and the label pill hops 2px up (T25 with spring). Success: a drawn checkmark (SVG stroke-dashoffset) in fir green; errors shake the input 2 times, 4px amplitude (respecting reduced-motion).
- **Tables/lists:** avoid tables; use stacked list cards with a leading shape-badge (number inside a circle) and a right-aligned stat pill.
- **Footer:** the toybox lid: a full-width ink-colored panel (`--color-ink` bg, cream text) with rounded top corners (radius-surface x2), links in Quicksand 700, a shape cluster half-hidden behind the wordmark, and one line of small print that is allowed exactly one exclamation mark.

## Motion signature

- `--ease-signature: cubic-bezier(0.34, 1.56, 0.64, 1)`: a real spring with about 6% overshoot. This is the ONLY language in the repo permitted overshoot, and it uses it everywhere state changes: entrances, hovers, toggles, accordions.
- Entrance: T01 staggered rise flavored as "toys dropped into the box": hero children fall in from 24px ABOVE (translateY(-24px) to 0) with the overshoot ease, 80ms stagger, each landing with its rotation settling from 0 to its assigned tilt. The toy-blocked headline word lands last and squashes once.
- Scroll: T10 role-based: headings rise with overshoot, cards pop in at `scale(0.92)` to 1, shape clusters T33 physics-drop and settle with scattered rotations, stat pills T05 count up. Rich section candidates: one T12 pinned sequence (app screens swapping like flipped cards) or one T13 horizontal rail of feature cards. T16 shape marquee allowed.
- Micro: the press squash on ALL clickables is mandatory (buttons, cards, nav links at 0.98 scale). Toggles and tabs snap with the spring. Accordion chevrons rotate with overshoot.
- Signature moves (pick one): **Physics drop** (T33) on the proof or pricing section (badges rain in and settle); **Pop the lid**: the hero's play-mat panel scales from 0.9 with the spring while shapes burst 12px outward and settle (24-particle cap); **Shape parade**: on final CTA hover, the page's shape cluster characters slide in from the viewport edge, queue behind the button, and idle-bob at 2px amplitude (reduced-motion: they appear static).

## Voice

- Short, warm, concrete. Sentences under 14 words. Contractions always.
- Verbs of play and making: build, stack, mix, wind up, snap together. Never corporate verbs (streamline, optimize, enable).
- Numbers stay friendly: "3 taps", "under a minute", "saves you Tuesday afternoons".
- One exclamation mark per page maximum (MANIFESTO 1.4), spent where the reader actually wins.
- Generic: "The all-in-one platform for family organization." In this voice: "Chores, snacks, and soccer schedules. Snapped together."
- Generic: "Empower your creativity with powerful tools!" In this voice: "Make a thing today. It's genuinely fun."

## Hard don'ts

- Nearest slop neighbor 1: "Memphis template chaos" (random squiggles, triangles, and confetti everywhere). The difference is engineering: every shape here has an outline, a shadow, an assigned angle, and a reason. If a shape is decorative-random, delete it.
- Nearest slop neighbor 2: "corporate-playful pastel blobs" (soft gradient blobs behind SaaS copy). No blobs, no gradients, no pastel wash: this palette is saturated primaries on cream with hard edges.
- Never pastel-wash the palette to make it "calmer"; calm comes from alignment, not desaturation.
- Playful never means sloppy: no random rotation via JS, no misaligned baselines, no uneven gaps. The box is tidy.
- No comic sans energy in copy: no "yay!", no "oopsie", no baby talk. The voice is a clever friend, not a mascot.
- Blurred shadows are forbidden; the stamped 4px offset shadow IS the depth system.
- Sunshine and tomato never touch CTAs or links; if the action color is ambiguous on a page, cobalt is being misused.
- No emoji as icons (MANIFESTO 1.3); the shape system and outlined SVG icons do that job.
