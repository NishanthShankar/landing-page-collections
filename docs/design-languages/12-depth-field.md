# 12. Depth Field

> The design language of a dive at night: layered planes suspended in water-dark space, one glowing horizon somewhere below, instruments drifting past the viewport. Depth is the material here. Every scene is built from two to four planes that move at slightly different rates, so scrolling feels like a camera pushing forward rather than a page sliding up. Light is scarce and therefore precious: one cyan glow does the work that a whole palette does elsewhere. It flatters products that promise depth of capability under a calm surface: developer platforms, instruments, ambitious prelaunches.

**Register:** dark. **Density:** sparse (each scene holds one idea suspended in dark; crowding kills the depth illusion). **Best for page types:** saas (devtools, data, AI-adjacent), hardware, prelaunch, mobile-app, event.

## Tokens

```css
:root {
  --color-bg: #051820;         /* abyss: blue-black with green undertow, never navy */
  --color-surface: #0A2430;    /* raised plane */
  --color-ink: #E6F1F2;
  --color-ink-soft: #7FA3AB;
  --color-accent: #53E8D4;     /* glow cyan. The one light source that matters. */
  --color-accent-ink: #051820;
  --color-line: #14323D;       /* luminous hairline at rest */

  --font-display: 'Clash Display', 'Archivo', sans-serif;
  --font-body: 'Switzer', 'Helvetica Neue', sans-serif;
  --font-mono: unset;
  --scale-hero: clamp(2.8rem, 7.5vw, 6.5rem);
  --scale-h2: clamp(1.8rem, 3.6vw, 3rem);
  --scale-h3: 1.25rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 8px;
  --radius-surface: 14px;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.33, 1, 0.68, 1);  /* long deceleration, like drag through water */
  --dur-fast: 180ms; --dur-base: 420ms; --dur-slow: 1000ms;
}
```

Secondary functional color: ember `#FF6B5A`. Allowed only for warnings, destructive states, and ONE warm counterpoint per page (a single stat, a single word). Never on CTAs, never as a glow.

Palette variants (swap the full color group):

- **Green Fathom:** bg `#081D12`, surface `#0D2A1C`, ink `#E4F2E8`, ink-soft `#7FA98D`, accent `#7DF5A0` (bioluminescent green), line `#153826`. For agtech-dark and biology-flavored briefs.
- **Trench Amber:** bg `#120F04` warm black, surface `#1D1808`, ink `#F2ECD9`, ink-soft `#A99B72`, accent `#FFC24B`, line `#33290F`. Submersible-instrument warmth; use where cyan reads too cold.

Fonts are Fontshare (not on fontsource): download Clash Display (500, 600) into `public/fonts/clash-display/` and Switzer (400, 500) into `public/fonts/switzer/` as woff2 via the Fontshare API, declare with `@font-face`, `font-display: swap`.

## Typography rules

- Display: Clash Display 600, `letter-spacing: -0.015em`, `line-height: 1.0`, sentence case. Clash's angular cuts read as machined instrument bezels; do not letterspace it wide.
- Deck and pull text: Clash Display 500 at `--scale-h3`.
- Body: Switzer 400, `line-height: 1.6`, max measure 62ch, `--color-ink` on bg (verify AA: E6F1F2 on 051820 passes comfortably). Secondary text in `--color-ink-soft`, never below AA on `--color-bg`.
- Glow is typographic seasoning: the ONE accent word or stat per viewport may carry `text-shadow: 0 0 12px rgba(83,232,212,0.55), 0 0 40px rgba(83,232,212,0.2)`. Body text never glows.
- Eyebrows: Switzer 500, uppercase, `letter-spacing: 0.18em`, `--scale-small`, in `--color-accent`.

## Layout system

- 12-column grid, max-width 1360px, 28px gutters. Content occupies the middle 8 columns by default; the outer columns belong to drifting foreground fragments.
- The page is a sequence of SCENES, each 100 to 140svh, each built from planes:
  - Plane A (background): a light field (see textures), moving at 0.9x scroll rate.
  - Plane B (content): the section's text and artifact at 1.0x.
  - Plane C (foreground, optional): 1 or 2 fragments (a stat chip, a hairline ring, a UI shard) at 1.06x, partially clipped by the viewport edge.
- Characteristic moves: a hero where the product name floats above a glowing horizon line; a capability scene where a UI fragment tilts 2deg and overlaps the text column; a stat suspended alone in a whole scene.
- Grid violation options (pick one per page): a foreground fragment bleeding off-viewport by 40%; the horizon glow line running through the headline's descenders; one scene where the content plane sits in columns 7 to 12 while every other scene sits 3 to 10.
- Density: one idea per scene. If a scene needs a second paragraph, it needs to be two scenes.

## Texture and background recipe

- Base: `--color-bg` flat, then per scene ONE light source, maximum two per viewport:
  - **Horizon glow:** `background: radial-gradient(ellipse 120% 40% at 50% 105%, rgba(83,232,212,0.14) 0%, rgba(83,232,212,0.04) 40%, transparent 70%);` pinned to the scene's bottom edge.
  - **Depth orb:** `radial-gradient(circle 320px at 78% 22%, rgba(83,232,212,0.10), transparent 65%);` for off-center accents. Never two orbs in one scene.
- Luminous hairlines: 1px lines in `--color-line` that brighten to `rgba(83,232,212,0.5)` where they pass near a light source (implement as a gradient stroke, not a filter).
- Floating UI fragments: `--color-surface` panels, `--radius-surface`, 1px `--color-line` border, and an edge glow `box-shadow: 0 0 0 1px rgba(83,232,212,0.08), 0 12px 48px rgba(0,0,0,0.5);`. Contents are real-looking product artifacts, duotoned to the palette.
- No noise, no grain, no stars, no particles. Depth comes from parallax and light falloff only.

## Component treatments

- **Nav:** transparent over the abyss; wordmark Clash 600, links Switzer 400. On scroll: a 1px bottom hairline fades in and the nav gains `backdrop-filter: blur(8px)` over `rgba(5,24,32,0.7)` (this is the language's only blur, and it is chrome, not decoration). Active link: accent with a 4px glow dot before it.
- **Buttons:** Primary: accent bg, abyss text, Clash Display 500 label, `--radius-interactive`; at rest a faint halo `box-shadow: 0 0 24px rgba(83,232,212,0.25)`; hover brightens the halo to 0.45 and lifts the button 1px; active kills the halo. Focus: 2px accent outline at 3px offset. Secondary: transparent, 1px `--color-line` border, ink text; hover: border to accent at 50%.
- **Links:** ink with a 1px accent underline at 40% opacity; hover raises underline opacity to 100% and adds the glow dot after external links.
- **Cards/surfaces:** the floating fragment treatment above. Hover (linked cards only): the card drifts 4px toward the cursor's quadrant (T24 reduced to translation, no rotation) and its edge glow warms one step, `--dur-base`. Touch devices: no drift.
- **Forms:** inputs as recessed planes: `background: rgba(5,24,32,0.6)`, 1px `--color-line` border, `--radius-interactive`; focus: border to accent and an inner glow `box-shadow: inset 0 0 12px rgba(83,232,212,0.12)`; labels above in eyebrow style. Errors in ember with plain text.
- **Footer:** the ascent: background gradient lightens two steps toward `#0A2430` (surfacing), a final horizon glow, plain Switzer link columns. The last element is a small accent dot labeled with the fictional product's depth-flavored sign-off.

## Motion signature

- `--ease-signature: cubic-bezier(0.33, 1, 0.68, 1)`: everything decelerates long, like drag. Nothing snaps, nothing bounces.
- **The law: T35 depth dolly.** Each scene's planes move at 0.9x / 1.0x / 1.06x of scroll (implement with `animation-timeline: view()` translating planes A and C in opposite vertical directions across the scene's scroll span; fallback: one rAF scroll listener driving both transforms, reads batched once per frame). Additionally the whole scene scales from 0.98 to 1.0 as it crosses center, reading as a camera push. Reduced motion: all planes at 1.0x, scale locked at 1.0, scenes render as static compositions.
- Entrance: T01 flavored as SURFACING: hero elements rise 20px with `filter: blur(10px)` to 0 and opacity, staggered 110ms, `--dur-slow`. The horizon glow fades in last over 1200ms. Reduced motion: instant, glow at full.
- Scroll: one T11 scrubbed glow-line draw per page (a hairline path drawing itself through a capability scene, stroke-dashoffset bound to view progress; reduced motion: fully drawn). Scenes reveal via T10 with the surfacing flavor. Maximum two rich scenes per page (the dolly counts as ambient, not rich).
- Micro: button halo breathing on hover (opacity only), card drift-toward-cursor, input inner glow, nav link glow dots. All glow transitions on opacity/box-shadow only, never filter.
- Signature moves (pick one): **Horizon crossing**: at the page's midpoint scene, the horizon glow line rises through the scene as the user scrolls, passing behind the content plane (scrubbed; reduced motion: static mid-scene); **Pressure gauge**: a circular hairline ring around the hero CTA that fills its stroke as the page is scrolled, completing at the final CTA (T15 flavored; reduced motion: full ring); **Fragment dock**: foreground fragments from earlier scenes drift into the final CTA scene and settle into a row, scrubbed over the last 150vh (reduced motion: row rendered assembled).

## Voice

- Calm, technical, slightly awed. Short sentences that trust the reader.
- Depth metaphors are seasoning, not structure: one per page. The product's actual mechanism carries the copy.
- Stats are surfaced alone: one number per scene, named plainly.
- Generic: "Powerful analytics for modern teams." In this voice: "The layer under your stack, lit."
- Generic: "Sign up free today!" In this voice: "Descend on the free tier. Resurface anytime."

## Hard don'ts

- Nearest slop neighbors: the purple-gradient AI startup page and the particles.js hero. No hue between 240 and 300 anywhere, ever, in any variant. No particle systems, no starfields, no floating dots.
- CSS layers only: no WebGL, no canvas, no three.js. If a brief seems to need 3D, it needs better planes.
- Maximum two light sources per viewport. A third glow means one of the first two was decoration.
- The dolly is ambient and subtle: layer ratios stay within 0.9 to 1.06. If parallax is noticeable as parallax, it is too strong.
- No blur on content. Blur exists only in the surfacing entrance (transient) and the nav chrome.
- Ember is not a second accent: it never glows, never sits on a CTA, appears at most twice per page.
- Dark here is blue-black with a green undertow (#051820). Never neutral grey-dark, never navy, never #000.
