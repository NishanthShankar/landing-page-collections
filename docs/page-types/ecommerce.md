# Page Type: Ecommerce Product (`ecommerce`)

> A single-product DTC page: one hero SKU or one tight product line (a trio, a set, a club). The visitor arrives from a social ad, a review, or a gift search, holding a phone, half-distracted, and price-aware. They are asking: what exactly is this, why is it better than the cheap version, and what happens if I hate it. A conversion is an add to cart or a direct buy; for consumables, a subscription start.

## Conversion goal and CTA policy

- One primary goal per page: `add to cart` OR `buy now` (single-SKU checkout). Subscription products lead with the subscribe option preselected but never hide the one-time price.
- Allowed secondary: "see ingredients" / "see materials" (anchor link), never a newsletter signup competing above the fold.
- Mandated positions: inside the hero buy box, after the transparency section (ingredients/materials), and in the final section. On mobile, a sticky buy bar (spec below) carries the CTA from the moment the hero buy box scrolls out until the footer.
- CTA copy states the transaction plainly with the price visible in or beside the button: "Add to cart, $34", "Start the club, $18/mo". Never "Shop now", never "Treat yourself".
- Risk reducers within 24px of every CTA, always two of: shipping cost/threshold line ("Ships free over $40, otherwise $6"), delivery window ("Arrives in 3-5 days"), returns line ("60-day returns, we pay the label"), guarantee. Written as facts, not badges.

## Section anatomy

Required, in this order unless a brief says otherwise:

1. **Nav**: wordmark, at most 3 anchors, cart indicator. Keep it thin; this page has one job.
2. **Hero with buy box.** The buy box is a designed object and must contain, in this order: product name, one-line what-it-is, price (with per-unit math for consumables: "$24 / 12 bottles = $2 a bottle"), variant selector if any (flavor, size, color; radio-style, never a dropdown), quantity or subscription toggle, primary CTA, the two risk reducers. Hero media: the product rendered honestly per the design language (illustration, treated photography per BUILD-GUIDE 3.6, or typographic composition). The buy box is the page's most-crafted component; its focus states, variant selection motion, and price update behavior all get micro-interaction treatment (T25, T23).
3. **Sensory / use vignette.** 2-4 sentences or a composed scene that puts the product in the buyer's hands. Sensory copy rule: concrete sensory nouns and verbs only (what it smells, sounds, weighs, feels like at minute one and month six). Banned: "premium quality", "crafted with care", "elevate your".
4. **Transparency section.** Ingredients with percentages and origins, or materials with weights and sources ("18oz waxed canvas from a Scottish mill", "72% cacao, Ucayali river valley"). This is the trust engine of DTC. Table or manifest layout per language; a strong T11/T12 rich-motion candidate (label unfurls, garment explodes into panels, tin opens into layers).
5. **Why it is better.** One honest comparison against the generic alternative: the mass-market version's compromise vs this product's choice. Framed as facts, not a competitor takedown table.
6. **Proof.** UGC energy without stock photography: typographic testimonials (large pull-quotes with name, city, purchase detail: "verified, 3rd reorder"), illustrated avatars or initial monograms per the language, star ratings only as text with counts ("4.7 from 1,283 buyers", non-round). One review must mention a flaw honestly handled ("wish it came in a bigger tin").
7. **Subscription vs one-time** (consumables only): side-by-side math, cadence options, "skip or cancel anytime, from your account, no email required". Never preselect without showing the one-time price.
8. **FAQ**: shipping edges, allergens/care, sizing, returns process step by step. 4-6 items, `<details>`.
9. **Final CTA**: restate the product's single best fact + buy box repeat (condensed) + risk reducers.
10. **Footer** per design language.

Scarcity honesty rule: no countdown timers on this type, ever (there is no real deadline). Small-batch counts are allowed only when plausible and specific ("Batch 41: 212 of 400 jars left") and must never animate downward on the visitor.

Sticky mobile buy bar spec: appears after the hero buy box exits the viewport (IntersectionObserver on the buy box, not a scroll offset). Contents: product name truncated, price, one CTA. Height 56-64px, respects `env(safe-area-inset-bottom)`, enters with a 200ms rise (T01 flavor), never covers the footer (unpins at final section). It is part of the page's design language, not a grey utility bar.

## Content schema extensions

`sections[]` kinds used: `buy_box` (price, unit_math, variants[], subscription {cadences[], discount}, risk_reducers[]), `sensory` (body), `transparency` (rows: [{component, detail, origin}]), `comparison` (theirs, ours), `proof` (reviews: [{quote, name, city, detail, rating}], aggregate {score, count}), `subscription_math`, `faq`, `cta_final`.

## SEO notes

- JSON-LD: `Product` with `offers` (`price`, `priceCurrency`, `availability`, `priceValidUntil`), `hasMerchantReturnPolicy` (merchantReturnDays, returnFees), `shippingDetails` (`OfferShippingDetails` with rate and delivery time), `brand`. Aggregate rating markup only if the body copy shows the same numbers.
- Title pattern: `<Product name>: <what it is in plain words>`. Description: the single best fact + the guarantee.
- Product media needs descriptive alt text written like a catalog line, not "product image".

## Roster: 25 pages

| id | slug | fictional product | language | hero | mandate |
|---|---|---|---|---|---|
| ecommerce-001 | ember-ridge | Small-batch fermented hot sauce trio | 20-acid-utility | H | Diagonal scoville ladder in acid; T39 glitch on heat flip; barcode batch tags |
| ecommerce-002 | grove-and-stone | Single-estate olive oil, harvest-dated | 04-terra-workshop | J | Split horizon grove/bottle; T11 pour scrub |
| ecommerce-003 | northlight-shell | Three-layer waterproof field jacket | 07-industrial-spec | C | Full-bleed storm atmosphere; dimension-line fabric callouts |
| ecommerce-004 | tidesong-tins | Artisan tinned fish library, 6 coastal recipes | 15-archive-index | I | Recipe index rows; T19 cursor-follow tin-art previews; Klein blue rules |
| ecommerce-005 | veilleuse | Extrait de parfum in a refillable flacon | 05-noir-atelier | C | Slow atmosphere entrance; T31 ink spread on buy |
| ecommerce-006 | copperline | Heirloom cast iron skillet, machined smooth | 13-brutalist-poster | A | Bebas IRON monument; raw spec list; sticky-stack seasoning steps (T18) |
| ecommerce-007 | meridian-spf | Mineral sunscreen for daily wear, SPF 42 | 09-porcelain-air | A | Blur-in entrance; transparency table as clinical panel |
| ecommerce-008 | penny-farthing | Mismatched-by-design sock club | 06-toybox-pop | E | Sock drawer collage; springy variant picker |
| ecommerce-009 | quarterbound | Letterpress notebooks, sewn spines | 24-sketch-margin | D | Notebook masthead with margin doodles; marker swatch tests; wobbly rules |
| ecommerce-010 | saltglaze | Stoneware dinner set for six | 23-midcentury-annual | G | Literal geometric plate compositions; print-trio glaze variants |
| ecommerce-011 | lumen-task | Machined aluminum desk lamp, 3 CCT modes | 14-chrome-liquid | G | Machined pedestal; T37 chrome sweep along the arm; CCT toggle retints the scene |
| ecommerce-012 | drift-linen | Stonewashed flax linen bedding | 21-soft-inflate | J | Puffed duvet horizon; pillow squash on hover; cloud-soft reveals |
| ecommerce-013 | good-boy-biscuits | Single-ingredient dog treats, 4 proteins | 11-kinetic-editorial | B | Headline width wags on scroll (T17); ultramarine on bone |
| ecommerce-014 | vesper-amaro | Small-batch aperitivo, 24 botanicals | 19-grain-cinema | K | Arch corridor pulls to the bottle; timecode-paced dissolves (T38) |
| ecommerce-015 | keystrata | Gasket-mount mechanical keyboard kit | 03-terminal-phosphor | I | Switch spec ledger; typed switch-sound legend (T04); per-key glow micro |
| ecommerce-016 | rolltop-atelier | Waterproof bike commuter bag, 22L | 22-terminus-board | I | Contents manifest flips in as split-flap rows (T36); platform arrows |
| ecommerce-017 | second-order | Field watch with COSC-grade movement | 01-swiss-ledger | F | Spec panel as watch dial; tolerance table draws |
| ecommerce-018 | seville-and-sons | Bitter orange marmalade, four-generation recipe | 02-editorial-broadsheet | L | Marginalia hero: recipe notes in margins |
| ecommerce-019 | hearthwick | Beeswax candles, hand-dipped pairs | 12-depth-field | G | Candle pedestal amid flame-lit depth planes (T35); single flicker loop |
| ecommerce-020 | loch-and-loom | Cashmere throw, undyed highland tones | 17-scrolly-atlas | A | Pinned highland map evolves fleece to throw (T12); chapter rail (T15) |
| ecommerce-021 | palace-and-pip | Gilt-edged playing cards, deco court faces | 08-deco-marquee | K | Card corridor deals toward CTA; frame-draw entrance |
| ecommerce-022 | marquee-glass | Etched coupe glasses, set of four | 16-bento-console | H | Panel grid assembles the set of four; etch lines draw in amber |
| ecommerce-023 | still-water-labs | Electrolyte powder, no sweeteners | 18-type-specimen | B | Element glyph monument; waterfall of mineral ratios; forest ink |
| ecommerce-024 | solder-society | Beginner electronics kit, 12 build projects | 25-pixel-arcade | E | Component sprite collage lights up in steps (T40); insert-coin CTA press |
| ecommerce-025 | pressgang-supply | Screen-printed shop tees, monthly drop | 10-riso-print | D | Zine masthead; misregistered drop number stamp |

Language counts: each of 01-25 exactly once. No (language, archetype) pair repeats within this type.
