# 16. Bento Console

> The design language of the product's own console doing the marketing. The page is a dark graphite workbench onto which modular panels assemble: a live metric here, a log excerpt there, a sparkline, a toggle row, a mini-map. Nothing is a screenshot; everything is the interface rebuilt in miniature and running. Amber data glows against near-black like a well-lit instrument cluster at night. It flatters products that live in dashboards: developer tools, smart devices, operations software, product-led SaaS.

**Register:** dark. **Density:** dense (panels pack tight; the discipline is in what each panel contains, not in air between them). **Best for page types:** saas (product-led), mobile-app, hardware (smart devices), prelaunch (devtools).

## Tokens

```css
:root {
  --color-bg: #131519;         /* workbench graphite */
  --color-surface: #1B1E24;    /* panel */
  --color-ink: #E9EAEC;
  --color-ink-soft: #8B909A;
  --color-accent: #FFB454;     /* instrument amber */
  --color-accent-ink: #131519;
  --color-line: #2A2E36;

  /* Data semantics only. Never decoration. */
  --color-positive: #7FD08A;
  --color-negative: #E5484D;

  --font-display: 'Familjen Grotesk', sans-serif;
  --font-body: 'Familjen Grotesk', sans-serif;
  --font-mono: 'Fira Code', monospace;
  --scale-hero: clamp(2.6rem, 7vw, 5.5rem);
  --scale-h2: clamp(1.5rem, 3vw, 2.4rem);
  --scale-h3: 1.125rem;
  --scale-body: 1rem;
  --scale-small: 0.78125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 8px;
  --radius-surface: 14px;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.22, 1, 0.36, 1);  /* a switch with a good detent */
  --dur-fast: 130ms; --dur-base: 300ms; --dur-slow: 650ms;
}
```

Palette variants (swap the full color group):

- **Signal Green:** accent `#9BE15D`, accent-ink `#131519`, everything else identical. For infra and monitoring briefs; positive shifts to `#5BC4CE` to avoid colliding with the accent.
- **Daylight Bench:** bg `#EDEEF0`, surface `#FFFFFF`, ink `#1B1E24`, ink-soft `#676D78`, accent `#C2410C` (burnt amber for light contrast), line `#D8DBE0`, positive `#1F7A3D`, negative `#B42328`. The rare light console; one page per type maximum.

## Typography rules

- `@fontsource/familjen-grotesk` (400, 500, 700). `@fontsource/fira-code` (400, 500) with `font-feature-settings: 'calt' 1` so `->` and `=>` ligate inside data panels.
- Headlines: Familjen Grotesk 700, `letter-spacing: -0.02em`, `line-height: 1.05`. The hero headline lives OUTSIDE panels, on the bench itself; panel titles are 500 at `--scale-h3`.
- Mono is for data content only: metrics, log lines, timestamps, keys, units. Never for headings, never for body prose. `font-feature-settings: 'tnum' 1` on all figures.
- Panel micro-labels: 500, `--scale-small`, uppercase, `letter-spacing: 0.09em`, `--color-ink-soft`.
- Big stats: Familjen Grotesk 700 at `--scale-h2`+ with the unit suffix in mono `--scale-small` baseline-aligned ("184<span>ms</span>").

## Layout system

- The bento grid: CSS grid, 12 columns, max-width 1280px, 12px gaps (tight; panels read as one instrument cluster). Panels span 3 to 8 columns and 1 to 2 rows; at least four distinct span sizes per composition.
- **The content-diversity law:** a bento composition must contain panels of genuinely different content types. From the panel menu: big stat with delta, sparkline or area chart, log excerpt (3 to 5 lines), toggle/config row, mini-map or topology diagram, progress/quota bar, event feed, keyboard-shortcut strip, status lamp row. Never two adjacent panels of the same type; never three of the same type per composition.
- Maximum 8 panels per viewport. Two bento compositions per page maximum; other sections are open bench (headline + prose + a single wide panel).
- Grid violation options (pick one per page): one panel rotated 1.5deg with a "calibration" mono note; the hero stat panel spanning out of the grid's right edge to the viewport; one panel intentionally "detached" below the grid with a dashed outline, styled as a dragged tile.
- Real-data realism rules: numbers non-round (`4,182` not `4,000`), timestamps plausible and internally ordered, units always present, log lines reference the fictional product's actual nouns. Fake data that reads fake is a build failure.

## Texture and background recipe

- Base: flat `--color-bg` with a barely-there bench glow behind the primary composition: `radial-gradient(ellipse 70% 50% at 50% 30%, rgba(255,180,84,0.05), transparent 70%)`. One per page.
- **Panel:** `--color-surface`, `--radius-surface`, `border: 1px solid var(--color-line)`. Active or featured panel adds an inner glow: `box-shadow: inset 0 0 0 1px rgba(255,180,84,0.25), inset 0 1px 12px rgba(255,180,84,0.06)`.
- **Grid dots:** inside diagram/map panels only: `background-image: radial-gradient(circle, #2A2E36 1px, transparent 1px); background-size: 16px 16px`.
- **Scanline shimmer** is banned here (that is language 03). Panels are matte.
- Status lamps: 8px circles with a 2px glow of their own color at 40% opacity; amber for attention, positive/negative for their semantics only.

## Component treatments

- **Nav:** a slim bench rail: wordmark 500 left, links 400 center-right, and a live status chip right (`● all systems go` with a positive lamp; the one permitted always-on element). Sticky, bg with 1px bottom line; no blur.
- **Buttons:** Primary: amber bg, `--color-accent-ink` label 500, `--radius-interactive`; hover brightens to `#FFC170` and lifts 1px; active presses flat with an inset shadow (the detent). Secondary: transparent, 1px line border; hover: border warms to amber, text to ink. Focus: 2px amber outline at 2px offset.
- **Links:** `--color-ink` with amber T22 underline draw; external links suffix a mono `->` (ligature).
- **Cards/surfaces:** the panel treatment above. Hover (interactive panels only): translateY(-2px), border-color eases toward amber, `--dur-fast`. Never scale, never glow-explosion.
- **Forms:** inputs as panels-in-miniature: `--color-surface` darkened to `#171A1F`, 1px line, `--radius-interactive`, mono entered text; focus: amber 1.5px ring plus label warming from ink-soft to ink (T25). Toggles are the showcase: a 36x20 track that moves the thumb with the detent easing and flips its lamp color.
- **Tables/lists:** log-style: mono, zebra via `#171A1F` alternate rows, timestamps in ink-soft, the delta column in positive/negative.
- **Footer:** the bench's end: a wide quiet panel with link columns 400, a mono build line ("v2.4.1 / built 2026-07-04 04:12 UTC / all checks passing" with a positive lamp).

## Motion signature

- `--ease-signature: cubic-bezier(0.22, 1, 0.36, 1)`: a quality switch: fast travel, one clean detent, no bounce.
- Entrance: **the assembly** (T01 flavored): panels rise 14px + fade in strict reading order at 40ms steps, each panel's border drawing from 0 to full opacity 80ms after its body lands; the hero headline line-masks (T02) while the first big stat counts up (T05, 900ms, tabular).
- Scroll (at least two rich moments):
  1. **Sparkline draw** (T11): every chart panel draws its line via `stroke-dashoffset` bound to the panel's view progress (`animation-timeline: view()`, observer play-once fallback), area fill fading in after the line completes.
  2. **Console walkthrough** (T12): one pinned section where the same panel cluster steps through 3 states (e.g. incident detected, diagnosed, resolved) as the user scrolls; state changes flip lamps, swap log lines, and re-count stats. Sticky composition, no scroll-jacking.
  3. Optional third: T18 sticky stack for capability deep-dives, each a bench section with one wide panel.
- Micro: button detents, toggle flips, panel hover lift + border warm, input rings, row hovers. Every interactive element has a state change; a console with dead controls is a mockup.
- **The live panel:** exactly one panel per page may self-update on a loop: a log line appending every 3 to 5s (max 6 lines, then recycles) or a metric drifting by realistic deltas. It pauses when off-viewport (observer) and under reduced motion renders a static final state.
- Signature moves (pick one per page): **The assembly** (default entrance, above, done immaculately); **Detach and dock**: the grid-violation "dragged tile" animates from its detached position into its grid slot when the section enters view; **Query flow**: a mono command types into a fake prompt panel (T04, once) and the surrounding panels update in response, 200ms apart.
- Reduced motion: assembly renders complete, counters show finals, sparklines drawn, pinned walkthrough shows its final state with all three states listed statically below, live panel frozen with a "paused" mono note. Verify by toggling the OS setting.

## Voice

- An operator talking to an operator: verbs, objects, outcomes. No wonder, no delight-speak.
- Every claim carries an observable: "Rollbacks in 40 seconds, logged" not "Deploy with confidence."
- Mono voice inside panels is terse and lowercase (`deploy 4182 ok / 1.8s`); prose voice outside panels is full sentences.
- Generic: "Monitor everything in one powerful dashboard." In this voice: "Every service, one bench. 90 days of history under every number."
- Generic: "Get started in minutes!" In this voice: "brew install, two env vars, first trace in 4 minutes."

## Hard don'ts

- Nearest slop neighbor is EXACTLY the Product Hunt bento trend (the one 67% of top SaaS sites now run): white identical cards on grey, indigo accents, icon + title + blurb repeated nine times. The differences are non-negotiable: dark graphite bench, amber (never indigo, never purple), content-diverse panels under the diversity law, and data realism. If every panel could swap content with its neighbor, the composition has failed.
- Never more than 8 panels per viewport, never more than two bento compositions per page.
- Positive and negative colors mark data semantics only: never used for buttons, headings, badges, or decoration.
- No emoji in panels, no icon-in-rounded-square panel headers, no illustration mascots on the bench.
- No screenshots: every interface fragment is rebuilt as HTML/SVG at panel scale.
- The live panel is singular. Two self-updating elements make the page feel haunted.
- No glassmorphism, no neon glows beyond the specified lamp and inner-glow values, no purple anywhere including charts.
