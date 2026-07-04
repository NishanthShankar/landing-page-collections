# Page Type: Event (`event`)

> Conferences, festivals, summits, hackathons, galas, and community gatherings. The visitor arrives from a shared link or a speaker's post, deciding whether the event is worth money AND a date on their calendar. They are asking, in order: when and where is it, who will be there, what does it cost, and can I still get in. A conversion is a registration or ticket purchase.

## Conversion goal and CTA policy

- One primary goal: `register` / `buy tickets`. Sold-out or post-deadline states are designed states, not dead ends (see anatomy 10).
- Allowed secondary: "see the full agenda" (anchor). Sponsor prospectus links live in the footer only.
- The **when/where atom** is law: date(s), city + venue, and price-from must appear in the hero above the CTA, and the atom (condensed: "Oct 8-9, Rotterdam, from EUR 240") repeats within 24px of EVERY registration CTA on the page. A visitor should never scroll to answer "when is it".
- Mandated CTA positions: hero, after the lineup section, after the agenda, final section. Sticky nav carries the CTA + date once the hero scrolls out.
- CTA copy is transactional and tier-aware: "Get the early ticket, EUR 240 until Aug 1", "Register free, 400 seats". Real deadlines only: early-bird pricing shows its actual end date, never a synthetic timer.
- Risk reducers: refundable-until date, ticket transfer policy, or "talks recorded, ticket includes replays" beside CTAs.

## Section anatomy

Required, in this order unless a brief says otherwise:

1. **Nav**: wordmark/event mark, anchors (Lineup, Agenda, Venue, Tickets), CTA.
2. **Hero**: event name as the typographic star, the one-line premise (who gathers and why this year matters), the when/where atom, primary CTA + risk reducer. A **countdown is permitted** on this type because the date is real: spec it as tabular-numeral text ("41 days : 06 hrs"), designed into the language, updating once per second maximum, static under reduced motion, and hidden after the event starts. No flip-clock cliche unless the design language earns it (08-deco-marquee may use a theatre-board flip).
3. **The premise**: 2-4 sentences on what this edition is about, who it is for, and what a good outcome looks like ("leave with your next collaborator").
4. **Lineup / speakers**: the identical-cards ban applies with force here. Spec varied treatments: a headliner block at editorial scale, second-tier speakers in a ruled index or ticker, full roster as a typographic list with hover reveals (T22, T34 per language). Every speaker entry: name, one concrete credential ("wrote the Postgres planner docs"), session title. Never a grid of 24 identical circular headshots.
5. **Agenda / schedule**: per-day structure; tabbed days or a T13 horizontal rail, or a T12 pinned day-scrubber. Sessions carry real titles, times, rooms, and formats (talk/workshop/panel). Mark the moments that sell tickets (the debate, the live build, the tasting).
6. **Venue and travel**: venue name and character in one sentence, address, transit and parking notes, hotel note, accessibility note (step-free access, live captions). A map is optional; if used, style it to the language (never a default embed).
7. **Tickets**: tiers as a designed comparison (2-4 tiers max), each with real inclusions and real deadlines. Honest availability: "Early: sold out. Regular: 61 left." Group/student pricing stated. This section restates the when/where atom.
8. **Sponsors** (if the brief has them): the banned logo-cloud is replaced by a **sponsor ledger** (ruled table rows: name set in the language's type, tier, one line of what they do) or a T16 marquee of sponsor names as typography. Sponsors get design dignity, not a grey strip.
9. **FAQ**: refunds/transfers, recordings, dietary/accessibility, dress code if gala, visa letters if international. 4-6 items.
10. **Final CTA + states**: the closing argument in one line, atom, CTA. Spec the two alternate states in `_content.json`: `deadline_passed` (early tier struck through, regular tier active) and `sold_out` (CTA becomes waitlist signup with honest wording: "Join the waitlist. Released tickets go out in order, usually 5-15 per week").
11. **Footer**: organizer identity, past editions, code of conduct link, prospectus link.

## Content schema extensions

`sections[]` kinds used: `premise`, `lineup` (headliners: [{name, credential, session}], roster: [{name, credential}]), `agenda` (days: [{date, sessions: [{time, title, room, format, highlight}]}]), `venue` (name, character, address, transit, hotels, accessibility), `tickets` (tiers: [{name, price, currency, deadline, includes[], availability}], atom), `sponsors` (rows: [{name, tier, line}]), `faq`, `cta_final` (states: {open, deadline_passed, sold_out}). Top-level `event` block: name, start_date, end_date, city, venue, price_from.

## SEO notes

- JSON-LD: `Event` with `startDate`, `endDate`, `eventAttendanceMode`, `location` (`Place` with `address`), `offers` (per tier: price, `validThrough`, availability), `performer` (headliners), `organizer`. Correct `eventStatus`.
- Title pattern: `<Event name> <year>: <premise fragment> | <city, dates>`. Description: premise + atom.
- The agenda in real HTML is the long-tail surface (session titles get searched). Dates in ISO format inside `<time datetime>`.

## Roster: 25 pages

| id | slug | fictional product | language | hero | mandate |
|---|---|---|---|---|---|
| event-001 | close-loop-summit | Fintech operations summit, 2 days, Amsterdam | 01-swiss-ledger | I | Agenda-as-ledger hero; T30 grid entrance |
| event-002 | tokens-conf | Design systems conference, 1 day, Berlin | 01-swiss-ledger | B | Monument "SYSTEMS."; red stamp on register |
| event-003 | folio-festival | Independent literary festival, 3 days, Bath | 02-editorial-broadsheet | D | Festival front page masthead; T15 programme rule |
| event-004 | flicker-season | Essay film screening series, monthly | 02-editorial-broadsheet | L | Marginalia hero: programme notes in margins |
| event-005 | set-in-metal | Letterpress and type fair, weekend, Leipzig | 02-editorial-broadsheet | B | Specimen-sheet monument; ornament dividers draw |
| event-006 | shellcode-city | Security CTF conference with live finals | 03-terminal-phosphor | F | Console hero streams the scoreboard (T04); countdown in prompt |
| event-007 | upstream-summit | Open source maintainers summit, invite + apply | 03-terminal-phosphor | I | Speaker roster as a commit log ledger |
| event-008 | seed-swap-day | Community seed swap and garden fair, free | 04-terra-workshop | J | Horizon: field/table; hand-drawn wayfinding |
| event-009 | ridgeline-fest | Trail running festival, 3 distances, Snowdonia | 04-terra-workshop | A | Elevation profile scrub (T11) beside the atom |
| event-010 | the-glasshouse-gala | Charity gala dinner, botanical conservatory | 05-noir-atelier | C | Full-bleed conservatory dusk; T02 entrance; menu reveal |
| event-011 | blue-hour-sessions | Jazz supper club residency, 8 nights | 05-noir-atelier | K | Corridor of stage light pools; set-list rail (T13) |
| event-012 | the-winding-room | Vintage watch auction weekend, viewing + sale | 05-noir-atelier | G | Lot 1 on a pedestal; lot numbers tick (T05) |
| event-013 | tinker-town | Family science festival, 40 hands-on stations | 06-toybox-pop | E | Station-map collage; T33 badge drops per section |
| event-014 | jam-48 | Community game jam, 48 hours, theme sealed | 06-toybox-pop | H | Diagonal timer axis; springy team counter |
| event-015 | porchlight-social | Neighborhood summer block party and makers market | 06-toybox-pop | J | Street horizon; bunting draws in (scaleX) |
| event-016 | sparks-and-steel | Robot combat league open, qualifiers + finals | 07-industrial-spec | F | Arena status board hero; hazard-stripe countdown |
| event-017 | rust-and-throttle | Vintage motorcycle rally and swap meet | 07-industrial-spec | C | Full-bleed workshop atmosphere; spec-plate tickets |
| event-018 | intermission-ball | New year masquerade at a restored picture palace | 08-deco-marquee | C | Deco fan fans open (T03 wipe); theatre-board flip countdown |
| event-019 | noir-november | Film noir festival, 20 restorations, 10 nights | 08-deco-marquee | K | One-point corridor of marquee frames; title cards rail |
| event-020 | curtain-up-centenary | Historic theatre reopening gala season launch | 08-deco-marquee | G | The building as the object on a pedestal; brass line draw |
| event-021 | signal-and-noise | Healthcare AI symposium, clinical audience | 09-porcelain-air | A | Weightless reveals; evidence-first premise block |
| event-022 | still-point-retreat | Silent wellness retreat, 4 days, coastal | 09-porcelain-air | J | Sea-line horizon; the only loop is a slow tide |
| event-023 | staple-city | Zine fest and small press expo, free entry | 10-riso-print | E | Table-map collage; T34 misregistration on exhibitor names |
| event-024 | loud-out-loud | Battle of the bands, all-ages, 3 stages | 10-riso-print | H | Gig-poster diagonal; lineup as torn-flyer marquee (T16) |
| event-025 | kickflip-classic | Street skate competition and video premiere | 10-riso-print | D | Deck-graphic masthead; results ticker |

Language counts: 01 x2, 02 x3, 03 x2, 04 x2, 05 x3, 06 x3, 07 x2, 08 x3, 09 x2, 10 x3. No (language, archetype) pair repeats.
