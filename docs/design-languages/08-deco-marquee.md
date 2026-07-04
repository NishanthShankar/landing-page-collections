# 08. Deco Marquee

> The design language of a 1928 theatre marquee restored by a perfectionist. Stepped geometry, brass on deep emerald, letter-spaced capitals announcing tonight's programme. Everything is composed on a center axis with the discipline of a proscenium arch: frames within frames, medallions at the corners, one fan of light behind the title. It feels like being handed a ticket printed on heavy stock. It flatters products with occasion and ceremony: events, spirits, jewelry, hospitality, anything sold as an experience rather than a utility.

**Register:** dark. **Density:** medium (ornament is rationed; space is symmetrical, never empty). **Best for page types:** event, ecommerce (spirits, jewelry, confectionery), service (hospitality, fine dining), portfolio, education (arts programmes).

## Tokens

```css
:root {
  --color-bg: #0E2E26;         /* deep emerald, curtain-dark */
  --color-surface: #143830;    /* raised panel, one step lighter */
  --color-ink: #F1E9D7;        /* aged cream, house lights on */
  --color-ink-soft: #A8B5A0;   /* programme-note grey-green */
  --color-accent: #C9A961;     /* brass. Polished, not gold-foil. */
  --color-accent-ink: #0E2E26;
  --color-line: #24473C;       /* frame rules between emerald and brass */

  --font-display: 'Limelight', 'Georgia', serif;
  --font-body: 'Josefin Sans', 'Futura', sans-serif;
  --font-mono: unset;          /* this language has no data voice */
  --scale-hero: clamp(2.8rem, 8vw, 7rem);
  --scale-h2: clamp(1.6rem, 3.2vw, 2.6rem);
  --scale-h3: 1.1875rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.75rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;     /* deco is stepped, never rounded */
  --radius-surface: 0;
  --line-weight: 1px;

  --ease-signature: cubic-bezier(0.25, 0.1, 0.25, 1);  /* stately, even, no rush */
  --dur-fast: 180ms; --dur-base: 400ms; --dur-slow: 1100ms;
}
```

A third face is required for decks (the large introductory line under a headline): Cormorant Garamond Light. Declare it as an extension token: `--font-deck: 'Cormorant Garamond', 'Georgia', serif;`.

Palette variants:

- **Midnight Sapphire:** bg `#101B33`, surface `#16233F`, ink `#F1E9D7`, ink-soft `#9FA8BC`, accent `#C4A557`, accent-ink `#101B33`, line `#24334F`. For cooler, later-in-the-evening products.
- **Burgundy Stalls:** bg `#2B1218`, surface `#361A21`, ink `#F3EADA`, ink-soft `#B39C97`, accent `#CBA55E`, accent-ink `#2B1218`, line `#4A2630`. Velvet-seat warmth, for food, wine, and chocolate briefs.

## Typography rules

- `@fontsource/limelight` (400, its only weight). `@fontsource/cormorant-garamond` (300, 300-italic). `@fontsource/josefin-sans` (300, 400, 600).
- Headlines: Limelight, always uppercase, `letter-spacing: 0.04em`, `line-height: 1.05`, centered. Limelight is also the numeral face for dates, prices, and countdowns.
- Decks: Cormorant Garamond 300 at 1.4rem to 1.75rem, italic allowed, `line-height: 1.5`, max measure 52ch, centered under the headline.
- Body: Josefin Sans 300 (400 below 1rem), `line-height: 1.65`, max measure 62ch. Josefin's geometric skeleton keeps paragraphs in period.
- Small caps everywhere structural: eyebrows, nav links, buttons, table headers are Josefin Sans 600 uppercase, `letter-spacing: 0.18em`, at `--scale-small`.
- Ornamental separator between eyebrow and headline: a 40px brass rule with a centered 6px diamond (inline SVG, see texture recipes).

## Layout system

- Single center axis. 12-column grid, max-width 1200px, but composition mirrors around the centerline: what appears left appears right. This is the one language in the repo where centered composition is the law, not the slop default; it earns it through frames and symmetry, not through floating text in space.
- Sections are acts. Each section is framed: either a full double-line frame (see recipes) or top-and-bottom ornamental rules. Section eyebrows read like programme headings ("ACT II", "THE PROGRAMME", "PARTICULARS").
- Vertical rhythm: generous but even. Section padding 96px top and bottom, exactly, so frames appear evenly spaced like panels down a lobby wall.
- Characteristic moves: a headline inside a double-line frame with corner medallions; a sunburst fan rising behind the hero title; prices or dates set in Limelight inside small stepped plaques; column pairs of body text flanking a central ornament.
- **The symmetry break (required grid violation):** exactly one element per page breaks the center axis, and it must break it decisively: the hero's product image standing 15 to 20 percent off-center with its caption filling the counterweight space, or one section where the frame is interrupted by content bleeding through its right edge, or a diagonal ticket-stub element rotated 4deg pinned over a frame corner. One break, placed where attention should land. Everything else stays mirrored.
- Density: medium. Frames create compartments; compartments are filled with purpose. No compartment holds fewer than two elements or more than five.

## Texture and background recipe

- Base: flat `--color-bg`. Depth comes from framing and light, not gradients, with one exception: a single radial glow is allowed behind the hero title, `background: radial-gradient(ellipse 60% 45% at 50% 38%, rgba(201,169,97,0.10), transparent 70%);` and nowhere else.
- **Double-line frame:** `border: 1px solid var(--color-accent); outline: 1px solid var(--color-line); outline-offset: 6px;`. Corner medallions are 12px inline-SVG diamonds (`<path d="M6 0 L12 6 L6 12 L0 6 Z">`) in brass, absolutely positioned over the four outline corners.
- **Stepped (ziggurat) corners:** on plaques and CTA panels, build steps with layered box-shadows in the background color and accent: `box-shadow: 0 0 0 1px var(--color-accent), 8px 8px 0 -1px var(--color-bg), 8px 8px 0 0 var(--color-accent);` producing a two-step echo on the bottom-right; mirror with negative offsets for symmetric panels.
- **Sunburst fan:** inline SVG, 13 rays at 7.5deg increments spanning 90deg, each ray a 1px brass line from a common origin, radius 320px, opacity 0.35, placed behind the hero title and clipped by the hero's frame. Rays only; never filled wedges.
- **Ornamental divider:** 40px horizontal brass rule, 1px, with a centered diamond and two 3px dots flanking at 12px offsets. One divider style per page, reused exactly.
- **Marquee bulbs:** a dotted brass border (`border-top: 4px dotted var(--color-accent)` at 12px spacing via `border-image` or a repeating-linear-gradient strip 4px high) reserved for ONE element per page, usually the final CTA panel.
- Ornament budget: at most two motif types (fan, medallion, divider, bulbs, steps) visible per viewport.

## Component treatments

- **Nav:** centered wordmark in Limelight uppercase; links split symmetrically left and right of it, Josefin small caps. A 1px brass rule under the full nav with a centered diamond. Sticky; on scroll the wordmark scales from 1.4rem to 1rem and the rule tightens from 16px to 8px below, `--dur-base`.
- **Buttons:** stepped plaques. Primary: brass background, `--color-accent-ink` text, Josefin 600 uppercase letter-spaced, stepped corner shadow recipe above. Hover: the steps close (offsets animate 8px to 0) while the plaque brightens to `#D6B978`, `--dur-fast`. Focus: double-line frame recipe at 3px offset. Active: steps invert direction for one frame. Secondary: transparent with 1px brass border; hover fills via T21 sweep from center outward (both edges toward middle, like curtains closing).
- **Links:** brass, no underline at rest; hover draws a 1px underline from center outward (T22 variant, `background-position: 50% 100%` growing both ways), plus `text-underline-offset: 4px`.
- **Cards/surfaces:** `--color-surface` panels inside double-line frames (single-line 1px `--color-line` for minor cards). No shadows except the stepped recipe. Hover: corner medallions fade in and the inner border brightens to brass, `--dur-fast`.
- **Forms:** inputs as engraved plates: `--color-surface` background, 1px `--color-line` border, cream text, Josefin small-caps labels centered above. Focus: border to brass plus the label gains flanking 12px rules that draw outward (T25 flavor). Errors in `#C97961` prefixed with a small diamond.
- **Tables/lists:** programme style. Rows separated by 1px `--color-line`; leader dots (`.....`) between item and price/value, brass numerals in Limelight. Use real `<table>` or `<dl>` markup.
- **Footer:** the lobby directory. Centered wordmark, sunburst at 0.15 opacity behind it, symmetric link columns, a final ornamental divider, and a colophon line in Josefin small caps ("HOUSE OPENS 19:00 / PROGRAMME SUBJECT TO CHANGE" flavor, product-appropriate).

## Motion signature

- `--ease-signature: cubic-bezier(0.25, 0.1, 0.25, 1)`: even, stately, procession-like. Nothing in this language ever bounces or overshoots; the house manager would not allow it.
- Entrance: **frame-draw**. The hero's double-line frame draws itself: horizontal rules scaleX from center outward, verticals scaleY from top, 600ms staggered 120ms; corner medallions pop in last (scale 0 to 1, 200ms). Meanwhile the headline arrives via T02 line-mask rising between the drawing rules, and the sunburst fades in behind it (opacity 0 to 0.35 over `--dur-slow`). Decks and CTAs follow with T01 rise, 90ms stagger.
- Scroll: T10 role-based reveal flavored deco: section frames draw as they enter (scaleX rules), dividers grow from their center diamond outward, headings mask up, body fades with 8px rise. Rich sections: one T12 pinned sequence maximum (a programme or menu revealing course by course, or a timeline of acts), or one T03 curtain wipe where a full-bleed image is revealed by two panels parting from center. T14 parallax allowed only on the sunburst (0.92x).
- Micro: buttons and links as specced above; card medallion hovers; table rows brighten their leader dots to brass on hover. Numerals in countdowns flip with a 3-step `steps(3)` roll, never a smooth blur.
- Signature moves (pick one): **Curtain call** (T03 flavor): the hero media or final CTA section is revealed by emerald curtain panels parting from center with a slight ease-in start, 900ms; **Bulb chase**: the marquee-bulb border on the final CTA runs a slow chase (background-position animation on the repeating-gradient strip, 3s linear loop, pausing on hover), the only looping motion allowed; **Ticket punch** (T31 flavor): on primary CTA click, a brass circle clips open from the click point and stamps a diamond-shaped punch mark beside the button label.

## Voice

- Announcements, not chatter. Short lines with the cadence of a playbill: "One night only." "Doors at eight."
- Structural text is in small caps and reads like programme headings: "THE PARTICULARS", "PRICES OF ADMISSION", "BY ARRANGEMENT WITH".
- Numerals carry ceremony: dates written out where space allows ("Friday the ninth of May"), prices set in Limelight like a marquee.
- No exclamation marks; the frame provides the emphasis.
- Generic: "Book your tickets now before they sell out!" In this voice: "The house seats four hundred. It will not seat five."
- Generic: "An unforgettable tasting experience." In this voice: "Six pours. Ninety minutes. One chair held for you."

## Hard don'ts

- Nearest slop neighbor: the **Great Gatsby party flyer**. Glitter textures, gold-foil JPEGs, art-deco clip-art borders, script fonts saying "You're invited". The difference is restraint: this language draws its ornament in 1px brass lines and rations it to two motifs per viewport. If it starts to shimmer, it is already the flyer.
- No gold gradients or metallic textures. Brass is the flat hex `#C9A961`; light is suggested by the single radial glow and by brightening on hover, never by simulated shine.
- No script or calligraphic fonts anywhere. Limelight, Cormorant, Josefin, nothing else.
- Symmetry never becomes stiffness. The escape valve is mandatory: the one symmetry break (layout section) plus asymmetric photography subjects inside symmetric frames. If every viewport is a perfect mirror, add the break before shipping.
- Ornament never exceeds two motif types per viewport, and the bulb chase appears once per page or not at all.
- No pure black `#000` and no pure white `#FFF`; the house is emerald and cream.
- Never mix palette variants on one page; the theatre is repainted, not patchworked.
- No rounded corners. Curves belong to the fan motif only.
