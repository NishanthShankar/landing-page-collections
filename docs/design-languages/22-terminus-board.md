# 22. Terminus Board

> A great railway departure hall at dusk: the split-flap board dominates the dark, amber characters clacking through destinations, wayfinding arrows pointing travelers to platforms. Everything on the page is information that could plausibly appear in a station: times, gates, platforms, statuses, capacities. The romance is real but earned through discipline; nothing decorates that does not inform. It flatters products about movement, scheduling, logistics, and gatherings, and it makes any launch feel like a train about to depart.

**Register:** dark. **Density:** dense in the boards, calm in the hall (board panels are packed; the space around them is quiet charcoal). **Best for page types:** event (conferences, festivals), saas (logistics, scheduling), service (travel, relocation), prelaunch, hardware (mobility).

## Tokens

```css
:root {
  --color-bg: #22262B;          /* hall charcoal */
  --color-surface: #101214;     /* board black: panels and boards */
  --color-ink: #F2EFE6;         /* warm off-white, station signage */
  --color-ink-soft: #9BA1A8;
  --color-accent: #FFA51F;      /* amber. Information, never mood. */
  --color-accent-ink: #101214;
  --color-line: #3A4048;
  --color-go: #3FBF6F;          /* EXTENSION: positive status only (ON TIME, OPEN) */

  --font-display: 'Overpass', 'Helvetica Neue', sans-serif;
  --font-body: 'Overpass', 'Helvetica Neue', sans-serif;
  --font-mono: 'B612 Mono', monospace;
  --scale-hero: clamp(2.6rem, 8.5vw, 7rem);
  --scale-h2: clamp(1.6rem, 3.2vw, 2.6rem);
  --scale-h3: 1.1875rem;
  --scale-body: 1rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 4px;    /* signage plates have slightly eased corners */
  --radius-surface: 6px;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.7, 0, 0.3, 1);  /* mechanical: quick middle, firm stops */
  --dur-fast: 140ms; --dur-base: 300ms; --dur-slow: 800ms;
}
```

Palette variants:

- **White Hall:** the daylight terminal, one page maximum per type: bg `#E9E6DF`, surface `#14161A` (boards stay black; the hall goes light), ink `#1D2126` for hall text with `#F2EFE6` on boards, ink-soft `#6A7076`, accent `#D97E00` (amber darkened for light-ground AA), line `#C6C2B8`. Boards float as black slabs in a bright hall.
- **Metro Blue:** bg `#1B2430`, surface `#0E141C`, accent `#FFC53F`, go `#43C77A`, line `#2F3B4A`. Cooler, for saas and hardware briefs.

## Typography rules

- `@fontsource/overpass` (weights 400, 600, 700; descended from US Highway Gothic, it IS signage). `@fontsource/b612-mono` (400, 700; designed for cockpit legibility, it earns the flap cells).
- Display: Overpass 700, `letter-spacing: -0.01em` (tight but never cramped; signage needs air inside letters), `line-height: 0.98`, sentence case for headlines, uppercase for sign plates.
- Body: Overpass 400, `line-height: 1.55`, max measure 64ch, in `--color-ink` on bg (never on board black; boards carry only board content).
- B612 Mono is the flap-and-data voice: every time, gate, platform, count, and status renders in it, `font-feature-settings: 'tnum' 1`. On boards: 700. In running text: 400.
- Sign plates: uppercase Overpass 600, `letter-spacing: 0.1em`, `--scale-small`, on small surface-black plates with `--radius-interactive`.

## Layout system

- 12-column grid, max-width 1400px, 24px gutters. Two zones alternate: HALL sections (bg charcoal, generous padding 96-128px, headlines and copy) and BOARD sections (surface black slabs, dense tabular content, 1px `--color-line` internal rules).
- The board is the hero primitive: a `--color-surface` slab with rows of flap cells (see textures), column headers in sign-plate style (TIME / DESTINATION / GATE / STATUS), and a yellow safety line beneath it.
- Characteristic moves: the hero as a departure board whose rows are the value propositions; platform-number circles (48-64px, 2px ink ring, B612 numeral) as section indices; chunky SVG chevron arrows (3-5 stacked, amber) pointing from copy to CTA; a dot-matrix strip running secondary messages.
- **Safety line:** the horizontal rule motif: 6px solid `--color-accent` with a 2px gap and 1px `--color-line` beneath, used at board bottoms and one section boundary maximum.
- Grid violation options (pick one per page): the hero board tilted back 2deg in perspective (`transform: perspective(1200px) rotateX(2deg)`); one platform circle overlapping a board's top edge; the safety line continuing across a section break where everything else stops.
- Wayfinding density: every section carries a plate ("HALL 02 / CAPABILITIES") and boards carry row numbers.

## Texture and background recipe

- Base hall: flat `--color-bg` with an optional ceiling vignette: `background: linear-gradient(180deg, #1B1F23 0%, var(--color-bg) 18%);` once, at page top.
- **Flap cell recipe** (the language): each character sits in its own cell: `background: #191C20; border-radius: 3px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.04), inset 0 -1px 0 rgba(0,0,0,0.5);` with the midline: a 1px `rgba(0,0,0,0.55)` horizontal rule across the exact vertical center (pseudo-element), which is what sells the split-flap mechanics even at rest. Cell text: B612 Mono 700 in amber (or ink for destination text), centered, 1 character per cell, 2px gaps between cells.
- **Dot-matrix display:** `background-image: radial-gradient(circle, rgba(255,165,31,0.9) 1.2px, rgba(255,165,31,0.08) 1.4px, transparent 1.6px); background-size: 6px 6px;` masked by the message text (CSS mask with text) or built as a row of dots behind amber text at 8px letter-spacing. One per page.
- Board slabs: `--color-surface` with 1px `--color-line` outer border and internal row rules.
- No wood, no brass, no photographic station imagery. The materials are painted steel, dot matrix, and flap plastic, all rendered in CSS.

## Component treatments

- **Nav:** a signage gantry: full-width surface-black bar, wordmark on a small amber plate at left, links as sign plates, the CTA as an amber plate with a chevron. Sticky, hangs from a 1px line (the gantry rail).
- **Buttons:** signage plates. Primary: amber bg, board-black Overpass 600 uppercase text, `--radius-interactive`, a right-chevron glyph. Hover: the chevron advances 4px in ONE mechanical step (steps(1)) and the plate brightens to `#FFB84A`. Active: plate drops 1px with the inset shadow deepening. Focus: 2px amber outline offset 2px. Secondary: transparent plate, 1px `--color-line` border, ink text; hover swaps border to amber.
- **Links:** ink with amber underline on hover, external links suffixed with a small departure arrow glyph.
- **Cards/surfaces:** board slabs or sign plates. Hover on interactive rows: the row's STATUS cell re-flaps (T36, single cell) to an amber highlight state.
- **Forms:** the ticket window: inputs as inset board cells (`background: #191C20`, inset shadows from the flap recipe, B612 Mono entered text in amber), labels as sign plates above. Focus: cell gains a 1px amber border. Valid: status cell beside the field flaps to "OK" in go green. Errors: flaps to "CHECK" in amber (never red; stations do not panic).
- **Tables:** the native element: real `<table>` styled as a departure board, flap cells for data columns, row hover lifts the row's amber intensity.
- **Footer:** the last board of the night: a low-density board with links as destinations, timetable-style columns, the safety line, and a dot-matrix strip running the colophon.

## Motion signature

- `--ease-signature: cubic-bezier(0.7, 0, 0.3, 1)`: mechanical travel with firm stops. Flaps themselves use stepped halves, not curves.
- **T36 split-flap, the signature.** Cell flip spec: 180ms per character in two stepped halves: the top half rotates down `rotateX(0 to -90deg)` in 90ms `steps(2)`, then the bottom half completes `rotateX(90deg to 0)` in 90ms `steps(2)`, with the midline shadow darkening at the exchange. Stagger 40ms per cell, settling strictly left to right. Long rows may randomize 1-2 intermediate characters on the way to the final one (maximum 2 intermediates; more reads as gimmick).
- Entrance: the hero board flaps in its rows (T36) top to bottom while the hall headline rises quietly behind it (T01, 16px). The board is the show; nothing else animates on load.
- Scroll signature A, **Re-flap on chapter (T11/T12 hybrid):** one persistent board (sticky within a tall section) re-flaps its rows to new content as the user scrolls between that section's 2-4 chapters. Implementation: the section wrapper is 2-4 viewport-heights tall; scroll progress (via `animation-timeline: view()` or an IntersectionObserver step fallback) selects the active chapter; chapter changes trigger the flap sequence. Native scroll is never blocked; a fast scroller lands on the final chapter's board.
- Scroll signature B, **Platform ticker (T15):** a fixed margin element ("PLATFORM 03 / 07") advances per section with a single-cell flap per change; paired with chevron arrows that light in sequence (steps, 3 chevrons, 80ms apart) when a CTA enters the viewport.
- Marquee (T16): the dot-matrix strip scrolls its message at constant linear speed, 30s loop, pause on hover.
- Micro: chevron single-step advances on buttons; status cells re-flap on row hover; form cells flap their OK/CHECK states.
- Reduced motion: ALL flaps render their final characters instantly (the flap cell recipe still reads as split-flap at rest via the midline), the re-flap board shows each chapter's final state as the user scrolls with no animation, tickers update instantly, the dot-matrix strip is static, chevrons light without sequence.
- Sound: never. No clack, no audio anywhere in this repo.

## Voice

- Announcements, not marketing: calm declaratives with times and places. "Boarding begins 09:00. Hall 2." The reader is a traveler being respected.
- B612 data fragments punctuate Overpass sentences: capacities, gates, dates, statuses.
- Statuses are a vocabulary: ON TIME, BOARDING, LAST CALL, DEPARTED. Use them semantically (deadline states, availability), never as empty decoration.
- Generic: "Don't miss out on our amazing conference!" In this voice: "Three tracks. Forty minutes each. Doors 08:30, first departure 09:15."
- Generic: "Streamline your logistics operations today." In this voice: "Every shipment on one board. Status flips before your customer asks."

## Hard don'ts

- Nearest slop neighbor: **the airport-aesthetic Pinterest board.** The difference is informational discipline: every decorative element must be a real information pattern (a time, gate, platform, capacity, status, destination). A flap board showing lorem-style filler, or arrows pointing nowhere, fails review.
- Amber is information, never mood lighting: no amber glows, washes, or gradient atmospheres. If amber is not a character, a plate, or a line, it is wrong.
- No skeuomorphic wood, brass, marble, or vintage-poster texture. This is painted steel and dot matrix.
- Flap sound effects never; no audio, period.
- Go green marks positive status only (ON TIME, OPEN, OK); it never becomes a second accent or colors a CTA.
- Red does not exist in this language; problems flap to amber "CHECK" or "DELAYED".
- Maximum one re-flapping board per page and maximum 2 intermediate characters per flap; flap theater beyond that is gimmick.
- Boards are never decorative backdrops for unrelated copy; if content sits on board black, it is board content in board columns.
