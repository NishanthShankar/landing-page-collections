# 19. Grain Cinema

> The design language of a title sequence: the page as the opening credits of a film that happens to be about a product. Content lives inside a widescreen band between letterbox bars; type arrives like title cards, engraved and tracked wide; a timecode runs in amber at the frame's edge; grain breathes over everything at 8 frames a second. It borrows the authority of cinema without borrowing its chrome: no players, no carousels, no streaming-app furniture. It flatters premieres, studios, games, spirits, and anything sold on atmosphere and anticipation.

**Register:** dark. **Density:** sparse (one title card of meaning per moment; the dark is allowed to be empty). **Best for page types:** event (film, premieres), portfolio, prelaunch (games, media), ecommerce (spirits), service (studios).

## Tokens

```css
:root {
  --color-bg: #0A0A0B;         /* projection-room black */
  --color-surface: #131315;    /* raised slates, cards */
  --color-ink: #E8E8EA;        /* screen silver */
  --color-ink-soft: #8A8A90;
  --color-accent: #E0A458;     /* timecode amber */
  --color-accent-ink: #0A0A0B;
  --color-line: #26262A;

  --font-display: 'Cinzel', 'Times New Roman', serif;
  --font-body: 'Epilogue', 'Helvetica Neue', sans-serif;
  --font-mono: 'Azeret Mono', monospace;
  --scale-hero: clamp(2.6rem, 7vw, 6.5rem);
  --scale-h2: clamp(1.6rem, 3vw, 2.5rem);
  --scale-h3: 1.1875rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;
  --radius-surface: 2px;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.33, 0, 0.2, 1);  /* a dissolve, not a gesture */
  --dur-fast: 160ms; --dur-base: 400ms; --dur-slow: 800ms;
}
```

Palette variants:

- **Nitrate:** ink warmed to `#EDE6D8`, accent `#D8B36A`, surface `#141210`. Older stock; for heritage and spirits briefs.
- **Chrome Reel:** accent cooled to steel `#9FB4C7` with amber demoted entirely (timecode included), ink `#E6EAEE`. For games and tech-adjacent briefs; the one variant where amber disappears.

## Typography rules

- `@fontsource/cinzel` (400, 700; the engraved title face, capitals only by design). `@fontsource/epilogue` (300, 400). `@fontsource/azeret-mono` (400).
- Title cards: Cinzel 400 (700 for the single most important card per page), all caps by nature, `letter-spacing: 0.14em`, `line-height: 1.15`, centered. Long headlines break into stacked short lines like credits, never wrap ragged.
- Body: Epilogue 300 (400 below 1rem), `line-height: 1.65`, measure 60ch, left-aligned. Body never sets in caps and never letterspaces.
- Timecode and slate apparatus: Azeret Mono, `--scale-small`, `font-feature-settings: 'tnum' 1`. Section eyebrows are slates: "SCENE 04 / TAKE 01" in mono, ink-soft, with the scene number in accent.
- Credit blocks: paired lines with role above name (role: Epilogue 300 small caps spacing, ink-soft; name: Cinzel 400), centered, used for team, features, and pricing tiers alike.

## Layout system

- The letterbox composition (the law): primary content lives in a widescreen band. Spec: a full-viewport section whose inner frame is `aspect-ratio: 2.39 / 1` (max-height 78vh, centered); the space above and below reads as bars in pure `#000` (2% darker than bg so the frame is perceptible). Hero and each major section are framed this way; connective sections (prose, FAQ) may run unframed on bg between bands.
- Inside the frame: single-focus composition, centered title cards or a lone specimen (bottle, poster, artifact) with its credit block. One idea per frame.
- 12-column underlying grid, max-width 1400px; the frame ignores columns, connective sections obey them.
- Grid violation options (pick one per page): the timecode strip escaping the frame into a bar (the only element allowed to sit ON the letterbox); one frame breaking aspect to full-bleed for the climax section; a credit block that walks off the frame's bottom edge into the next section.
- Vignette lighting inside frames: `background: radial-gradient(ellipse 75% 90% at 50% 45%, #131315 0%, #0A0A0B 78%);` per frame, adjusted per scene.

## Texture and background recipe

- Film grain (the signature): an SVG turbulence tile overlaid on frames only, never on connective prose sections. Recipe: `feTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='2'`, matrixed to white speckle, tile 160px, applied via a pseudo-element at opacity 0.06 (hard cap 0.08). Optional animated grain: 3 pre-generated tiles swapped by a `steps(3)` keyframe at 8fps equivalent (375ms per frame); stops entirely under reduced motion.
- Letterbox bars: pure `#000`, no texture, no content except the escaped timecode (see violations).
- Hairlines: `--color-line` 1px rules above and below connective sections.
- Slate cards: `--color-surface` with a 1px line and a mono header row; corners get 6px right-angle ticks (clapper-board flavor) in line color.
- No red anywhere. No neon. Light is silver, warmth is amber, shadow is black.

## Component treatments

- **Nav:** nearly invisible: wordmark in Cinzel small, links in Epilogue 300; sits in the top letterbox bar region. On scroll it gains the timecode at right (see Motion). No background change, just a 1px bottom line fading in.
- **Buttons:** Primary: amber bg, `--color-accent-ink` text, Epilogue 400, letterspaced 0.08em caps, square corners; hover brightens to `#EAB56E` with a 300ms dissolve, never a sweep. Focus: 1px amber outline at 3px offset. Secondary: 1px silver line, silver text; hover raises text to full ink and the line to ink.
- **Links:** silver with amber underline appearing as a dissolve (opacity, not draw), 200ms.
- **Cards/surfaces:** slate cards as above; hover deepens the vignette inside the card (a radial gradient pseudo-element gaining 0.15 opacity).
- **Forms:** underline inputs on dark, mono entered text, labels as slate eyebrows; focus lifts the underline to amber with a soft 4px amber glow at 10% opacity. Errors in mono, prefixed "RETAKE:".
- **Tables/lists:** credit-block styling for feature lists; ruled mono tables for specs and schedules, amber only on the row the visitor hovers.
- **Footer:** the end credits: centered credit blocks scrolling nowhere (static), a final slate ("FIN / SHOT ON FOUR SECTIONS / 2026"), and links in Epilogue 300.

## Motion signature

- `--ease-signature: cubic-bezier(0.33, 0, 0.2, 1)` and a house rule: opacity leads every transition. Things dissolve in place; they rarely travel. Travel distance cap: 10px.
- Entrance, the signature (T38 letterbox reveal): the hero loads as full black; the bars part from the horizontal center to their resting positions over 900ms while the timecode runs up from 00:00:00:00; the title card then dissolves in (T02 flavored as a title card: lines appear whole, 150ms apart, no per-word masks). Total choreography under 1200ms.
- Scroll (two signatures minimum per page):
  1. **Scroll timecode** (T11): the nav timecode maps overall scroll progress to HH:MM:SS:FF. Spec: `t = scrollY / (docHeight - viewport)`, total runtime fixed at 2 minutes 30 seconds of fictional footage, frames at 24fps: `totalFrames = t * 150 * 24`, rendered as `00:0M:SS:FF` with tabular numerals, rAF-throttled and skipped when off-screen.
  2. **Scene dissolves**: each frame section enters as a cross-fade: the outgoing scene's grain layer holds while the incoming frame fades from black over 800ms (opacity only, triggered at 30% visibility, never scrubbed). Connective sections use quiet T10 with dissolve-only reveals.
  - Optional third: T14 atmosphere parallax inside a frame (specimen layer at 0.92x scroll rate), one frame maximum.
- Micro: button and link dissolves as specced; slate eyebrows type their scene number in 3 steps (mono, steps(3), 240ms) when entering; card vignette hovers.
- Signature moves (pick one): **The escaped timecode** (grid violation and motion in one: the timecode leaves the nav and rides the bottom bar during the climax section, returning after); **Projector flicker** (once, at the climax frame's entrance: two 40ms opacity dips via steps(), then steady; never repeated, removed under reduced motion); **End-slate stamp** (on final CTA click, a slate card snaps shut over the button: 2-frame rotation from -4deg, mono "SCENE SAVED", then the form).
- Reduced motion: bars open instantly, timecode renders static at 00:02:30:00, dissolves become instant swaps, grain static (single tile), flicker removed. The page must feel like a printed program, not a broken film.

## Voice

- Title-card economy: the fewest words that survive being engraved. Headlines rarely exceed six words.
- Anticipation over hype: name the date, the place, the thing; let restraint carry the promise.
- Slate apparatus does the organizing ("SCENE 03 / THE CELLAR"), so headlines never need to say "Features" or "About".
- Generic: "An unforgettable evening awaits!" In this voice: "ONE NIGHT. FOUR REELS. DOORS AT SEVEN."
- Generic: "Premium small-batch whiskey." In this voice: "BARREL 41. BOTTLED WINTER 2026. 212 EXIST."

## Hard don'ts

- Nearest slop neighbor: "Netflix-clone dark UI". This language is print-title craft, not streaming chrome: no card carousels, no hover-scale poster rows, no autoplay video, no progress-bar UI, and no red.
- Amber holds exactly three jobs: timecode, slate scene numbers, primary CTA. A fourth appearance is a violation (Chrome Reel variant: steel inherits the same three jobs).
- Grain opacity never exceeds 0.08, never covers connective prose sections, and never animates faster than 8fps steps.
- Dissolves never gate content longer than 800ms, and nothing waits for a dissolve to become readable.
- Cinzel never sets body copy, never letterspaces beyond 0.2em, and never appears in lowercase (it has none worth using).
- No lens flares, no bokeh circles, no film-strip sprocket clip art, no VHS static (wrong medium entirely).
- The letterbox is composition, not decoration: if a section's content ignores the frame, the frame must not be drawn around it.
- Never scroll-scrub the scene dissolves; scenes cut or dissolve on entry, at the film's pace, not the finger's.
