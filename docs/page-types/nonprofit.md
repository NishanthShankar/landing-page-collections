# Page Type: Nonprofit (`nonprofit`)

> Charities, foundations, mutual aid networks, advocacy campaigns, community organizations. The visitor arrives with sympathy but also with well-earned suspicion about where money goes. The page must move them from "this matters" to "my money does something specific here" without manipulation. A conversion is a donation (primary) or a pledge/volunteer signup (secondary, only when the brief says so).

## Conversion goal and CTA policy

- Primary goal: donate. Secondary allowed per brief: pledge or volunteer signup, visually subordinate everywhere it appears.
- Mandated positions: nav (persistent "Donate"), the donate box as its own section placed after the theory of change, and the final section. The hero CTA scrolls to the donate box rather than duplicating the form.
- CTA copy states the action plainly and concretely: "Give monthly", "Fund a repair bench", "Put a kit in a classroom". Never "Support us" or "Make a difference".
- Risk reducer near every donate action: fund allocation line ("87p of every pound reaches programs"), tax status ("Registered charity no. 1194482, donations tax deductible"), or cancellation terms for recurring gifts ("Cancel any month, one click"). Specific and verifiable-sounding within the fiction.

## Section anatomy

Required, in this order unless a brief says otherwise:

1. **Nav**: organization wordmark, 2-4 anchors, Donate CTA.
2. **Hero**: the cause and the stakes in the organization's voice. Eyebrow carries the org type and place. The headline centers the community's agency, not their misery (see dignity rules below). One proof atom welcome (years operating, members, a concrete count).
3. **Problem stakes**: what is happening and why it matters, carried by 2-4 specific, real-feeling numbers ("Last winter 340 instruments sat broken in district storage while band programs waitlisted 1,100 students"). Numbers per 01-ARCHITECTURE content rules: plausible and non-round. This section names systems and circumstances as the problem, never the people.
4. **Theory of change** (the spine): how a donation becomes an outcome, step by step, 3-5 steps with concrete nouns at each step (money -> parts benches -> trained teen mechanics -> bikes back on the road). This is the page's rich-motion candidate: a T12 pinned sequence stepping through the chain, or a T11 scrubbed diagram assembling. If the visitor remembers one section, it is this one.
5. **Impact equivalences**: the "$40 = one school kit" pattern, 2-4 equivalences, each plausible, checkable-feeling, and non-manipulative: derived from real unit costs in the fiction, no starving-child arithmetic, no guilt framing ("skip a coffee"). These equivalences feed the donate box presets so the numbers agree across the page.
6. **Transparency**: where money goes. Fund allocation percentages as designed data visualization (per the language: ruled bars in 01, drawn arcs in 04, mono tables in 03), T05 counters on first visibility, plus artifact links styled as real (annual report PDF, board list, filings). This section converts skeptics; do not bury it.
7. **Donor proof and community voice**: one strong quote from a donor or partner AND one from the community served, named, specific, with dignity (the community member speaks as an agent: "I fixed forty bikes this summer", not as a rescued object). Never more than three quotes.
8. **The donate box** (a designed first-class object): 4 preset amounts plus custom, middle-anchored (the second-highest preset is the intended choice and is visually dominant; e.g. 10 / 25 / 60 / 150 with 60 emphasized). Monthly and one-time as an explicit toggle, monthly default ONLY when the brief says the org runs on recurring gifts; the toggle states the difference honestly ("Monthly gifts let us order parts in bulk"). Each preset echoes its impact equivalence inline as the amount is selected (T25 input life plus a designed swap). Risk reducer inside the box.
9. **Urgency** (optional, only when the brief provides a real deadline): matching campaigns and deadlines only with true dates in the fiction ("Every gift doubled until March 31, matched by the Harlow Trust up to $40,000"). Fake scarcity fails review. The countdown, if any, follows the prelaunch countdown rules.
10. **Final CTA**: restate the theory of change in one line + donate CTA + secondary (volunteer/pledge) if briefed.
11. **Footer**: registration numbers, contact, governance links, per design language.

Dignity rules (apply to every section):

- No poverty-porn framing. People are depicted mid-action, capable, specific: repairing, teaching, counting, playing. Suffering is described through circumstances and numbers, not through bodies.
- Since this repo uses no stock photography, nonprofit storytelling is illustrated, typographic, or data-driven by construction. Treat this as an advantage: an illustrated repair bench or a counted ledger of grain shares is more distinctive than any photo.
- Copy is agency-centered: the community acts, the donor joins. "Your gift stocks the bench they already run" not "give them hope".
- Never manufacture proximity ("children like Maria need YOU"). Composite characters must be presented as what they are ("a typical Tuesday at the mill").

## Content schema extensions

`sections[]` kinds used: `stakes` (numbers: [{value, label, source_line}]), `theory_of_change` (steps: [{title, body, artifact}]), `equivalences` (items: [{amount, outcome, basis}]), `transparency` (allocation: [{label, pct}], artifacts: [{label, href}]), `voices` (quotes: [{quote, name, role, kind: "donor | community | partner"}]), `donate_box` ({presets: [], anchor_index, custom: bool, cadence: {default, monthly_line}, risk_reducer}), `urgency` ({deadline, match: {source, cap}}), `cta_final`.

## SEO notes

- JSON-LD: `NGO` (or `Organization` with `nonprofitStatus`) plus `potentialAction`: `DonateAction` targeting the donate box anchor. Include `foundingDate`, `areaServed`, and the registration identifier in `identifier`.
- Title pattern: `<Org>: <the outcome they produce>`. Description: one stake number + the theory of change in a clause.
- One `<h1>` = hero headline. The donate box heading is an `<h2>` named for the action ("Fund the winter share"), not "Donate".

## Roster: 25 pages

| id | slug | fictional organization | language | hero | mandate |
|---|---|---|---|---|---|
| nonprofit-001 | open-ledger-aid | Relief fund publishing every transaction publicly | 01-swiss-ledger | I | Live transaction ledger hero; counters (T05) |
| nonprofit-002 | riverbank-trust | Urban river cleanup trust | 04-terra-workshop | J | Waterline horizon; river clears as scroll proceeds (T11) |
| nonprofit-003 | lantern-line | Overnight crisis text line for shift workers | 12-depth-field | B | Night planes dolly softly (T35); slow lantern pulse |
| nonprofit-004 | bright-crate | School supply kits for rural classrooms | 06-toybox-pop | E | Kit contents collage; supplies drop and settle (T33) |
| nonprofit-005 | verse-house | Poetry residency foundation | 11-kinetic-editorial | L | Verse stretches and settles on scroll (T17); margin dedications |
| nonprofit-006 | patchbay | Refurbished instruments for school bands | 10-riso-print | A | Donated horns left, thank-you notes right; overprint shift hovers (T34) |
| nonprofit-007 | deep-field | Dark-sky preservation society | 05-noir-atelier | J | Split horizon: town glow below, true night above; constellation lines draw (T11) |
| nonprofit-008 | safe-harbour-code | Open source maintenance fund | 03-terminal-phosphor | L | Donate prompt in the margin of a scrolling commit log; commit-stream marquee (T16) |
| nonprofit-009 | granary-commons | Community grain bank and mill | 23-midcentury-annual | G | Harvest report plates; grain-flow chart wipes (T03) |
| nonprofit-010 | stagehand | Fund for injured theatre technicians | 08-deco-marquee | G | Work light on a brass-framed pedestal; light-chase entrance |
| nonprofit-011 | census-of-birds | Volunteer bird count network | 24-sketch-margin | B | Hand-tallied monument; marker ticks count up (T05) |
| nonprofit-012 | long-table | Neighborhood meal program | 21-soft-inflate | C | Inflated plates fill the illustrated table as gifts land (T33) |
| nonprofit-013 | signal-boost | Community radio rescue campaign | 20-acid-utility | D | Acid schedule sheet; glitch dial steps (T39); frequency marquee (T16) |
| nonprofit-014 | mend-collective | Repair cafe network | 13-brutalist-poster | B | REPAIR DON'T REPLACE manifesto; sticky-stack fixes (T18) |
| nonprofit-015 | first-light-fund | Neonatal transport charity | 09-porcelain-air | K | Corridor of soft frames; steady heartbeat progress artifact (T15) |
| nonprofit-016 | folio-forward | Prison library book drives | 02-editorial-broadsheet | I | Donation ledger set like an estate inventory; edition counter |
| nonprofit-017 | high-water-watch | Flood early-warning volunteer network | 07-industrial-spec | F | River gauge console; level scrubs with scroll (T11) |
| nonprofit-018 | seed-library | Heirloom seed lending library | 15-archive-index | L | Seed envelope index; cursor-follow previews (T19) |
| nonprofit-019 | quiet-rooms | Sensory-friendly hours in public museums | 22-terminus-board | A | Gallery wayfinding board; split-flap quiet hours (T36) |
| nonprofit-020 | old-growth-legal | Legal defense fund for ancient forests | 19-grain-cinema | I | Letterbox case-file reveal (T38); timecode evidence ledger |
| nonprofit-021 | crank-and-chain | Bike repair training for teens | 14-chrome-liquid | E | Chrome drivetrain collage; sweep on hover (T37) |
| nonprofit-022 | letterpress-legacy | Campaign to save a historic print shop | 18-type-specimen | G | Wood-type press on a pedestal; glyph waterfall; sorts counter (T05) |
| nonprofit-023 | net-positive | Fishing net recycling cooperative | 17-scrolly-atlas | C | Pinned coastline chapters (T12); tonnage counters (T05) |
| nonprofit-024 | midnight-oil | Scholarships for night-school students | 16-bento-console | J | Evening course panels assemble; lamp-amber counters (T05) |
| nonprofit-025 | patch-notes | Video game preservation archive | 25-pixel-arcade | F | Cabinet-frame savefile browser; pixel-step reveals (T40) |

Language counts: each of 01-25 exactly once. No (language, archetype) pair repeats within this type.
