# Page Type: SaaS (`saas`)

> Software sold on subscription, marketed to a defined team or role. The visitor arrives from search, an ad, or a referral, mid-comparison, skeptical, and busy. They are asking three questions in order: what is this, is it for people like me, can I trust it. A conversion is a trial signup, a demo booking, or a waitlist entry for sales-led products.

## Conversion goal and CTA policy

- One primary goal per page: `start trial` OR `book demo` (pick per brief; product-led fictional products get trial, enterprise-priced ones get demo).
- Allowed secondary: "see it work" (anchor to the demo/walkthrough section), never a competing conversion.
- Mandated positions: hero, immediately after the strongest proof section, and a dedicated final CTA section. Sticky nav carries the primary CTA after the hero scrolls out.
- CTA copy names the outcome or the effort, never "Get started" / "Learn more". Good: "Close the books in 3 days", "Watch a 4-minute teardown", "Start free, invite your team later".
- Risk reducer within 24px of every primary CTA: trial length, "no card", cancellation terms, SOC2 line, or seat pricing. Specific, not "no strings attached".

## Section anatomy

Required, in this order unless a brief says otherwise:

1. **Nav**: wordmark, 3-5 anchors, primary CTA.
2. **Hero**: eyebrow (category claim or audience), headline (the outcome, not the tool), subhead (mechanism: how it gets the outcome), primary CTA + risk reducer, proof atom (one number or one customer quote fragment). Hero media per design language: product-truthful (interface fragment, data visual, diagram), never a floating browser screenshot at an angle.
3. **Problem mirror** (optional but encouraged): 2-4 sentences or a composed vignette naming the current painful workflow. The visitor must think "that is my Tuesday".
4. **How it works**: 3-4 steps or a walkthrough. This is a rich-motion candidate (T11/T12). Concrete inputs and outputs per step, not "connect, configure, celebrate".
5. **Capability deep-dives**: 2-4 sections, each ONE capability with a specific artifact (a real-looking table, log, report, diff). Layouts must differ per section (MANIFESTO 1.3: no identical alternating rows).
6. **Proof**: named humans with roles at named fictional companies, specific outcomes with numbers and timeframes. One long-form pull-quote beats six one-liners. Metrics per 01-ARCHITECTURE content rules (non-round).
7. **Pricing** (product-led briefs): 2-3 tiers max, one visually dominant, per-seat or flat stated plainly, no "Contact us" on all tiers. Demo-led briefs replace this with "What a rollout looks like" (timeline section).
8. **FAQ**: 4-6 real objections (migration, security, pricing edges, team adoption), answered directly in 2-4 sentences. Native `<details>` with designed disclosure motion.
9. **Final CTA**: restate the outcome in fresh words + primary CTA + risk reducer. May carry the signature move.
10. **Footer** per design language.

Copy length: trial-goal pages run lean (visitor can test the claims themselves); demo-goal pages run longer with more proof (the page must do the selling). This follows the free/paid copy-length rule from conversion research.

## Content schema extensions

`sections[]` kinds used: `problem`, `how_it_works` (steps: [{title, body, artifact}]), `capability` (title, body, artifact, layout_note), `proof` (quotes: [{quote, name, role, company, metric}]), `pricing` (tiers: [{name, price, unit, features[], dominant}]), `rollout` (steps with durations), `faq` (items: [{q, a}]), `cta_final`.

## SEO notes

- JSON-LD: `SoftwareApplication` with `applicationCategory`, `offers` (price, priceCurrency, trial), `aggregateRating` omitted (do not fabricate ratings markup; keep proof in body copy).
- Title pattern: `<Outcome> | <Product>` or `<Product>: <category claim>`. Description: the mechanism + the proof atom.
- One `<h1>` = hero headline. Capability sections are `<h2>`.

## Roster: 25 pages

| id | slug | fictional product | language | hero | mandate |
|---|---|---|---|---|---|
| saas-001 | ledger-close | Month-end close automation for accounting teams | 01-swiss-ledger | I | T30 entrance; pinned ledger-fill walkthrough (T12) |
| saas-002 | churn-radar | Churn prediction for subscription DTC brands | 16-bento-console | A | Panel grid assembles beside the pitch; churn sparklines draw (T11) |
| saas-003 | oncall-relay | Incident response and paging for platform teams | 03-terminal-phosphor | F | T04 typed incident feed; log-stream marquee (T16) |
| saas-004 | freight-lane | Container tracking and demurrage alerts for importers | 22-terminus-board | F | Departure-board hero of port calls; T36 split-flap status flips |
| saas-005 | atelier-books | Client and invoice management for interior design studios | 05-noir-atelier | B | Ivory type monument in the dark; T02 entrance; T31 ink spread on CTA |
| saas-006 | greenhouse-io-ops | Climate control monitoring SaaS for greenhouse operators | 04-terra-workshop | A | 60/40 split; botanical SVG grows on scroll (T11) |
| saas-007 | presswire | Newsroom CMS for local publishers | 02-editorial-broadsheet | D | Masthead hero; T15 reading progress rule |
| saas-008 | queue-theory | Waitlist and capacity management for clinics | 09-porcelain-air | F | Calm queue console; blur-in entrance (T01 variant); queue dots choreography |
| saas-009 | splitrun | Feature flagging and experiments for mobile teams | 11-kinetic-editorial | E | Variant halves scrub apart on scroll (T17); hypothesis marquee (T16) |
| saas-010 | grandstand | Membership and box office SaaS for theatres | 08-deco-marquee | K | Corridor of proscenium frames; frame-draw entrance |
| saas-011 | spec-sheet | CPQ and quoting for industrial distributors | 23-midcentury-annual | I | Quote table as annual-report plate; geometric section dividers |
| saas-012 | fieldnotes-crm | CRM for landscape architecture firms | 24-sketch-margin | L | Marginalia hero; marker highlights draw across won deals |
| saas-013 | night-audit | Revenue reconciliation for boutique hotels | 19-grain-cinema | D | Title-card masthead; T38 letterbox reveal; timecode ledger rows |
| saas-014 | packet-witness | Network forensics and replay for security teams | 20-acid-utility | I | Hex-dump spec hero; barcode section labels; T39 glitch on verdicts |
| saas-015 | chorus-hq | Rehearsal scheduling for choirs and orchestras | 18-type-specimen | B | Type monument set like a concert bill; voice-part glyph waterfall |
| saas-016 | mold-flow | Injection molding job tracking for job shops | 07-industrial-spec | G | Machine pedestal with part-number callouts; hazard-stripe dividers |
| saas-017 | first-chair | Legal intake and conflict checks for small firms | 15-archive-index | L | Case-file index hero; T19 cursor-follow matter previews |
| saas-018 | tuck-shop | Inventory and margin tracking for independent grocers | 06-toybox-pop | J | Shelf horizon split; price-tag stickers drop (T33) |
| saas-019 | census-loop | Resident feedback platform for city governments | 13-brutalist-poster | B | Ballot-type monument; highlighter-yellow CTA; text-as-texture rolls |
| saas-020 | dark-pool | Booking and lane management for swim schools | 12-depth-field | J | Water-line horizon; T35 depth dolly through lanes; glow cyan wake |
| saas-021 | verse-metrics | Royalty accounting for independent record labels | 10-riso-print | D | Riso masthead; spinning record marquee (T16) |
| saas-022 | cold-chain-watch | Temperature compliance for food logistics | 14-chrome-liquid | A | Chrome sensor split; T37 sweep across live temp readouts |
| saas-023 | plot-thickens | Editorial pipeline for book publishers | 17-scrolly-atlas | L | Manuscript-margin chapters; pinned pipeline diagram evolves (T12) |
| saas-024 | rig-count | Maintenance scheduling for equipment rental fleets | 25-pixel-arcade | H | Diagonal yard level; fleet sprites move in steps (T40); T05 HUD counters |
| saas-025 | supper-club | Reservations and prix-fixe management for pop-up restaurants | 21-soft-inflate | C | Full-bleed soft set; course cards inflate in sequence (T12) |

Language counts: each of 01-25 exactly once. No (language, archetype) pair repeats within this type.
