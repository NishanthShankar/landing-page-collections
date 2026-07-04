# Page Type: Service Business (`service`)

> A business selling human-delivered work: clinics, law firms, agencies, trades, consultancies, studios, local operators. The visitor arrives anxious or annoyed, often mid-problem, comparing two or three providers in other tabs. They are asking: can I trust these people, have they done exactly my situation before, what will it cost, and how fast can they start. A conversion is a booked consultation, a quote request, or a phone call.

## Conversion goal and CTA policy

- One primary goal per page: `book consultation`, `request quote`, or `call now` (the brief says which; trades and urgent services get call-first).
- Allowed secondary: "see our process" or "see recent work" (anchors), never a competing contact channel presented equally.
- Mandated positions: hero, after the proof/case section, and the final section which IS the booking form or quote form rendered in full. No "contact page" handoff; the form lives on the landing page.
- Phone number rule: for local and urgent services the number is visible in the nav at all sizes, as a real `tel:` link, styled as a designed element of the language. For consultative services (law, consulting) the number may live in the footer only.
- CTA copy names the first step and its cost in time: "Book a 20-minute intro call", "Get a fixed quote by tomorrow", "Call now, 24/7 dispatch". Never "Get in touch" or "Learn more".
- Risk reducers near every CTA: "free consult", "fixed quotes, no surprises", licensing/insurance line, or response-time promise. Numbers where possible ("we answer in under 2 hours").

## Section anatomy

Trust order is the anatomy. Required, in this order unless a brief says otherwise:

1. **Nav**: wordmark, 3-4 anchors, phone (per rule above), primary CTA.
2. **Hero**: eyebrow (locality + years: "Portland, licensed since 2011"), headline (the resolved situation, not the service name), subhead (who they are and the one credential that matters), CTA + risk reducer, and one trust atom (review score with count, association mark, or case metric). Hero media: people or place, honestly. Since the repo uses no stock photography, service pages use treated illustration portraits, duotone environmental scenes as SVG/graphic art, or typographic composition. Never fake smiling-team photos.
3. **Credentials strip**: licenses, certifications, insurance, association memberships, years operating, jobs completed. Specific and verifiable-sounding, mono or small-caps per language.
4. **Situations we handle**: 3-6 concrete situations in the visitor's words ("Water heater died on a Friday night", "Selling a house you inherited"). Each maps to a one-line "what we do about it". This section replaces the abstract services list.
5. **The process**: "what working with us looks like": 3-5 steps, each with a duration ("Day 1: site visit, 45 minutes"). This is the type's rich-motion candidate: T12 pinned step-through or T15 progress artifacts. Durations are mandatory; vagueness here is why visitors bounce to competitors.
6. **Faces**: the actual humans, 2-4, with names, roles, one human detail each. Illustrated portraits in the page's language. A service page without faces converts like a vending machine.
7. **Proof / outcomes**: case outcomes with numbers and timeframes ("Basement dried out and rebuilt in 11 days, $14,200 on a $14,200 quote"), before/after treatments where the trade allows (drawn as paired panels, T03 wipe between states), and 2-3 named reviews with locality ("Mira K., Sellwood"). Review counts non-round.
8. **Pricing**: transparent price list where the service allows (clinics, studios, trades with standard jobs) or an honest range with the factors that move it ("Kitchen rewires run $3,800 to $6,500; panel age is the biggest variable"). "It depends" without ranges fails review.
9. **Service area** (local briefs): named neighborhoods/suburbs as designed typography (not a Google Maps embed), drive-time or response-time notes.
10. **FAQ**: 4-6 real objections: emergencies, guarantees, cleanup, payment terms, what if the quote is wrong. Direct answers.
11. **Final CTA = the form**: the booking/quote form as a first-class designed object with T25 input life, 3-6 fields maximum (name, contact, the situation, preferred time), a promise line under the submit ("You hear from Dana, not a call center, within 2 hours"). Trades add the phone number beside the form at equal weight.
12. **Footer** per design language, with full NAP (name, address, phone) matching the JSON-LD.

## Content schema extensions

`sections[]` kinds used: `credentials` (items: [{k, v}]), `situations` (items: [{situation, response}]), `process` (steps: [{title, duration, body}]), `faces` (people: [{name, role, detail}]), `outcomes` (cases: [{summary, metric, timeframe}], reviews: [{quote, name, locality}]), `pricing_list` (rows: [{service, price}]) or `pricing_range` (ranges: [{service, low, high, factors}]), `service_area` (areas: [], note), `faq`, `form` (fields: [], promise).

## SEO notes

- JSON-LD: `LocalBusiness` (or the specific subtype: `Dentist`, `Attorney`, `HVACBusiness`, `Plumber`) with `address`, `geo`, `openingHoursSpecification`, `telephone`, `areaServed`, plus a `Service` node per named service with `provider` referencing the business. Fictional but internally consistent NAP.
- Title pattern: `<Service> in <City> | <Business>`. Description: the trust atom plus the response promise.
- The service-area section's place names are real SEO surface; render them as HTML text.

## Roster: 25 pages

| id | slug | fictional business | language | hero | mandate |
|---|---|---|---|---|---|
| service-001 | milk-tooth | Pediatric dental clinic | 06-toybox-pop | A | Booking form T25 with tooth-check micro; mascot restraint |
| service-002 | quill-and-probate | Estate and probate law firm | 02-editorial-broadsheet | I | Estate-inventory ledger hero; process as numbered column rules |
| service-003 | red-valve | 24/7 emergency HVAC repair | 07-industrial-spec | F | Dispatch-board console hero; response counter (T05) |
| service-004 | stillwater-frames | Documentary wedding photography duo | 15-archive-index | I | Shot-index hero; T19 cursor-follow frame previews |
| service-005 | stride-lab | Physiotherapy clinic for runners | 09-porcelain-air | K | Gait corridor hero; pinned assessment step-through (T12) |
| service-006 | hedgerow-design | Permaculture landscape design studio | 04-terra-workshop | J | Split horizon: plan above, roots below; seasonal scrub (T11) |
| service-007 | thornlock-security | Penetration testing consultancy | 03-terminal-phosphor | I | Findings ledger typed in (T04); redacted-report gallery |
| service-008 | half-canvas | Bespoke tailoring atelier | 05-noir-atelier | L | Chalk-mark marginalia on a suit pattern; measurement lines draw (T11) |
| service-009 | loud-noun | Brand naming studio | 10-riso-print | B | Type monument of rejected names; T34 overprint hovers |
| service-010 | soot-and-stone | Chimney sweep and masonry repair | 13-brutalist-poster | F | Raw inspection console; SOOT / STONE text-as-texture; highlighter CTA |
| service-011 | lantern-fertility | Fertility acupuncture clinic | 17-scrolly-atlas | A | Treatment journey in chapters; pinned cycle diagram (T12); breath-paced timing |
| service-012 | row-major | Data engineering consultancy | 01-swiss-ledger | B | Type monument audit claim; T30 entrance; red stamp on booking |
| service-013 | mainspring-bench | Vintage watch repair workshop | 14-chrome-liquid | L | Loupe marginalia; T37 chrome sweep across the movement |
| service-014 | confetti-cartel | Children's party entertainment company | 25-pixel-arcade | E | Sprite confetti in T40 steps; T39 glitch on RSVP press |
| service-015 | plain-language-bureau | Certified legal and medical translation | 18-type-specimen | L | Source/target glyph waterfalls; specimen-sheet margins |
| service-016 | ladder-and-loam | Orchard pruning and tree care crews | 24-sketch-margin | G | Orchard tree pedestal with wobbly margin notes; before/after wipes (T03) |
| service-017 | plumbline-partners | Structural engineering firm | 23-midcentury-annual | D | Annual-report masthead; load tables as geometric plates |
| service-018 | velvet-hour | Private events and supper club planning | 22-terminus-board | G | Evening board on a pedestal; T36 seating flips per course |
| service-019 | fadehouse | Barbershop with four city locations | 20-acid-utility | E | Flyer-wall collage; barcode price list; T39 glitch hovers |
| service-020 | far-post-tax | Tax preparation for expats | 16-bento-console | K | Corridor of filing panels; deadline countdown (T05, quiet) |
| service-021 | burrow-vet | Mobile veterinary service | 21-soft-inflate | A | 60/40 split; puffy visit-radius map; soft squash on booking CTA |
| service-022 | argon-letters | Neon sign fabrication studio | 08-deco-marquee | B | Type monument that ignites tube by tube as signature |
| service-023 | quench-house | Cold plunge and sauna studio | 11-kinetic-editorial | J | HOT / COLD axis stretch with scroll (T17); temperature horizon bands |
| service-024 | long-lens-collective | Documentary film production company | 19-grain-cinema | C | Full-bleed still; T38 letterbox reveal; reel rail (T13) |
| service-025 | kestrel-roofworks | Drone roof inspection service | 12-depth-field | H | Diagonal flight path through parallax roof planes (T35); telemetry marquee (T16) |

Language counts: each of 01-25 exactly once. No (language, archetype) pair repeats within this type.
