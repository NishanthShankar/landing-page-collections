# 14. Chrome Liquid

> The design language of Y2K liquid metal revived with taste: mercury beads on brushed aluminum, silver type that catches light as you scroll, capsule shapes engineered rather than inflated. Everything reads as machined and cool to the touch, then one crimson signal cuts through it like a laser sight. It feels like holding a device from a slightly better future. It flatters products whose pitch is finish, engineering, and desire: audio gear, wearables, beauty tech, drop-culture ecommerce.

**Register:** light. **Density:** medium (polished surfaces need room to reflect; content sits in capsules with air between them). **Best for page types:** hardware (audio, wearables), ecommerce (streetwear, beauty tech), mobile-app, prelaunch, event.

## Tokens

```css
:root {
  --color-bg: #F2F3F5;         /* cool studio grey, never pure white */
  --color-surface: #E4E7EB;    /* brushed panel */
  --color-ink: #0B0B0D;
  --color-ink-soft: #5A5E66;
  --color-accent: #FF2E4D;     /* crimson signal. The only hue on the page. */
  --color-accent-ink: #FFFFFF;
  --color-line: #C4C9D1;

  --font-display: 'Unbounded', sans-serif;
  --font-body: 'Chivo', sans-serif;
  --font-mono: unset;          /* this language has no mono voice */
  --scale-hero: clamp(2.6rem, 7.5vw, 6.5rem);
  --scale-h2: clamp(1.6rem, 3.2vw, 2.6rem);
  --scale-h3: 1.1875rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 999px; /* capsules. This language earns the pill. */
  --radius-surface: 28px;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.3, 0.9, 0.2, 1);  /* fast glide, frictionless stop */
  --dur-fast: 160ms; --dur-base: 360ms; --dur-slow: 850ms;
}
```

The chrome recipe (a background-image formula, not a token; apply via `background-clip: text` for type or as a fill for shapes):

```css
background-image: linear-gradient(165deg,
  #FDFDFE 0%, #C9CFD6 30%, #8E969F 48%,
  #E8EBEE 62%, #A7AEB7 80%, #F4F5F7 100%);
background-size: 200% 200%;
```

Palette variants (swap the full color group):

- **Gunmetal:** bg `#1A1C20`, surface `#24272C`, ink `#EDEFF2`, ink-soft `#8D939C`, accent `#FF2E4D` unchanged, line `#3A3E45`. The dark showroom; chrome recipe stops shift one step darker (`#E6E9EC / #9AA1A9 / #5E656D / #C3C8CE / #7C838C / #D8DCE0`). One page per type maximum.
- **Champagne Chrome:** bg `#F5F3EF`, surface `#EAE6DF`, ink `#141210`, ink-soft `#6B6459`, accent `#E8452A` (warm signal), line `#D2CCC1`; chrome recipe warms: `#FFFEFB / #DCD4C4 / #A89D88 / #F0EBE0 / #BBB19D / #FAF8F3`. For beauty tech and jewelry-adjacent briefs.

## Typography rules

- `@fontsource/unbounded` (500, 700). `@fontsource/chivo` (400).
- Headlines: Unbounded 700, `letter-spacing: -0.01em`, `line-height: 1.02`. Unbounded is wide by nature; never force additional width. Hero headlines take the chrome recipe via `background-clip: text; color: transparent;` with a solid `--color-ink` fallback inside `@supports not (background-clip: text)`.
- Chrome text needs contrast insurance: any chrome-filled headline sits on `--color-bg` only (never on `--color-surface` or imagery) and repeats nowhere below `--scale-h2`. Body-size text is never chrome.
- Eyebrows: Unbounded 500, `--scale-small`, uppercase, `letter-spacing: 0.22em`, in `--color-ink-soft`.
- Body: Chivo 400, `line-height: 1.6`, max measure 62ch. Chivo stays solid ink; the calm around the chrome.
- Numerals in stats: Unbounded 500 with the chrome fill at `--scale-h2` or larger, units in Chivo `--scale-small`.

## Layout system

- 12-column grid, max-width 1360px, 28px gutters. Sections alternate between open compositions on `--color-bg` and machined panels of `--color-surface` with `--radius-surface`.
- Characteristic moves: a chrome capsule containing the product, floating over the seam between two sections; headline lines that alternate solid ink and chrome fill; stats in a row of pills that share a continuous embossed hairline.
- Grid violation options (pick one per page): the hero's chrome ring or capsule bleeding off the right edge by a third of its width; one liquid blob divider swallowing the corner of the following section; a vertical chrome bead strip running through the gutter of an otherwise ruled section.
- Density: capsule padding is generous (32 to 48px); sections 96 to 128px vertical. Surfaces never touch; a minimum 24px of bg shows between panels.

## Texture and background recipe

- Base: flat `--color-bg`. Atmosphere comes from surfaces, not the page.
- **Embossed hairline** (the divider of this language): two stacked 1px lines, light over dark: `border-top: 1px solid #FFFFFF; box-shadow: 0 -1px 0 #B7BCC4;` (invert for bottom edges). Use on section seams and inside capsules.
- **Liquid blob divider:** an inline SVG path between sections, 80 to 120px tall, filled with the chrome recipe as a linearGradient, its curve hand-drawn with 2 to 3 asymmetric lobes (never a symmetric wave). One per page maximum.
- **Brushed panel:** `--color-surface` plus a horizontal micro-streak: `repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0 1px, transparent 1px 3px)` at 20% opacity.
- **Specular dot:** interactive chrome elements carry a pseudo-element radial highlight (`radial-gradient(circle at 30% 25%, rgba(255,255,255,0.9), transparent 45%)`) that shifts with T24 tilt.
- No noise, no grain. Chrome is smooth; imperfection breaks the material.

## Component treatments

- **Nav:** a floating capsule, `--color-surface` with embossed hairline all around, 10px inset from viewport top, wordmark in Unbounded 500 left, links in Chivo right. On scroll the capsule compresses (padding-block eases from 16px to 10px). Active link carries a 6px crimson dot.
- **Buttons:** capsules. Primary: `--color-ink` bg, white label in Unbounded 500, `--scale-small`, uppercase, wide tracking; hover triggers T37 chrome sweep across the surface and the label flips to `--color-ink` at the sweep's peak (a 2-frame flip at 45% and 55% keyframes). Secondary: chrome-recipe fill, ink label, embossed hairline border; hover runs the sweep only. Focus: 2px crimson outline at 3px offset. Active: scale 0.985, no bounce.
- **Links:** Chivo, solid ink, T22 underline draw in crimson, 1.5px.
- **Cards/surfaces:** machined panels: `--color-surface`, `--radius-surface`, embossed hairline, no drop shadow at rest. Hover (linked cards only): T24 tilt to 3deg maximum with the specular dot tracking the pointer; the panel gains `box-shadow: 0 24px 48px rgba(11,11,13,0.10)` while tilted.
- **Forms:** capsule inputs on `--color-surface` with inset emboss (`box-shadow: inset 0 1px 2px rgba(11,11,13,0.12), inset 0 -1px 0 #FFFFFF`); focus adds a 1.5px crimson ring that fades in over `--dur-fast`. Labels sit above in Unbounded 500 `--scale-small` uppercase.
- **Tables/lists:** spec rows separated by embossed hairlines; row hover raises the row onto a `--color-surface` capsule.
- **Footer:** a full-width brushed panel with the wordmark set huge in chrome fill, links in Chivo below, and one crimson dot marking the current year in the colophon.

## Motion signature

- `--ease-signature: cubic-bezier(0.3, 0.9, 0.2, 1)`: a frictionless glide, like a bead of mercury settling. No overshoot anywhere; metal does not wobble.
- Entrance: T01 staggered rise (18px, 80ms steps) where the hero headline's chrome fill arrives via T37: `@keyframes chrome-sweep { from { background-position: 120% 0; } to { background-position: 0% 0; } }` over `--dur-slow`, once. The product capsule wipes in via T03 with a chrome panel sliding off.
- Scroll (at least two rich moments, this is a scroll-first language):
  1. **Scrubbed chrome ring** (T11): a torus or capsule SVG/pseudo-3D element bound to scroll progress, rotating from -20deg to 20deg across the hero's scroll range via `animation-timeline: view()` with an IntersectionObserver play-once fallback.
  2. **Sweep-on-view:** each section's chrome headline runs one T37 sweep when it first enters the viewport (observer-triggered, never looping).
  3. Optional third: T18 sticky stack of machined capability panels, covered panels scaling to 0.96.
- Micro: buttons per above; links T22; cards T24 with specular tracking; inputs' crimson ring; the nav capsule compression.
- Signature moves (pick one per page): **Mercury merge**: two chrome blobs in the hero drift 8px on scroll and visually fuse at a scroll threshold (border-radius and translate interpolation, transforms only); **Laser sight**: on primary CTA hover, a 1px crimson line draws horizontally across the full viewport width behind the button and retracts on leave; **Liquid morph**: the hero capsule's border-radius interpolates between two asymmetric radius sets on a 6s loop (pauses under reduced motion and off-screen).
- Reduced motion: sweeps render at their final background-position, the ring rests at 0deg, sticky stack becomes plain stacked sections, the liquid morph freezes at its first pose, tilt disabled. The page must still look finished in this state; verify it explicitly.

## Voice

- Cool, engineered, few words. Specifications carry the emotion.
- Materials and measurements over adjectives: "Titanium mesh. 4.1 grams." not "Incredibly lightweight design."
- Sentences may end in periods after fragments. Two-word headlines are welcome.
- Generic: "Experience sound like never before." In this voice: "40mm drivers. Nothing between you and the mix."
- Generic: "Join the waitlist today!" In this voice: "First run: 500 units. Take a number."

## Hard don'ts

- Nearest slop neighbors are TWO, and both are disqualifying: **vaporwave/synthwave** (no neon pink-purple pairings, no sunset gradients, no grid horizons, no palm trees, no retrowave type) and **glassmorphism** (chrome is opaque and specular; never translucent, never backdrop-blur).
- Crimson appears at most 3 places per viewport: one CTA, one state or dot, one line. Never as a background, never in gradients.
- Chrome fill never applies to body text, captions, or anything below `--scale-h2`.
- No more than one liquid blob divider and one looping element per page. Two loops reads as a screensaver.
- Never pair chrome with warm paper tones (outside the Champagne variant, which re-specs the whole recipe). Mixed temperature kills the material.
- No lens flares, no starbursts, no "shine" PNGs. All specularity is CSS gradient, so it stays crisp at every DPI.
- Do not round every element: capsules are for interactive and hero objects; panels use `--radius-surface`; hairlines and dividers stay straight.
