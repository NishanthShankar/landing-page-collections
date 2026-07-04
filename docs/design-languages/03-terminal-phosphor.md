# 03. Terminal Phosphor

> The design language of a CRT phosphor terminal that grew a marketing budget without growing shame about its origins. One monospace family does everything from hero type to footnotes. Light is the medium: characters glow, cursors blink, output arrives in the order a machine would print it. The page feels like watching a competent operator work: no decoration, total legibility of intent. It flatters developer tools, infrastructure products, hackathon events, and prelaunch pages for technical audiences who distrust anything that looks designed at them.

**Register:** dark. **Density:** dense (a busy, well-organized session; whitespace is line breaks, not voids). **Best for page types:** saas (devtools/infra), prelaunch, hardware (instruments, servers), event (hackathons).

## Tokens

```css
:root {
  --color-bg: #070B08;         /* powered-off glass */
  --color-surface: #0D1410;    /* pane background */
  --color-ink: #C7E8CF;        /* body text. Pale phosphor tint, AA on bg. */
  --color-ink-soft: #7BA98A;
  --color-accent: #3BFF6F;     /* live phosphor. Prompts, keywords, actions. */
  --color-accent-ink: #04170B;
  --color-line: #1E3327;       /* pane borders */

  --font-display: 'IBM Plex Mono', monospace;
  --font-body: 'IBM Plex Mono', monospace;
  --font-mono: 'IBM Plex Mono', monospace;
  --scale-hero: clamp(2.5rem, 7vw, 5.75rem);
  --scale-h2: clamp(1.5rem, 2.8vw, 2.25rem);
  --scale-h3: 1.125rem;
  --scale-body: 1rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;     /* keys and buttons are hard rectangles */
  --radius-surface: 10px;      /* pane bezels curve like tube glass */
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.2, 0.9, 0.25, 1); /* electron snap, soft decay */
  --ease-step: steps(4, end);                        /* CRT refresh feel, for reveals */
  --dur-fast: 100ms; --dur-base: 260ms; --dur-slow: 900ms;
}
```

Palette variants (swap the full color group):

- **Amber:** bg `#0B0906`, surface `#131009`, ink `#EFD9B4`, ink-soft `#A8916B`, accent `#FFB000`, accent-ink `#1A1204`, line `#33290F`. Warmer, older iron; suits hardware.
- **Ice:** bg `#05080B`, surface `#0B1218`, ink `#C9E4F2`, ink-soft `#7FA3B8`, accent `#6FD3FF`, accent-ink `#04121A`, line `#14293A`. Cold storage, observability, anything cryogenic in spirit.

## Typography rules

- `@fontsource/ibm-plex-mono` weights 400 (body), 500 (UI labels, buttons), 600 (display). Nothing else, ever. The single family IS the identity.
- Display: 600, `line-height: 1.05`, `letter-spacing: -0.01em`, sentence case or lowercase. Uppercase only for status labels ("LIVE", "OK", "ERR").
- Body: 400 in `--color-ink`, `line-height: 1.65`, measure 64ch. The bright accent is NEVER used for paragraphs; it marks prompts, keywords, links, and states only.
- Machine furniture everywhere: `$` prompts before commands, two-space indents, `//` comment asides in `--color-ink-soft`, flags in copy (`--no-downtime`), version strings ("v2.4.1").
- Box-drawing characters (`┌ ─ ┐ │ ├ └ ┘`) may frame decorative `<pre aria-hidden="true">` elements. Any ASCII banner is decorative and paired with a real heading element for accessibility.
- `font-feature-settings: 'zero' 1` (slashed zero) globally. Tabular alignment is native to mono; exploit it for stats and tables.

## Layout system

- Character-grid discipline: compose as if on an 80-column session. Max-width 1200px, panes gutter 16px, vertical rhythm in whole line-heights (1.65rem steps).
- The page is a tmux session: content lives in panes (bordered `--color-line` rectangles, `--radius-surface`) with title tabs in the top-left border ("./metrics", "cat pricing.txt"). Sections are pane rows; a full-width inverted status bar (accent bg, `--color-accent-ink` text, `--scale-small`) divides major sections.
- Characteristic moves: a pane whose output "spills" below its border; two panes sharing a border like a split; a fixed right-margin column of line numbers on long text sections.
- Grid violation options (pick one per page): a giant block cursor glyph (▮) at 20vh crossing a section boundary; one pane rotated 90deg as a spine label; log lines overflowing a pane's clipped edge mid-sentence.
- Density: pack it. Padding inside panes 24-32px; between pane rows 48-64px. Emptiness on a terminal means the machine is idle; this machine is working.

## Texture and background recipe

- Scanlines, the signature texture: a fixed, full-viewport, pointer-events-none overlay with `background-image: repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 1px, transparent 1px 3px); opacity: 0.35;`. It sits above content but below nothing interactive.
- Tube vignette: `background: radial-gradient(ellipse 120% 90% at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)` on the same overlay.
- Phosphor glow, display and accent text only: `text-shadow: 0 0 2px rgba(59,255,111,0.8), 0 0 8px rgba(59,255,111,0.35), 0 0 24px rgba(59,255,111,0.15);` (swap rgb per variant). Body text gets NO glow; glow on paragraphs kills legibility.
- Pane bloom: `box-shadow: inset 0 0 40px rgba(59,255,111,0.04);` on `--color-surface` panes.
- Optional idle flicker: a keyframe wobbling opacity 0.985-1.0 over 7s on the glow layer, removed under reduced motion.
- No gradients besides the vignette. No blur anywhere; tube glass is sharp.

## Component treatments

- **Nav:** a status bar. Surface bg, hairline bottom border. Left: `operator@product:~$` as the wordmark. Center/right: commands as bracketed links (`[docs] [pricing] [changelog]`); the active one shows a trailing block cursor. CTA is the one inverted element: accent bg block. Sticky; on scroll gains a 1px accent bottom border.
- **Buttons:** hard rectangles, mono 500, lowercase. Primary: accent bg, `--color-accent-ink` text, trailing `▮` cursor blinking at 1.06s `steps(2, start)`. Hover: glow bloom intensifies (`box-shadow: 0 0 16px rgba(59,255,111,0.35)`) and bg lifts to `#52FF82`. Active: inverts to transparent with accent border and text. Focus: 1px dashed accent outline, offset 3px.
- **Secondary buttons:** accent border on transparent, accent text; hover: T21 fill sweep with `--ease-step` for a chunky 6-frame wipe.
- **Links:** `--color-accent`, no underline at rest; hover prepends `>` (via `::before`, width reserved to avoid shift) and draws a dotted underline (T22, stepped).
- **Cards/surfaces:** panes as described. Hover: border color to accent at 60% opacity, title tab inverts to accent bg. Never a shadow lift; terminals are flat.
- **Forms:** a live prompt. `$` prefix in accent, transparent input, 1px bottom border; focus spawns a blinking block cursor at the caret and turns the border accent. Validation types itself beneath the field (mini T04): `OK  address accepted` or `ERR 422  domain required`, in ink-soft / accent respectively.
- **Tables:** box-drawing or hairline borders, header row inverted (accent bg), slashed-zero tabular figures.
- **Footer:** session teardown. Link columns as command lists, an uptime line ("uptime 99.98% / 340 days"), and the last line `exit 0` with a blinking cursor after it.

## Motion signature

- `--ease-signature` for continuous moves; `--ease-step` (`steps(4, end)`) for reveals, giving transforms a CRT refresh snap. Nothing eases like consumer software; it either steps or decays.
- Entrance (canonical, T04 flavored): the hero types its command line character by character (35ms/char, one typo corrected), then output lines (headline, subhead, CTA row) print WHOLE, top to bottom, 80ms apart, each with a one-frame brightness overshoot. Only prompt lines type; never type paragraphs character by character.
- Scroll: T10 with this flavor: panes cut in with `--ease-step`, their title tabs print first; counters are T05 with slashed zeros; one T16 log marquee (a slow stream of plausible log lines, 30s loop, pause on hover) and at most one T12 pinned pane cycling through command/output states.
- Micro: mandatory: button bloom + cursor blink, secondary stepped sweep, link `>` prefix, pane border wake, form prompt cursor. Cursor stays the OS cursor.
- Signature moves (pick one): **Boot sequence**: on first load a POST screen prints 4-6 spec lines, clears, then the hero runs; total under 1200ms, skipped entirely under reduced motion and on repeat visits (sessionStorage flag); **Phosphor wake**: each section entering the viewport overshoots `filter: brightness(1.6)` and decays to 1 over 220ms, like a beam warming the glass; **Carriage return**: submitting the CTA echoes the action as a typed confirmation line, then the viewport wipes one line upward.

## Voice

- Lowercase, terse, machine-honest. Reads like well-written CLI help text, not ad copy.
- Claims carry units and flags: "deploys in 41s. rollback is one command." Numbers use real precision, never "blazing".
- Comments do the persuasion: `// you have been paged at 3am for less`.
- No exclamation marks. The machine is never excited.
- Generic: "Powerful analytics for modern teams." In this voice: "tail -f your entire stack."
- Generic: "Sign up for free today!" In this voice: "$ create account --free  # no card, 60s setup".

## Hard don'ts

- Never Matrix rain, falling glyphs, or any "digital rain" background. That is the costume-shop version of this language.
- Never fake-hacker aesthetics: no skulls, no "ACCESS GRANTED", no hex dumps of nothing, no glitch-text headlines.
- Body paragraphs are `--color-ink` at AA contrast, always. Bright green paragraphs on black is the number one legibility failure of this style.
- Nearest slop neighbor: the "dark dev-tool template" (near-black, neon gradient text, glassy cards, purple-cyan glow). This language has ONE hue of light, zero gradients (vignette excepted), zero blur. If a second neon shows up, stop.
- Never type body copy character by character. Typing is for prompt lines only; everything else prints in whole lines.
- No rounded pill buttons, no soft shadows, no lift-on-hover. Terminals are flat and sharp.
- Do not use this language ironically for non-technical products (a bakery "terminal"). It reads as costume immediately.
- ASCII art is rationed: one banner OR one diagram per page, always `aria-hidden` with a real text equivalent.
