# 17. Scrolly Atlas

> The design language of data journalism's best long reads: the page is a guided expedition, and scrolling is the act of traveling through it. Prose advances in numbered chapters down a narrow reading column while a pinned panel beside it evolves: a map gains a route, a diagram gains a layer, a chart gains a year. The visitor never feels "marketed to"; they feel walked through evidence by a patient narrator with a red pencil and a surveyor's habit of labeling everything. It flatters products whose pitch is a story with stakes: causes, curricula, data tools, anything where understanding precedes converting.

**Register:** light. **Density:** medium (a sparse reading column beside a working panel; whitespace serves comprehension, not mood). **Best for page types:** nonprofit, education, saas (data products), service, event.

## Tokens

```css
:root {
  --color-bg: #F7F4ED;         /* expedition cream, warm map paper */
  --color-surface: #FDFBF6;    /* raised panels, callout cards */
  --color-ink: #24221D;
  --color-ink-soft: #6C675C;
  --color-accent: #D64533;     /* cartographic red: routes, waypoints, CTAs */
  --color-accent-ink: #F7F4ED;
  --color-line: #DED8C8;

  --font-display: 'Source Serif 4 Variable', Georgia, serif;
  --font-body: 'IBM Plex Sans', 'Helvetica Neue', sans-serif;
  --font-mono: 'Sometype Mono', monospace;
  --scale-hero: clamp(2.8rem, 7.5vw, 6rem);
  --scale-h2: clamp(1.7rem, 3.2vw, 2.6rem);
  --scale-h3: 1.25rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 3px;
  --radius-surface: 6px;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.25, 0.9, 0.3, 1);  /* steady, unhurried arrival */
  --dur-fast: 150ms; --dur-base: 350ms; --dur-slow: 800ms;
}
```

Extension token (this language has a second functional color): `--color-data: #33628C;` cartographic blue, used ONLY for data layers, map strokes, and chart series. Red narrates and converts; blue measures.

Palette variants:

- **Night Survey:** bg `#1E211F`, surface `#262A27`, ink `#EDE9DC`, ink-soft `#9A968A`, accent `#E85A45`, data `#7BA3C9`, line `#3A3E3A`. For one page maximum per type; the expedition at night.
- **Glacier:** accent `#2B6E8F` (red and blue swap jobs: blue narrates, rust `#B65C38` measures), otherwise identical. For water, climate, and cold-climate stories.

## Typography rules

- `@fontsource-variable/source-serif-4` (use the opsz axis: display sizes at optical size 40+, captions at 8-12; weights 400, 600). `@fontsource/ibm-plex-sans` (400, 500). `@fontsource/sometype-mono` (400).
- Headlines: Source Serif 4 weight 600, `line-height: 1.05`, sentence case. Chapter headings carry a mono waypoint prefix ("03." in accent).
- Prose: the reading column is Source Serif 4 weight 400 at `--scale-body`, `line-height: 1.65`, measure 34-38ch. THIS IS THE LAW OF THE LANGUAGE: prose column never exceeds 38ch, never animates, never sits over texture.
- IBM Plex Sans is for apparatus: labels, callouts, buttons, nav, captions, table text. It never sets paragraphs of narrative.
- Sometype Mono is for coordinates, dates, figures, axis labels, waypoint numbers, and the progress rail. `font-feature-settings: 'tnum' 1` wherever figures stack.

## Layout system

- Two-track grid: a 34-38ch prose track and a panel track, 60/40 favoring the panel on desktop (`grid-template-columns: minmax(0, 3fr) minmax(0, 2fr)` reversed per chapter if desired). Max-width 1320px, 32px gutters.
- The pinned panel composition (the heart): the chapter section is a tall wrapper (2.5 to 3 viewport heights maximum); inside it the panel is `position: sticky; top: <nav height + 24px>`, and 2-4 prose "steps" scroll past. Each step carries `data-step="n"`; when a step crosses 50% viewport, the panel advances to state n. States are declarative (classes on the panel), so the panel works at any scroll speed and lands correctly on reload mid-page.
- Mobile: the panel un-sticks and interleaves (panel state n renders inline before its step's prose). Spec each chapter's mobile order explicitly; do not rely on CSS order alone for meaning.
- Waypoint apparatus: every chapter opens with a mono waypoint row: number, title, and a coordinate-flavored label ("CH. 03 / 41.39 N, 2.17 E" for flavor, fictional). The progress rail (see Motion) mirrors these.
- Grid violation options (pick one per page): a full-bleed map moment where the panel escapes its track and takes the whole viewport for one chapter; a pull-stat that straddles both tracks; the hero route line exiting the hero's bounds and entering chapter one.
- Annotation callouts: `--color-surface` cards with 1px line, a leader line (SVG) connecting them to the referenced point in the panel. Max two visible at once.

## Texture and background recipe

- Base: flat `--color-bg`.
- Contour lines (the signature texture, panels and hero only, never behind prose): inline SVG of 4-6 nested irregular closed paths, stroke `--color-line`, stroke-width 1, no fill, opacity 0.5. Generate paths by hand-drawing blobby concentric rings; do not use turbulence filters here (contours are drawn, not noisy).
- Dotted route paths: SVG polyline, stroke `--color-accent`, `stroke-dasharray: 2 6`, `stroke-linecap: round`, width 2. Waypoint dots: 6px filled circles in accent with a 2px bg-colored ring.
- Graph paper for chart zones: `background-image: linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px); background-size: 32px 32px;` at 40% opacity, inside panel bounds only.
- Panels get `--radius-surface` and a 1px line border. No shadows anywhere; this language separates by border and paper tone.

## Component treatments

- **Nav:** slim bar, wordmark left in Source Serif 600, chapter links as mono waypoint numbers right. On scroll, the active chapter number fills accent. Sticky, bottom 1px line.
- **Progress rail:** fixed left margin (desktop only), a 1px vertical line with a dot per chapter; the traveled portion of the line is accent, dots fill as chapters pass, current dot 2x scale. Mono chapter number floats by the current dot. This is T15 and it is mandatory on every page in this language.
- **Buttons:** Primary: accent bg, accent-ink text, IBM Plex Sans 500, `--radius-interactive`, label plus a small route-arrow SVG that draws on hover (T11 flavored, 200ms). Hover deepens to `#BC3A2A`. Focus: 2px accent outline offset 2px. Secondary: 1px ink border, transparent, hover gains bg surface.
- **Links:** in prose, accent color with a dotted underline (`text-decoration-style: dotted`); on hover the underline goes solid. Apparatus links use T22.
- **Cards/callouts:** surface bg, 1px line, radius, mono caption row on top. Hover (when linked): border-color to ink.
- **Forms:** boxed inputs, 1px line, surface bg, mono entered text; focus swaps border to accent and the label's waypoint dot fills. Donation/enrollment forms get a mini progress rail of their own (fields as waypoints).
- **Tables:** ruled rows, mono figures, blue for data emphasis, red never appears in tables except a total row.
- **Footer:** the expedition's end matter: a mono colophon ("SURVEYED 2026 / 7 CHAPTERS / 4,218 WORDS"), source-style listing of links, and a final small map contour.

## Motion signature

- `--ease-signature: cubic-bezier(0.25, 0.9, 0.3, 1)`: steady approach, gentle stop, like a cartographer setting down a pen. Nothing snaps, nothing springs.
- Entrance: T01 on the hero apparatus (waypoint row, headline, route start) with the hero route line beginning its draw (T11) as the page settles. Prose does not animate, ever, including on load.
- Scroll (the richest layer, two signatures minimum per page):
  1. **The evolving panel** (T12): each chapter's pinned panel steps through declarative states as prose steps pass. State changes animate only the new layer (a route segment draws, a chart series fades and draws, a region fills at 20% accent) over `--dur-base`. The panel never moves; its contents change.
  2. **Route draws** (T11): every route/leader/axis line enters by `stroke-dashoffset` scrub or trigger. Native `animation-timeline: view()` with IntersectionObserver fallback per 02-MOTION section 5.
  - Plus mandatory T15 progress rail, and T05 counters on data pull-stats (with mono units).
- Micro: waypoint dots pulse once (single 1.4x scale, 300ms) when their chapter becomes current; button route-arrows draw on hover; callout leader lines draw when callouts enter.
- Signature moves (pick one): **Full-bleed crossing** (one chapter's panel expands to full viewport while pinned, then returns to its track); **The traveled line** (a single continuous route line that connects every chapter, drawn progressively across the entire page, passing through each panel); **Waypoint stamp** (on primary CTA click, a waypoint dot stamps next to the button and the progress rail gains a final dot, marking the visitor's own position in the story).
- Reduced motion: panels render each state inline as static figures (the sticky wrapper collapses to sequential figures with captions), all lines pre-drawn, counters final, rail static with all dots visible. The story must read perfectly as a plain illustrated article.

## Voice

- Narrative declaratives with concrete geography and time: "In 2019, the clinic served 312 families. Then the river moved."
- Numbers are waypoints, not boasts; they arrive inside sentences, sourced and specific.
- Chapter titles are short noun phrases: "The gap", "What forty dollars does", "Year three".
- Generic: "Making an impact together." In this voice: "Follow one donation from your card to a classroom in Kisumu."
- Generic: "Powerful analytics for modern teams." In this voice: "Chapter one: your data, mapped. Chapter four: the decision it changed."

## Hard don'ts

- Nearest slop neighbor: "NYT-scrollytelling imitation with scroll-jacking". The difference is discipline: native scroll ALWAYS, no wheel hijacking, no smooth-scroll libraries, no snapping sections.
- Prose is never pinned, never animated, never wider than 38ch, and never pinned against for more than 3 viewport heights of wrapper.
- No full-screen background video. No autoplaying anything.
- The map/diagram is bespoke inline SVG built for this story. Never an embedded iframe map, never a screenshot of Google Maps, never a stock globe.
- Red and blue never trade jobs mid-page (red narrates and converts; blue measures), except via the Glacier variant which swaps them wholesale.
- Do not add chapters without panel payoff; a chapter whose panel never changes is a section, not a chapter, and belongs in plain layout.
- No parallax on prose or panels; depth here is informational, not spatial.
- Counters and stats must trace to the story's fictional sources; a floating "10x better" pull-stat with no chapter context is banned.
