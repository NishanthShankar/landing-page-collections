# Page Type: Prelaunch (`prelaunch`)

> Waitlist and coming-soon pages for things that do not exist yet: apps in beta, first hardware runs, restaurants fitting out, games in development, funds raising. The visitor arrives from a teaser post, a founder's thread, or word of mouth, curious but with nothing to evaluate. There is no product to try and no proof to weigh, so the page trades on exactly two assets: intrigue and credibility. A conversion is one email address.

## Conversion goal and CTA policy

- One goal, no exceptions: email capture. ONE input field, one submit button. No secondary CTA anywhere on the page. No "follow us on X" links competing above the footer. This is squeeze page discipline: everything on the page either builds desire for the notify moment or gets cut.
- The capture form appears at most twice: in or directly under the hero, and (on the longer variants) repeated at the page's end. Both submit to the same goal.
- CTA copy names what the visitor gets and when, never "Sign up" or "Join waitlist" alone. Good: "Get the opening menu first", "Reserve batch 001", "Be playing in the first hour of beta".
- Risk reducer within 24px of the field: sending frequency and exit terms, stated like a human. "One email when doors open. Nothing else." beats any privacy-policy link.
- After submit, the success state is designed, not an alert: inline confirmation using T25 input life, ideally with waitlist feedback ("You are number 312 in line") when the fiction supports it. The success state is a legitimate place for the page's signature move to land.

## Section anatomy

Prelaunch pages are SHORT. Total section count is 3 to 5, full stop. A prelaunch page with seven sections is a product page cosplaying as a teaser and fails review. The canonical stack:

1. **Hero + capture** (required): eyebrow (category + launch window), headline (the promise of the thing, not the fact it is coming), subhead (one or two sentences of mechanism), the capture form, risk reducer. On the shortest variants this section IS the page.
2. **Intrigue** (required unless the hero carries it): one section that makes the thing feel real and specific. A single artifact: the dish, the dial, the interface fragment, the first level, the route map. Rendered in the design language's native media (inline SVG, typographic composition, treated illustration). This is the page's best rich-motion candidate (T11 scrub or T12 pin).
3. **Proof atom** (required): exactly one credibility signal. The founder's one-line record ("From the team that ran service at Lyle's for six years"), a concrete production fact ("Batch 001 is 400 units, milled in Sheffield"), or an honest count ("2,914 people are already in line"). One. A prelaunch page with a proof WALL reads as insecure.
4. **Launch window** (optional, may live inside hero or footer): an honest statement of when. "Autumn 2026" or "Doors open March 14" if a real date exists. NEVER a fake countdown timer. Countdowns are allowed only when the brief specifies a true dated event, and then they are designed objects in the language's voice (mono split-flap in 01, marquee bulbs in 08).
5. **Footer** (required): minimal. Maker identity, one contact, colophon. No sitemap of links to pages that do not exist.

Copy rules for intrigue without vagueness:

- Tease the mechanism, not the existence. "Something big is coming" and "We are reimagining X" are banned framings. Instead reveal one true, specific thing and withhold the rest: "A watch dial ruled like a ledger. Ships with its own audit certificate. The movement is the secret."
- Concrete nouns only. If the product is food, name a dish. If hardware, name a material and a number. If software, name the input and the output.
- The withheld part should be named as withheld ("The third feature stays quiet until March"), which is honest and builds more pull than fog.
- Referral-to-move-up patterns (share a link, jump the queue) are allowed when the brief calls for them, implemented as part of the designed success state, never as a popup.

Because the page is small, the signature move (02-MOTION layer 4) carries more of the identity than on any other type. Budget it accordingly: this is the type where each design language performs its purest, most theatrical expression. Prefer the boldest hero archetypes (B type monument, C full-bleed immersion, E stacked collage, K corridor); a prelaunch page has no content burden to excuse timidity.

## Content schema extensions

`sections[]` kinds used: `capture` ({placeholder, cta_label, risk_reducer, success: {headline, body, position_feedback, referral: {enabled, copy} }}), `intrigue` ({title, body, artifact, motion_note}), `proof_atom` ({kind: "maker | production | count", text}), `launch_window` ({statement, dated: bool, date}), `footer_minimal`.

## SEO notes

- JSON-LD: `WebPage` with `potentialAction`: `RegisterAction` (target = the page URL + form anchor, name = the CTA label). If the brief has a true dated opening, an additional `Event` node is permitted.
- Thin pages still carry the FULL meta floor: title under 60 chars, description under 155, canonical, OG image, Twitter card. A prelaunch page is shared more than any other type, so the OG image is not optional and should restate the hero promise visually.
- Title pattern: `<Product>: <the promise>`. Description teases the mechanism and states the launch window.
- One `<h1>` = hero headline even when the page is one screen tall.

## Roster: 25 pages

| id | slug | fictional product | language | hero | mandate |
|---|---|---|---|---|---|
| prelaunch-001 | still-air | Noise-cancelling window insert, first production run | 07-industrial-spec | I | Spec-sheet hero; cross-section diagram scrubs open (T11); dimension-line stats |
| prelaunch-002 | murmur-diary | Voice-first journaling app in private beta | 09-porcelain-air | B | Blur-in type monument (T01 variant); breath-paced pulse signature |
| prelaunch-003 | copper-kitchen | Restaurant opening in a former foundry | 05-noir-atelier | C | Full-bleed atmosphere; opening menu line-masks in (T02) |
| prelaunch-004 | packet-quest | Cooperative network-engineering puzzle game | 03-terminal-phosphor | F | Typed boot sequence (T04); capture form styled as login prompt |
| prelaunch-005 | seed-round-zine | Print zine about startup failures, issue 01 | 10-riso-print | D | Zine masthead cover, issue 01; overprint shift hovers (T34) |
| prelaunch-006 | orchard-fund | Community solar orchard investment fund | 04-terra-workshop | K | Corridor of orchard rows toward the capture form; sapling grows with scroll (T11) |
| prelaunch-007 | night-train-hotel | Sleeper-train hotel route relaunch | 22-terminus-board | K | Corridor of carriage frames; split-flap route board (T36) |
| prelaunch-008 | ledger-watch | Mechanical watch with a ledger-ruled dial, batch 001 | 01-swiss-ledger | I | Spec-sheet hero; serial number counts to yours (T05) |
| prelaunch-009 | bramble | Foraging map app for families | 06-toybox-pop | H | Trail on a diagonal; finds drop as stickers (T33) |
| prelaunch-010 | broadsheet-daily | Slow-news morning paper, one sheet a day | 02-editorial-broadsheet | D | Masthead hero; edition number ticks; subscribe as subscription slip |
| prelaunch-011 | glasshouse-audio | Hand-built valve amplifier, run of 60 | 14-chrome-liquid | C | Full-bleed liquid chrome; sweep across the chassis (T37) |
| prelaunch-012 | fog-signal | Weather radio for small boats | 12-depth-field | C | Fog planes dolly (T35); silent beacon pulse |
| prelaunch-013 | paper-planets | Papercraft solar system kits | 21-soft-inflate | G | Inflated paper planets orbit the capture field; soft settle (T33) |
| prelaunch-014 | root-cellar | CSA winter vegetable share, season one | 23-midcentury-annual | J | Harvest report plates; share counter (T05) |
| prelaunch-015 | terminal-velocity | Type-racing esport league, season zero | 20-acid-utility | F | Acid scoreboard console; WPM marquee (T16); glitch-step start (T39) |
| prelaunch-016 | the-annex | Members reading room opening above a bookshop | 24-sketch-margin | L | Margin-annotated floor plan; capture styled as a library card |
| prelaunch-017 | porcelain-lab | Skincare formulated per postcode water hardness | 11-kinetic-editorial | A | Headline weight scrubs with scroll (T17); postcode ticker (T16) |
| prelaunch-018 | brasserie-vingt | Twenty-seat tasting counter, reservations by list | 08-deco-marquee | B | Deco type monument; frame-draw entrance |
| prelaunch-019 | freight-club | Group-buy sea freight for small importers | 15-archive-index | J | Freight manifest index over a waterline; cursor-follow route previews (T19) |
| prelaunch-020 | wildtype | Variable font family, specimen preview | 18-type-specimen | B | Waterfall specimen monument; weight axis scrubs (T17) |
| prelaunch-021 | quiet-mode | Phone lockbox with a timed latch | 13-brutalist-poster | H | Diagonal PUT IT AWAY monument; highlighter launch date |
| prelaunch-022 | riverline | Kayak commuting pilot program | 17-scrolly-atlas | A | Pinned route map draws downstream per chapter (T12) |
| prelaunch-023 | solder-club | Monthly electronics kit subscription | 16-bento-console | A | Kit parts assemble into a bento panel column; solder-temp sparkline (T11) |
| prelaunch-024 | pogo-post | Postcard app connecting kids and grandparents | 25-pixel-arcade | E | Sprite postcards hop in pixel steps (T40); coin-slot send button |
| prelaunch-025 | gilded-reel | Restored single-screen cinema reopening | 19-grain-cinema | K | Corridor of frames; letterbox reveal (T38); reel timecode |

Language counts: each of 01-25 exactly once. No (language, archetype) pair repeats within this type.
