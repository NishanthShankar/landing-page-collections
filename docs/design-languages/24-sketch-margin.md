# 24. Sketch Margin

> The design language of a working notebook that belongs to someone good. The body is set cleanly, as if printed, and then a second voice arrives in the margins: handwritten notes, arrows, corrections, an asterisk next to the part that matters. The page feels annotated rather than decorated, like advice from a person instead of a pitch from a company. It flatters tools for thinkers and makers: notes apps, courses, indie products, community projects.

**Register:** light. **Density:** medium (a clean printed column plus a busy but disciplined margin rail). **Best for page types:** education, portfolio (solo makers), saas (productivity, notes), nonprofit (community), prelaunch (indie).

## Tokens

```css
:root {
  --color-bg: #FCFBF7;         /* notebook white, faintly warm */
  --color-surface: #FFFFFF;
  --color-ink: #33302C;        /* graphite, never pure black */
  --color-ink-soft: #7A756C;
  --color-accent: #2B50D9;     /* pen blue: links, CTAs, margin ink */
  --color-accent-ink: #FCFBF7;
  --color-line: #E5E1D6;

  /* Extension token */
  --color-marker: #FFE95C;     /* highlighter. Text backgrounds only. */

  --font-display: 'Shantell Sans Variable', 'Comic Neue', cursive;
  --font-body: 'Mulish', 'Verdana', sans-serif;
  --font-mono: unset;
  --scale-hero: clamp(2.6rem, 7.5vw, 5.5rem);
  --scale-h2: clamp(1.6rem, 3.2vw, 2.5rem);
  --scale-h3: 1.1875rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 8px;
  --radius-surface: 10px;
  --line-weight: 1.5px;        /* hand rules are slightly heavy */

  --ease-signature: cubic-bezier(0.3, 0.1, 0.25, 1);  /* a confident pen stroke */
  --dur-fast: 150ms; --dur-base: 350ms; --dur-slow: 800ms;
}
```

Palette variants:

- **Red Pen:** accent `#C93B2E`, accent-ink `#FCFBF7`, marker `#FFE95C` unchanged. The teacher's copy; suits education briefs.
- **Field Notebook:** bg `#F8F6EE`, line `#DFD9C6`, accent `#276B45` (fountain green), marker `#FFDD75`. Warmer, outdoorsy.

## Typography rules

- `@fontsource-variable/shantell-sans` (variable axes: weight plus INFM informality and BNCE bounce). `@fontsource/mulish` (400, 600).
- **Two-voice law.** Printed voice: Mulish, used for ALL body copy, UI labels, forms, tables. Hand voice: Shantell Sans, used ONLY for headings and margin annotations. The hand voice never sets a paragraph longer than two lines.
- Headings ("printed" hand): Shantell Sans at `font-variation-settings: 'INFM' 20, 'BNCE' 0`, weight 700, `line-height: 1.05`. Legible, barely informal, clearly hand-adjacent.
- Margin notes ("scrawled" hand): Shantell Sans at `'INFM' 65, 'BNCE' 28`, weight 500, `--scale-small` to 1rem, in `--color-accent` or `--color-ink-soft`. This axis gap between 20 and 65 IS the typographic system; never use intermediate values.
- Body: Mulish 400, `line-height: 1.6`, max measure 64ch. Emphasis via 600, not italics.
- Crossed-out correction (max one per page): a word or short phrase in body copy struck with `text-decoration: line-through` and `text-decoration-color: var(--color-accent)`, followed by the handwritten correction in the scrawled voice raised 0.2em.

## Layout system

- The page is a two-track grid: `grid-template-columns: minmax(0, 1fr) 240px` above 960px, with the 240px **margin rail** on the right (or left, chosen once per page and kept). Content column max 720px. Below 960px the rail dissolves: annotations tuck between sections as full-width asides with a left hand-rule.
- The margin rail carries: annotations, arrows pointing into the content, small doodled diagrams, asterisks and "see below" cross references. Rail items align to what they annotate, offset 0 to 24px vertically for hand feel.
- Characteristic moves: an arrow from a margin note physically crossing the column gap to underline a body phrase; a hand-drawn box around one paragraph of printed text; tape-mounted images (see textures) rotated 1 to 2deg, never more.
- Grid violation options (pick one per page): one margin note breaking INTO the content column, printed text wrapping around it via `shape-outside`; a hand-drawn circle around a stat that overlaps both tracks; the hero headline's final word underlined by a stroke that runs off the right edge.
- Density: section padding 72 to 104px. The rail must never exceed 3 items per viewport; margins that shout constantly say nothing.

## Texture and background recipe

- Base: flat `--color-bg`. Optionally a faint ruled-paper hint inside ONE section: `background-image: linear-gradient(var(--color-line) 1px, transparent 1px); background-size: 100% 2rem;` at 50% opacity, content aligned to the 2rem baseline.
- **Wobbly rule recipe:** hand rules are inline SVG paths, not borders: a horizontal path with 3 to 5 nodes deviating 2 to 3px vertically, `stroke: currentColor; stroke-width: 1.5; stroke-linecap: round;` e.g. `M0,4 C 40,2 80,6 120,3 S 200,5 240,4`. Boxes are four such paths that deliberately fail to meet at corners by 2 to 4px.
- **Marker highlight recipe:** an inline element with `background: var(--color-marker)`, `border-radius: 2px`, transformed `skew(-8deg)` on a padded inline-block wrapper (or `box-decoration-break: clone` for multi-line), extending 0.15em beyond the text on each side. Max 2 highlights per viewport.
- **Tape artifact:** a 64x20px semi-transparent rectangle (`rgba(230,225,205,0.7)`, 1px lighter borders, slight rotate) across the top corner of a mounted image or card. **Paperclip:** a simple SVG double-loop path in `--color-ink-soft`. Max one artifact type per section.
- No grain, no paper photo textures; the notebook is evoked by rules and hand strokes, not scans.

## Component treatments

- **Nav:** printed voice: wordmark in Shantell 'INFM' 20 700, links in Mulish 600 small size; active link gets a hand-drawn underline (wobbly SVG) in accent. Sticky with a 1.5px hand-rule bottom edge that draws in on first scroll.
- **Buttons:** Primary: pen-blue fill, `--color-accent-ink` text, Mulish 600, radius 8px; a wobbly SVG outline sits 3px outside the button in the same blue, hand-sketched over the printed button. Hover: the outline redraws (stroke-dashoffset replays, 350ms) and the button lifts 1px. Active: outline collapses onto the edge. Focus: the wobbly outline thickens to 2.5px (this IS the focus style, high contrast). Secondary: transparent, wobbly ink outline only, hover fills `--color-surface`.
- **Links:** pen blue with a slightly waved underline (`text-decoration-style: wavy` at 1px, or SVG for headlines); hover raises the wave amplitude via thicker decoration.
- **Cards/surfaces:** white surface, 1.5px hand-drawn SVG border (corners missing by 2 to 4px), radius 10px, no shadow. Hover on linked cards: a margin-style asterisk pops in at the top-right corner.
- **Forms (pen strokes, T25):** inputs are printed voice with a straight 1.5px bottom rule; on focus the straight rule is replaced by a wobbly accent stroke drawing left to right (stroke-dashoffset, 300ms). Valid: a hand-drawn check mark draws beside the field; error: the scrawled voice writes the message in the margin rail (or below on mobile) with an arrow to the field.
- **Tables:** printed voice throughout, straight 1px rules (tables are typeset, not sketched); one cell per table may carry a marker highlight.
- **Footer:** the inside back cover: a final margin note ("thanks for reading this far") in the scrawled voice, then printed link columns over a ruled-paper background hint.

## Motion signature

- `--ease-signature: cubic-bezier(0.3, 0.1, 0.25, 1)`: quick attack, clean landing, like a stroke that knows where it ends. No spring, but strokes may very slightly overshoot their length (2%) before settling, as ink does.
- Entrance: hero headline rises (T01, 16px); then its key phrase gets the marker highlight drawing left to right (background-size 0% to 100% on the skewed wrapper, 450ms, 200ms after settle). One margin doodle draws in via stroke-dashoffset.
- Scroll: T10 role reveals with this flavor: printed body fades 8px up; hand elements DRAW (rules, boxes, arrows, underlines via stroke-dashoffset; highlights via background-size, scrubbed with `animation-timeline: view()` where supported, IO fallback). Margin notes write in with a left-to-right `clip-path: inset()` reveal, 300ms, as if being written. Rich section candidates: a T12 pinned "notebook page" where annotations accumulate around a fixed diagram; a step-by-step where each step's margin arrow draws as it enters.
- Micro: button outline redraw; link wave thickening; form pen strokes; card asterisk pop.
- Signature moves (pick one): **Marker pass** (the scrubbed highlight above, applied to one full-width statement mid-page); **Correction moment** (the crossed-out word strikes through and its handwritten replacement writes in, IO-triggered once); **Annotation trail** (T12 pinned section, notes and arrows accumulating stepwise).
- Reduced motion: every stroke, highlight, note, and correction renders complete and static. Nothing draws; everything is already written.

## Voice

- A person explaining, not a brand announcing. Contractions welcome. Second person common.
- Margin notes are candid asides: "this is the part people skip. don't.", "took us 3 tries.", "* free plan covers this".
- Printed copy stays clean and concrete; the hand voice carries the warmth so the body does not have to gush.
- Generic: "The all-in-one workspace for your ideas." In this voice: "Write it down where you'll actually find it." (margin: "we lost 4 years of notes learning this")
- Generic: "Join thousands of happy learners!" In this voice: "3,187 students finished the course. The margin notes are theirs."

## Hard don'ts

- Nearest slop neighbor: the Notion-flavored pastel doodle template (soft gradient blobs, random squiggles, hand font everywhere). The differences are the two-voice law (hand voice confined to headings and margins), graphite and pen-blue discipline, and annotations that point at something real. A squiggle that annotates nothing is banned.
- Shantell Sans never sets body paragraphs, forms, or navigation labels.
- Never Comic Sans energy: headings stay at 'INFM' 20 or below; the scrawl lives only in margins.
- Highlights: maximum 2 per viewport, and never on headings (highlighting your own headline is shouting).
- No emoji standing in for drawings; every doodle is an authored SVG.
- Arrows and notes must point at actual content; decorative arrows to nowhere are banned.
- No paper-photo textures, coffee stains, or skeuomorphic spiral bindings.
- One crossed-out correction per page maximum; two reads as a gimmick.
