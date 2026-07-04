# 25. Pixel Arcade

> The design language of an 8-bit cabinet standing in a dark arcade, rebuilt by someone with modern typographic manners. Sprites are drawn a pixel at a time, scores tally in stepped digits, and nothing on the page is allowed to move smoothly: motion happens in frames, the way it did at 60Hz on a 1MHz machine. Underneath the play is strict discipline: a four-color sprite palette, readable modern body type, and HUD chrome used as section apparatus. It flatters products that promise fun with craft: games, hackathons, studios, collectibles.

**Register:** dark. **Density:** dense (HUD chrome, sprites, and labels populate the frame; the dark keeps it breathable). **Best for page types:** prelaunch (games), event (hackathons, expos), mobile-app, portfolio (game studios), ecommerce (collectibles).

## Tokens

```css
:root {
  --color-bg: #0A1220;         /* cabinet navy, not black */
  --color-surface: #111B2E;
  --color-ink: #EDF2F7;
  --color-ink-soft: #93A1B5;
  --color-accent: #35D0E0;     /* sprite cyan. The only CTA color. */
  --color-accent-ink: #0A1220;
  --color-line: #22314A;

  /* Sprite extension tokens: sprites, badges, HUD only. Never CTAs. */
  --color-sprite-red: #FF3B3B;
  --color-sprite-yellow: #FFD23F;

  --font-display: 'Silkscreen', monospace;
  --font-body: 'IBM Plex Sans', 'Helvetica Neue', sans-serif;
  --font-mono: 'Silkscreen', monospace;  /* HUD labels double as the mono voice */
  --scale-hero: clamp(2.2rem, 6.5vw, 4.8rem);   /* pixel faces read larger; scale restrained */
  --scale-h2: clamp(1.4rem, 2.8vw, 2.2rem);
  --scale-h3: 1.125rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.75rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;     /* pixels have no curves */
  --radius-surface: 0;
  --line-weight: 2px;          /* pixel borders are chunky */

  --ease-signature: steps(4, end);  /* THE law: this language does not tween */
  --dur-fast: 160ms; --dur-base: 320ms; --dur-slow: 640ms;  /* multiples of the frame */
}
```

Palette variants:

- **Player Two:** accent `#7CE86A` (sprite green), sprite-red `#FF5CA8` (magenta), sprite-yellow `#FFD23F` unchanged. The konami easter egg (see motion) swaps to this variant.
- **Vs. Mode:** bg `#160D0D` warm dark, surface `#221414`, accent `#FFB03B`, line `#3A2424`. For competitive or event briefs.

## Typography rules

- `@fontsource/silkscreen` (400, 700). `@fontsource/ibm-plex-sans` (400, 500).
- **Pixel type law.** Silkscreen appears at exactly two scales: LARGE (headlines at `--scale-hero`/`--scale-h2`, where the pixel grid reads as intentional monument) and TINY (HUD labels at `--scale-small`, uppercase, where it reads as cabinet chrome). It NEVER sets paragraphs, buttons longer than two words, or any text between 1rem and 1.4rem, where pixel faces read as rendering errors.
- Headlines: Silkscreen 700, uppercase, `line-height: 1.1`, no letter-spacing adjustments (the grid is the spacing). Render with `-webkit-font-smoothing: none` where supported so edges stay hard.
- Body: IBM Plex Sans 400, `line-height: 1.6`, max measure 62ch, `--color-ink`. The modern counterpoint that keeps the page readable; 500 for emphasis and UI labels.
- HUD apparatus: section labels formatted as cabinet chrome in Silkscreen tiny: "WORLD 2-1", "SCORE 004250", "HI-SCORE", "1UP". Scores always render with leading zeros to 6 digits, `--color-sprite-yellow`.

## Layout system

- 12-column grid, max-width 1280px, 24px gutters, but the visible organizing metaphor is the **screen frame**: main sections sit inside a 2px `--color-line` pixel border with an 8px inset second border at 40% opacity (the bezel).
- HUD bar: a persistent top strip inside the hero (below nav) carrying HUD labels left (WORLD / stage name) and score right. Section transitions may reuse the HUD strip as dividers ("WORLD 2-2" introduces section two).
- Characteristic moves: a sprite walking the baseline of a section rule; stats presented as a scoreboard table; features as "power-ups" in framed tiles with 8x8 sprites; a level-select row for navigation anchors.
- Grid violation options (pick one per page): one sprite breaking out of its screen frame, half outside the bezel; the hero headline's final character rendered as an 8x8 sprite instead of a letter; a health bar crossing a section boundary vertically.
- Density: sections padded 64 to 96px; frames padded 24 to 40px inside. Dense is right; cluttered is not: max one idle sprite animation per viewport.

## Texture and background recipe

- Base: flat `--color-bg`.
- **Dither recipe** (gradients are banned; dither instead): a two-tone checkerboard band where a color transitions: `background: repeating-conic-gradient(var(--color-surface) 0% 25%, var(--color-bg) 0% 50%) 0 0 / 8px 8px;` used as a 24 to 48px tall strip at panel edges, evoking 8-bit sky gradients.
- **Scanline hint:** `repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0 1px, transparent 1px 4px)` at panel level only, never page level, and 4px pitch (03-terminal uses 3px at higher opacity page-wide with curvature vignette; this language has NO curvature and NO glow).
- **8x8 sprite recipe** (CSS box-shadow pixel art): one 8x8px element, each lit pixel a `box-shadow` entry at `(col*8)px (row*8)px 0 var(--color)`. Worked example, a coin (8px scale): pixels at rows 1-6 forming a circle in `--color-sprite-yellow` with two `#B98F1E` shade pixels bottom-right and one `#FFF3C4` glint pixel top-left. Author sprites on grid paper first; 3 colors per sprite maximum. SVG `<rect>` grids are the alternative when the sprite must scale crisply (`shape-rendering: crispEdges`).
- **Pixel border:** `box-shadow: 0 -2px 0 var(--color-line), 0 2px 0 var(--color-line), -2px 0 0 var(--color-line), 2px 0 0 var(--color-line);` produces the stepped-corner cabinet frame (corners read as notched, not rounded, not mitered).
- **Health/progress bar:** a 12x1 row of 8px cells, filled cells `--color-accent`, empty cells `--color-line`, 2px gaps. No smooth fills; cells flip whole.

## Component treatments

- **Nav:** cabinet marquee strip: wordmark in Silkscreen tiny 700, links in IBM Plex Sans 500 small size, active link prefixed by a blinking 8px cursor pixel in accent (1s steps(1)). Sticky, bottom pixel border.
- **Buttons:** Primary: accent fill, `--color-accent-ink` text, IBM Plex Sans 500 (readable) or Silkscreen tiny for two-word CTAs, pixel border in a darkened accent, and a 4px hard bottom edge (`box-shadow: 0 4px 0 #1A7E8A`). Hover: T39 glitch step (two-frame 2px x-offset). Active: the button drops 4px onto its edge (translate steps(1), the arcade button press). Focus: 2px `--color-sprite-yellow` outline offset 2px (yellow is permitted for focus as HUD chrome).
- **Links:** accent, underlined with a 2px offset underline; hover steps the underline to dashed 4px segments.
- **Cards/surfaces:** framed tiles: surface fill, pixel border, an 8x8 sprite in a corner, a Silkscreen tiny label strip. Hover on linked tiles: the tile's sprite plays its 2-frame idle and the border flashes accent for one frame.
- **Forms:** inputs as inset screens: surface fill darkened 30%, pixel border, blinking block caret feel via `caret-color: var(--color-accent)`; focus flips the border to accent whole (no transition). Valid: an 8x8 check sprite pops in (scale steps(2)); error: the input shakes 2px twice in steps(2) and a sprite-red tiny label appears: "TRY AGAIN".
- **Tables:** scoreboards: Silkscreen tiny heads, IBM Plex Sans cells, pixel rules, the leading row marked "HI-SCORE" in yellow.
- **Footer:** the attract screen: "GAME OVER" or "CONTINUE?" in Silkscreen LARGE, link columns in Plex, a final blinking "PRESS START" line (the primary CTA repeated), and a colophon HUD line ("CREDITS 01").

## Motion signature

- `--ease-signature: steps(4, end)` and its siblings steps(1), steps(2). **The frame law: nothing tweens.** Any motion using a smooth cubic-bezier is a build error in this language. Transforms snap to a 2 or 4px grid (T40).
- Entrance: the hero assembles as a boot sequence: HUD strip appears first (instant), headline arrives in 3 stepped frames (opacity 0, 0.5, 1 via steps), the hero sprite drops in on the pixel grid (T40, 4px steps), score tallies from 000000 (T05 stepped, 12 ticks). Total under 900ms.
- Scroll: T10 role reveals executed in steps (headings appear in 2 frames, frames' borders flash on arrival). Rich sections, up to two: **Level progress** (T15: the scroll progress bar as the health-bar element, cells filling one by one as the page scrolls, scrubbed); **Sprite walk** (T11: an 8x8 walker sprite traverses a section rule, position scrubbed to scroll, 2-frame walk cycle at 8px strides); T18 sticky stack may present "worlds" (feature panels) as stacked screens.
- Micro: button press drop; glitch hovers (T39); tile sprite idles (2-frame, 600ms steps(2), max one playing per viewport, paused until hovered or in view); blinking cursors at 1s steps(1).
- Signature moves (pick one): **Boot sequence** (above); **Insert coin**: on primary CTA click, a coin sprite drops into a slot beside the button in 4 frames and the score increments by 100; **Konami swap**: the specced easter egg: arrow-up twice, arrow-down twice, left, right, left, right on the keyboard swaps the palette to the Player Two variant with a single full-frame flash (documented in the page's `_page.js` header comment; never interferes with normal keyboard navigation and ignores keys typed inside inputs).
- Reduced motion: idles stop on frame 1, blinks hold visible, boot renders complete, walkers stand at their scroll position statically, score shows final value. Stepped motion is NOT exempt from reduced motion; frames are still motion.

## Voice

- Cabinet brevity: HUD labels are terse and uppercase; body copy is modern, warm, and slightly wry in Plex.
- Game grammar is allowed as apparatus, not as forced puns: levels, worlds, scores, continues. One "PRESS START" per page.
- Numbers as scores: "4,208 players in the last playtest" renders as a tally.
- Generic: "Join our beta today!" In this voice: "PLAYTEST 03 OPENS SOON. 512 slots. Save yours." (CTA: "PRESS START")
- Generic: "Powerful tools for game developers." In this voice: "Ship your build Friday. The pipeline takes four minutes."

## Hard don'ts

- Nearest slop neighbor: the retro gaming template (Press Start 2P for everything, pure black bg, rainbow neon, CRT filters). The differences: pixel type at two scales only with a modern body face, a four-color sprite discipline on cabinet navy, and the frame law. If a paragraph is set in pixels, the page failed.
- Pixel type never between 1rem and 1.4rem, never in paragraphs, never in forms.
- The sprite palette never exceeds cyan, red, yellow plus navy tones; a fifth hue is a build error. Red and yellow never color CTAs.
- No CRT curvature, no phosphor glow, no page-level scanlines: those belong to 03-terminal-phosphor. This language is the CABINET, not the tube.
- Nothing tweens smoothly. If a reviewer finds a cubic-bezier transition, the page fails review.
- No copyrighted sprite silhouettes: no plumbers, no ghosts, no invader rows, no blocks arrangement that reads as Tetris. All sprites are original 8x8 or 16x16 compositions.
- No chiptune autoplay, no sound at all without an explicit user toggle.
- Dense never means noisy: one idle animation per viewport, one easter egg per page.
