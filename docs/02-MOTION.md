# 02. Motion: The System

Motion is the highest-leverage anti-slop tool in this repo and the easiest thing to ruin. Slop motion is uniform fade-up-on-scroll everywhere. Designed motion has a hierarchy: one orchestrated entrance, one scroll story, micro-interactions everywhere, and one signature move the visitor remembers.

Every design language doc has a "Motion signature" section that overrides the defaults here. This doc gives the shared physics, the technique library, and the engineering rules.

## 1. The motion budget

Every page implements exactly these four layers. No more, no less.

1. **The entrance** (once, on load). The hero orchestrates in with staggered reveals. Total choreography 600-1200ms. Everything below the fold does NOT animate on load.
2. **The scroll story** (as the user scrolls). Sections reveal with intent, and at most TWO sections per page get a rich scroll-linked behavior (a pinned sequence, a scrubbed transform, a horizontal rail, a counter). The rest get one quiet reveal each, and reveals must vary by element role, not be one uniform fade.
3. **Micro-interactions** (constant). Every link, button, input, card, and nav item has a designed hover, focus, and active state with a transition. This layer is where craft is felt. Budget 120-250ms per state change.
4. **The signature move** (once per page). One motion moment unique to this page, drawn from the design language's signature list. This is usually the "memorable thing" from MANIFESTO 2.1.

## 2. Physics: durations and easings

Durations (define as tokens, values per design language):

| Token | Range | Used for |
|---|---|---|
| `--dur-fast` | 120-200ms | hovers, focus, toggles |
| `--dur-base` | 250-450ms | reveals, accordions, tab switches |
| `--dur-slow` | 600-1200ms | hero entrance, signature moves |

Easing rules:

- Every language declares ONE `--ease-signature` cubic-bezier and uses it for reveals and entrances. Consistent easing is 50% of why motion feels designed.
- Enter with ease-out (fast start, soft landing). Exit with ease-in. Never `ease` (the CSS default) or `linear` for UI movement. Linear is reserved for scroll-scrubbed effects (progress follows the finger) and continuous loops (marquees, orbits).
- Springs and overshoot (`cubic-bezier` with y > 1) only in languages that spec them (playful, collage). Luxury and editorial languages never overshoot.
- Distance rule: reveals travel small distances. 12-32px. An element sliding 100px reads as template flash.

## 3. Technique library

Reference these by name in language docs and page briefs. Implementation notes assume Astro `<script>` + CSS; see section 5.

### Entrances
- **T01 Staggered rise.** Hero children translate up 16-24px + fade, `animation-delay` steps of 60-110ms in reading order. The workhorse. Vary by changing the property animated: rise, blur-in (`filter: blur(8px)` to 0), clip reveal, tracking-in (letter-spacing collapses).
- **T02 Line-mask reveal.** Headline lines wrapped in `overflow: hidden` spans; inner spans translate from `translateY(110%)` to 0, staggered. The premium entrance. Requires splitting by line at authoring time (manual `<span>` wraps in the Astro markup, not a JS splitter).
- **T03 Wipe-in media.** Hero media revealed by `clip-path: inset()` animating open, or a solid panel in `--color-accent` sliding off it.
- **T04 Typed prompt.** Terminal language only. Monospace text typed with a stepped keyframe or rAF loop, cursor block blinking, occasionally "correcting" a typo for humanity.
- **T05 Counter spin-up.** Numbers count from 0 (or a nearby value) to target over 800-1200ms with ease-out, triggered on first visibility. Use tabular-nums to prevent jitter.

### Scroll
- **T10 Role-based reveal.** The default section reveal. Headings line-mask (T02, scroll-triggered), body copy fades with 8px rise, media wipes (T03), rules/hairlines scale from 0 to full width (`transform: scaleX`, transform-origin left). Because each role moves differently, the page never reads as uniform fade-up.
- **T11 Scrubbed transform.** An element's transform is bound to scroll progress: a device rotating, a diagram assembling, a word-by-word headline color fill. CSS `animation-timeline: view()` with `@supports` fallback to IntersectionObserver-triggered play (see section 5).
- **T12 Pinned sequence.** A section pins while its content steps through 2-4 states (feature walkthrough, before/after). Use `position: sticky` composition, never JS scroll-jacking. The section wrapper is tall; the sticky child swaps states as siblings scroll past.
- **T13 Horizontal rail.** A sticky viewport translates a row horizontally as vertical scroll proceeds. Same sticky pattern as T12. One per page maximum, and only where the content is genuinely sequential (steps, timeline, gallery).
- **T14 Parallax depth.** Background layer moves at 0.85-0.95x of scroll (subtle). Only for languages that spec atmosphere (noir, organic). Never on text.
- **T15 Progress artifacts.** A reading progress hairline, a scroll-linked table of contents, a "section 03 / 07" ticker. Editorial and industrial languages.
- **T16 Marquee.** Infinite horizontal loop (logos, keywords, ticker tape). CSS keyframe on a duplicated track, `linear`, 20-40s, pause on hover. Collage, industrial, terminal languages.
- **T17 Variable axis scrub.** A variable font's axis (wdth, wght, opsz) bound to scroll progress or pointer position, so headlines physically stretch or gain weight as the user moves. Headlines only, never body: animating `font-variation-settings` reflows, so keep the element short, isolated in its own layer, and rAF-throttled (or on `animation-timeline` where supported). The signature of kinetic type languages.
- **T18 Sticky stack.** Cards or panels stack as the user scrolls: each `position: sticky` panel pins while the next slides over it, the covered one scaling to ~0.95 and dimming slightly. Native sticky composition, no scroll-jacking. Strong for sequential capability sections.
- **T19 Cursor-follow preview.** Hovering an index row or link floats a preview element that trails the cursor (translate3d, lerped at ~0.12 per frame). Pointer devices only; the preview is `aria-hidden` and the row must work without it. Archive and portfolio languages.

### Micro-interactions
- **T20 Magnetic pull.** Button content translates 2-4px toward the cursor within the button's bounds. Pointer devices only. Playful and luxury languages.
- **T21 Fill sweep.** Button background fills from one edge (or from the cursor's entry edge) on hover using a scaled pseudo-element. The go-to designed hover.
- **T22 Underline draw.** Links underline via `background-size` animation from 0% to 100%, direction-aware (draws from left, exits to right).
- **T23 Icon nudge.** Arrow/icon inside a CTA translates 4px on hover with the label subtly tracking out. Cheap, effective, use widely.
- **T24 Tilt card.** Card rotates up to 4deg on pointer position (`perspective(800px) rotateX rotateY`), specular highlight follows via a radial-gradient pseudo-element. Hardware and playful languages. Desktop only.
- **T25 Input life.** Inputs get focus glow/border-draw, labels float or shrink, and valid states get a drawn checkmark (SVG `stroke-dashoffset`).
- **T26 Cursor character.** Custom cursor dot/shape that scales over interactive elements. Only in languages that spec it (collage, portfolio-leaning pages). Never hide the OS cursor without a visible replacement, and disable on touch.

### Signature moves (examples; languages define their own lists)
- **T30 Grid materialize.** The page's exposed grid lines draw themselves on load (scaleX/scaleY from 0), then content pops into the cells. Swiss language.
- **T31 Ink spread.** A CSS radial `clip-path: circle()` expands from the CTA on click, transitioning the section's palette. Editorial/luxury.
- **T32 Exploded product.** Hardware: product illustration separates into labeled layers as the user scrolls a pinned section (T12 + SVG layers).
- **T33 Physics drop.** Playful: badge/sticker elements drop in with bounce and settle with slight rotation scatter on first section visibility.
- **T34 Overprint shift.** Collage: on hover, a duplicated element in a second ink color offsets 2-3px, simulating risograph misregistration.
- **T35 Depth dolly.** Immersive languages: layered planes at different scroll rates plus a subtle scale on the whole scene, reading as a camera push. 2-4 layers maximum, transforms only, disabled under reduced motion.
- **T36 Split-flap.** Characters flip like a departure board: 3D rotateX in stepped halves, staggered per character, with the flap's shading baked into gradients. Used for stats, times, and section labels in transit-flavored languages.
- **T37 Chrome sweep.** A specular highlight sweeps across metallic text or a surface (animated background-position on a hard-stop gradient clipped to text). Once on entrance, again on hover, never looping unattended.
- **T38 Letterbox reveal.** Cinema languages: black bars open from the horizontal center to reveal a scene; a mono timecode ticks during the reveal. Section-level entrance, one per page.
- **T39 Glitch step.** A 2-3 frame RGB-split or position glitch on hover or state change, steps() timing only, total under 200ms. Acid and arcade languages. Never on body text, never looping.
- **T40 Pixel step.** Sprite-style movement: transforms snapped to a 2-4px grid with steps() timing, so motion reads as frames, not tweens. Arcade language's law: nothing in it may move smoothly.

## 4. Accessibility and restraint

- `prefers-reduced-motion: reduce` on EVERY page: entrances render instantly (opacity 1, transform none), scrubbed/pinned sections show their final state, marquees and loops stop, counters render final numbers. Implement as a media query that zeroes durations and a JS guard that skips rAF work. This is a QA gate, not a nice-to-have.
- Nothing flashes more than 3 times per second. No motion on more than ~40% of the viewport simultaneously after the entrance.
- Scroll must never be hijacked: native wheel/touch behavior, no smooth-scroll libraries, no `scroll-behavior: smooth` on the root (anchor links may use it locally).
- Motion never gates content: text is readable even if JS fails. Reveal styles apply via a `js`-class on `<html>` set inline in `<head>`, so no-JS visitors see everything static and visible.

## 5. Engineering rules (Astro context)

- **CSS-first.** If a technique can be pure CSS (T01, T03, T16, T21, T22, T23, most of T10), it is. JS is for triggering (IntersectionObserver), scroll math, pointers, and counters.
- **Scroll-driven animations.** Prefer native CSS `animation-timeline: view()` / `scroll()` wrapped in `@supports (animation-timeline: view()) { }`. Fallback: IntersectionObserver adds an `.in-view` class that plays a time-based equivalent. Both paths must look intentional; the fallback is a simpler cousin, not a broken version.
- **One IntersectionObserver per page**, observing `[data-reveal]` elements, with `threshold: 0.15` and unobserve-after-fire. Stagger within a group via `--reveal-index` custom property, not per-element observers.
- **Performance floor:** animate only `transform`, `opacity`, `clip-path`, `filter`. Never top/left/width/height/margin. rAF loops must bail when the element is off-screen and when reduced-motion is set. Zero layout thrash: read scroll positions once per frame.
- **Dependency policy:** zero animation libraries by default. Native CSS + vanilla JS covers everything in the technique library. GSAP (pinned version, via npm, only its core + ScrollTrigger) is permitted ONLY when a brief explicitly demands scrubbed timeline choreography beyond T11/T12, and the catalogue entry must note it. No Lottie, no anime.js, no AOS, no Lenis/locomotive smooth scrolling, ever.
- **Astro specifics:** page scripts live in the page folder as `_page.js` and are imported by the page's `<script>` tag so Astro bundles them per page. No global scripts in `Base.astro`. The `js` class is set by a one-line inline script in the head (render-blocking-safe: it is 40 bytes).

## 6. How to choose motion for a page

1. Read the design language's Motion signature section. It names allowed techniques and the signature move list.
2. Read the page brief in the page-type roster. It may mandate a technique ("pinned exploded view of the device").
3. Fill the four budget layers (section 1). Write them down in a comment block at the top of `_page.js`: entrance plan, scroll plan, micro plan, signature.
4. Verify against 04-QA-CHECKLIST motion items.
