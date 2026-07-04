# Page Type: Hardware Product (`hardware`)

> A physical tech product: a device, instrument, appliance, wearable, tool, or piece of audio gear. The visitor arrives from a review, a search, or word of mouth, wanting to hold the thing through the screen. They are asking: what does it actually do, is it well made, what exactly do I get, and what happens if it breaks. A conversion is a purchase, a preorder, or a "join the production run" reservation for small-batch products.

## Conversion goal and CTA policy

- One primary goal per page: `buy now`, `preorder`, or `reserve a unit` (small-batch runs). The brief says which.
- Allowed secondary: "see full specs" (anchor to the spec table), never a second purchase path.
- Mandated positions: hero, directly after the spec table, and the final CTA section. A slim sticky buy bar (product name, price, CTA) may appear after the hero scrolls out; if used it must be designed in the page's language, not a white overlay strip.
- Price is visible in the hero. Hiding price on a hardware page reads as a trap. Preorders show price plus ship window ("Ships March 2027, batch of 400").
- CTA copy is concrete: "Preorder, $349", "Reserve unit 214 of 400", "Add to cart". Never "Get yours today!".
- Risk reducers within 24px of every primary CTA: warranty length, return window, shipping cost/time, and for preorders the refund policy. Pick the two most relevant, state them with numbers.

## Section anatomy

Required, in this order unless a brief says otherwise:

1. **Nav**: wordmark, 3-4 anchors (Specs, Gallery, FAQ), primary CTA with price.
2. **Hero**: the object is the star. Eyebrow (category or batch number), headline (what owning it changes, not what it is), subhead (the one engineering claim that matters), price + CTA + risk reducers, and the product rendered large. Product-as-hero rules per archetype: G puts the object on a pedestal with copy orbiting; A gives the object the larger column; C makes the object environment-scale; I leads with the spec sheet and lets the object sit inside the table; B is type-only and earns the object's reveal one scroll later. The object must never be a stock-style perspective mockup floating on a gradient.
3. **The one claim** (optional): a single section proving the hero's engineering claim with a diagram, cutaway, or measurement plot.
4. **Detail gallery**: 3-5 tight crops of the object (ports, texture, mechanism, seams). Each crop gets a one-line caption written like a caption, not marketing copy ("CNC-milled latch, 1,200-cycle rated"). Layouts must differ; no uniform card grid.
5. **Exploded view / how it is built**: the type's signature rich-motion candidate. T32: the object separates into labeled layers in a pinned section (T12) as the visitor scrolls. If the brief does not mandate T32, this section is a materials-and-construction story with T10 reveals.
6. **Spec table**: real `<table>`, full honest numbers: dimensions, weight, battery, materials, connectivity, operating range, certifications. Mono or tabular figures per language. This section is a trust engine; specificity here does more selling than adjectives anywhere else.
7. **In the box**: itemized contents, drawn as inline SVG line-art pieces, each labeled. Quantities exact ("2x 1.5m braided USB-C").
8. **Versus previous gen or versus the workaround** (optional, encouraged for v2+ fictional products): a two-column honest comparison with 4-6 rows. Numbers, not checkmark walls.
9. **Proof**: owner quotes with names and use contexts ("field-tested by a glacier survey team"), publication-style pull quotes from fictional trade press. Metrics non-round.
10. **FAQ**: shipping, warranty claims process, repairability, spare parts, compatibility. 4-6 items, direct answers.
11. **Final CTA**: restate ownership outcome, price, ship line, CTA. May carry the signature move.
12. **Footer** per design language.

Price anchoring: when the product replaces a service or a pro-grade alternative, one line may anchor ("A single survey callout costs $600. This is $349, once."). Never fake strikethrough discounts.

Media rule: this repo uses no stock photography. Hardware pages are built on precise technical illustration: inline SVG line-art, cutaways, dimension drawings, and flat-shaded renders treated in the page's palette (duotone or posterized so the page owns them). Author SVGs with real proportions taken from the spec table. A page whose object drawing contradicts its own spec table fails review.

## Content schema extensions

`sections[]` kinds used: `claim_proof` (title, body, artifact), `gallery` (crops: [{src, caption}]), `exploded` (layers: [{label, note}]), `spec_table` (groups: [{group, rows: [{k, v}]}]), `in_the_box` (items: [{qty, item}]), `versus` (columns: [name, name], rows: [{k, a, b}]), `proof`, `faq`, `cta_final`. Hero gains `price`, `ship_line`, `batch` fields.

## SEO notes

- JSON-LD: `Product` with `name`, `description`, `brand` (fictional), `offers` (`price`, `priceCurrency`, `availability`: InStock or PreOrder), `material` where meaningful. Omit `gtin` and `aggregateRating` (never fabricate ratings markup).
- Title pattern: `<Product>: <the one claim> | $<price>`. Description: the claim plus ship line.
- Spec table marked up as a real table; search engines extract these for product panels.

## Roster: 25 pages

| id | slug | fictional product | language | hero | mandate |
|---|---|---|---|---|---|
| hardware-001 | strata-meter | Pocket soil sensor for market gardeners | 04-terra-workshop | G | T32 exploded probe layers; seed-packet in-the-box art |
| hardware-002 | onyx-cell | Modular power station for off-grid cabins | 07-industrial-spec | I | Spec-sheet hero; dimension lines draw on scroll (T11) |
| hardware-003 | aria-loom | Desktop Jacquard loom for textile studios | 02-editorial-broadsheet | D | Masthead as pattern card; thread-path scrub (T11) |
| hardware-004 | night-owl-deck | Backlit split mechanical keyboard | 03-terminal-phosphor | F | T04 typed demo inside the hero frame; per-key glow micro |
| hardware-005 | crescent-kiln | Countertop ceramics kiln | 04-terra-workshop | J | Split horizon with kiln-glow band; firing-temp counter (T05) |
| hardware-006 | meridian-chrono | Titanium GPS field watch | 05-noir-atelier | G | Pedestal; T14 depth; caseback engraving reveal signature |
| hardware-007 | pika-bot | Screen-free coding robot for kids 6-10 | 06-toybox-pop | E | T33 parts drop and settle; sensor eye follows cursor |
| hardware-008 | ferro-press | Manual lever espresso machine | 05-noir-atelier | C | Full-bleed steam atmosphere; pressure gauge scrub (T11) |
| hardware-009 | gale-mast | Rooftop wind sensor for solar installers | 07-industrial-spec | J | Roofline horizon diagram; live wind-speed marquee (T16) |
| hardware-010 | quartz-slate | E-ink writing tablet | 09-porcelain-air | B | Type monument with e-ink refresh stagger as the entrance |
| hardware-011 | boro-flask | Vacuum lab flask for field science teams | 01-swiss-ledger | I | Ledger hero; T30 grid materialize; thermal chart T11 |
| hardware-012 | echo-brick | Pocket sampler synthesizer | 10-riso-print | E | T34 overprint hovers; step-sequencer marquee (T16) |
| hardware-013 | warden-lock | Offline smart lock with mechanical failsafe | 09-porcelain-air | K | Corridor of nested door frames; bolt-slide CTA micro |
| hardware-014 | atlas-legs | Carbon travel tripod | 01-swiss-ledger | A | 70/30 split; leg-geometry diagram assembles (T11) |
| hardware-015 | ember-arch | Wood-fired outdoor pizza oven | 04-terra-workshop | C | Full-bleed ember atmosphere; dome cutaway pinned (T12) |
| hardware-016 | signal-fin | Bike radar and brake light | 06-toybox-pop | J | Road horizon; approaching-traffic dots choreography |
| hardware-017 | verdi-hive | Sensor-monitored beehive kit | 02-editorial-broadsheet | L | Marginalia hero as a naturalist's log; hive cutaway |
| hardware-018 | lumen-brick | Pocket cinema LED panel for filmmakers | 08-deco-marquee | K | Corridor of light frames; CRI spec table in brass rules |
| hardware-019 | tessera-tile | Modular acoustic wall tiles | 09-porcelain-air | E | Stacked tile collage assembles on scroll; NRC chart |
| hardware-020 | rook-router | Travel router with built-in VPN | 03-terminal-phosphor | I | Hex-dump spec hero; packet counters (T05); amber variant |
| hardware-021 | pluma-51 | Refillable stylus and fountain pen hybrid | 05-noir-atelier | L | Marginalia; ink-line draws the page's rules as signature |
| hardware-022 | brace-jack | Hydraulic bike repair stand | 07-industrial-spec | G | Pedestal with load-rating callouts; clamp-action micro |
| hardware-023 | frost-larder | Fermentation and curing fridge | 01-swiss-ledger | F | Console frame: temperature program panel; Ledger Blue variant |
| hardware-024 | tivoli-letters | LED marquee letter lights for home bars | 08-deco-marquee | H | Diagonal composition; bulb-by-bulb ignition entrance |
| hardware-025 | veil-frame | Air quality monitor disguised as wall art | 10-riso-print | B | Type monument; ink density visualizes AQI as signature |

Language counts: 01 x3, 02 x2, 03 x2, 04 x3, 05 x3, 06 x2, 07 x3, 08 x2, 09 x3, 10 x2. No (language, archetype) pair repeats.
