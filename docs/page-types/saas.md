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
| saas-002 | churn-radar | Churn prediction for subscription DTC brands | 06-toybox-pop | B | T33 stat stickers; springy pricing toggle |
| saas-003 | oncall-relay | Incident response and paging for platform teams | 03-terminal-phosphor | F | T04 typed incident feed; log-stream marquee (T16) |
| saas-004 | freight-lane | Container tracking and demurrage alerts for importers | 07-industrial-spec | J | Route diagram scrub (T11); dimension-line stats |
| saas-005 | atelier-books | Client and invoice management for interior design studios | 05-noir-atelier | G | T02 entrance; T31 ink spread on CTA |
| saas-006 | greenhouse-io-ops | Climate control monitoring SaaS for greenhouse operators | 04-terra-workshop | J | Botanical SVG grows on scroll (T11) |
| saas-007 | presswire | Newsroom CMS for local publishers | 02-editorial-broadsheet | D | Masthead hero; T15 reading progress rule |
| saas-008 | queue-theory | Waitlist and capacity management for clinics | 09-porcelain-air | A | Blur-in entrance (T01 variant); queue dots choreography |
| saas-009 | splitrun | Feature flagging and experiments for mobile teams | 10-riso-print | E | T34 overprint hovers; A/B halves of the hero misregister |
| saas-010 | grandstand | Membership and box office SaaS for theatres | 08-deco-marquee | K | Corridor of proscenium frames; frame-draw entrance |
| saas-011 | spec-sheet | CPQ and quoting for industrial distributors | 01-swiss-ledger | F | Quote table assembles row by row (T12); Ledger Blue variant |
| saas-012 | fieldnotes-crm | CRM for landscape architecture firms | 04-terra-workshop | L | Marginalia hero with hand-drawn annotations |
| saas-013 | night-audit | Revenue reconciliation for boutique hotels | 05-noir-atelier | I | Ledger-as-luxury: gold hairline table draws in |
| saas-014 | packet-witness | Network forensics and replay for security teams | 03-terminal-phosphor | I | Hex-dump hero; T05 counters; amber palette variant |
| saas-015 | chorus-hq | Rehearsal scheduling for choirs and orchestras | 02-editorial-broadsheet | B | Type monument hero set like a concert bill |
| saas-016 | mold-flow | Injection molding job tracking for job shops | 07-industrial-spec | F | Machine status board; hazard-stripe section dividers |
| saas-017 | first-chair | Legal intake and conflict checks for small firms | 09-porcelain-air | K | Nested-frame corridor to CTA; weightless reveals |
| saas-018 | tuck-shop | Inventory and margin tracking for independent grocers | 06-toybox-pop | E | Shelf collage hero; price-tag stickers drop (T33) |
| saas-019 | census-loop | Resident feedback platform for city governments | 01-swiss-ledger | B | Type monument; red stamp signature on submit |
| saas-020 | dark-pool | Booking and lane management for swim schools | 08-deco-marquee | J | Split horizon: deco "water line" divides hero |
| saas-021 | verse-metrics | Royalty accounting for independent record labels | 10-riso-print | D | Riso masthead; spinning record marquee (T16) |
| saas-022 | cold-chain-watch | Temperature compliance for food logistics | 09-porcelain-air | F | Frost-precise console; temperature line scrub (T11) |
| saas-023 | plot-thickens | Editorial pipeline for book publishers | 02-editorial-broadsheet | L | Marginalia hero as manuscript margins with proof quotes |
| saas-024 | rig-count | Maintenance scheduling for equipment rental fleets | 07-industrial-spec | I | Spec-sheet hero; T15 "unit 04/12" ticker |
| saas-025 | supper-club | Reservations and prix-fixe management for pop-up restaurants | 05-noir-atelier | C | Full-bleed atmosphere; menu-course pinned sequence (T12) |

Language counts: 01 x3, 02 x3, 03 x2, 04 x2, 05 x3, 06 x2, 07 x3, 08 x2, 09 x3, 10 x2. No (language, archetype) pair repeats.
