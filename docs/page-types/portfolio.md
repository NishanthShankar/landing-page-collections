# Page Type: Portfolio (`portfolio`)

> The page of a maker selling their own hands: agencies, studios, freelancers, photographers, architects, consultancies. The visitor is a prospective client with a project and a shortlist, deciding in minutes whether this maker is worth an email. Unlike every other type in this repo, the product IS the vendor, so the page is judged twice: on what it says and on how well it is made. A conversion is a started project inquiry or a booked call.

## Conversion goal and CTA policy

- One primary goal: `start a project` or `book a call` (pick per brief; solo makers and small studios suit the call, larger studios suit the written inquiry).
- Allowed secondary: "see the work" as an anchor link in the hero. Nothing else. No newsletter capture on a portfolio page.
- Mandated positions: nav (persistent), after the selected work section, and the final contact section. The hero may carry the CTA or may deliberately withhold it and drive to work first; the brief decides.
- CTA copy is in the studio's voice and names the first step honestly: "Tell us what you are making", "Book a 20 minute fit call", "Send the brief, rough is fine".
- Risk reducer near the final CTA: response time ("Replies within two working days"), engagement snapshot ("Projects from $12k, 6 week minimum"), or current availability ("Taking two projects for October"). Availability and price honesty converts better than mystique for the client this page wants.

## Section anatomy

Required, in this order unless a brief says otherwise:

1. **Nav**: studio wordmark, at most 3 anchors (Work, Studio, Contact), primary CTA.
2. **Hero**: who the maker is and what they make, in one breath, in their own voice. The eyebrow states the discipline and base ("Naval architecture, Falmouth"). No hero carousel, no reel autoplaying with sound. If the language suits it, the hero may be the first project.
3. **Selected work** (the spine of the page): 3 to 6 projects, no more. Each project entry must carry: a name, the client type or client, the maker's role, and ONE outcome line with a real number or consequence ("Reopened three months early", "Sold out the first pressing"). Layout law: entries are composed individually and vary (one full-bleed, one split, one type-only entry is a healthy mix); a uniform grid of equal thumbnails is the banned pattern here, it is the portfolio equivalent of three feature cards. Rich scroll motion belongs to this section (T12 pinned case walkthrough or T13 horizontal rail, per brief).
4. **Capabilities**: what the studio actually does, as a designed list (ledger rows, marginalia index, stamped tags per the language), each capability with a clarifying clause, never a bare buzzword list. 4 to 8 items.
5. **Studio ethos**: the voice-heavy section. 2 to 4 short paragraphs or one manifesto composition where the personality lives. This section does the differentiation work that logos cannot. Write it with the design language's Voice rules at full strength.
6. **Clients / recognition** (optional): the banned logo-cloud does not appear in this repo. Client lists are typographic: an index in mono, ledger rows with year and scope, or a run-in paragraph of names with dividers. Awards only if specific ("D&AD Wood Pencil, 2025, for Patchbay").
7. **Process / engagement**: how working together goes: 3 to 5 steps with durations, the engagement models offered (project, retainer, day rate), and starting price honesty per the brief. Clients self-select and inquiry quality rises.
8. **Team / faces** (optional): no stock photography exists in this repo, so faces are illustrated portraits, typographic identities ("R.K., partner, ex Arup, 14 bridges"), or treated photography per the language's media rules if the brief allows local assets.
9. **Contact** (the climax): the CTA section IS the conversion and is designed as the page's strongest composition. Either a designed form (name, email, one honest textarea: "What are you making, when does it need to exist?") with T25 input life, or a bold mailto composition (the email address set at display scale as the section's centerpiece). Include the risk reducer here.
10. **Footer** per design language, with the colophon carrying the studio's real details fiction.

The self-referential trap, stated plainly: a portfolio page built in language X must follow language X exactly. "This studio is creative so I will mix terminal green into the editorial layout" is how portfolio pages die at review. The subject being a creative studio licenses NOTHING outside the assigned language doc. Express the studio's personality through copy voice, project choice, and the language's own signature moves.

## Content schema extensions

`sections[]` kinds used: `work` (projects: [{name, client, role, outcome, media, layout_note}]), `capabilities` (items: [{label, clause}]), `ethos` (paragraphs: []), `clients` (style: "index | ledger | run-in", names: [{name, year, scope}]), `process` (steps: [{title, duration, body}], models: [{kind, terms}], pricing_line), `team` (members: [{identity, line}]), `contact` ({kind: "form | mailto", fields, email_display, risk_reducer}).

## SEO notes

- JSON-LD: `ProfessionalService` (solo and studio) or `Organization` for larger shops, with `makesOffer` listing the capabilities, `areaServed`, and `founder` where the fiction names one.
- Title pattern: `<Studio>: <discipline> in <place>` or `<Studio> | <what they make>`. Description: one project outcome + the discipline, written like the studio talks.
- One `<h1>` = the hero statement. Project names are `<h3>` under a `<h2>` "Selected work".

## Roster: 25 pages

| id | slug | fictional maker | language | hero | mandate |
|---|---|---|---|---|---|
| portfolio-001 | atlas-survey-co | Drone surveying and mapping studio | 01-swiss-ledger | L | Survey plots annotated in ruled margins; T30 grid materialize |
| portfolio-002 | commonplace-press | Editorial design studio for magazines | 02-editorial-broadsheet | D | Masthead hero; reading progress rule (T15) |
| portfolio-003 | null-terminal | Creative coding studio for installations | 03-terminal-phosphor | C | Full-bleed phosphor canvas running work.log (T04) |
| portfolio-004 | hedgerow-landworks | Landscape architecture practice | 04-terra-workshop | A | 60/40 split; planting plan grows on scroll (T11) |
| portfolio-005 | maison-arpent | High-end residential architecture atelier | 05-noir-atelier | K | One-point corridor into the residence; slow line-mask entrance (T02) |
| portfolio-006 | wobble-club | Character animation duo | 06-toybox-pop | E | Character collage; physics drop entrance (T33) |
| portfolio-007 | forge-and-fixture | Industrial design shop for tooling and fixtures | 07-industrial-spec | G | Milled part on pedestal; exploded view pin (T32) |
| portfolio-008 | grand-foyer | Set and stage design atelier | 22-terminus-board | F | Backstage call-board console; split-flap scene changes (T36) |
| portfolio-009 | clean-room | UI engineering consultancy | 09-porcelain-air | A | Asymmetric split; weightless role-based reveals (T10) |
| portfolio-010 | paste-up | Street poster and mural crew | 10-riso-print | E | Pasted-layers hero; overprint shift hovers (T34) |
| portfolio-011 | meridian-audit | Data visualization freelancer | 16-bento-console | B | Chart tiles assemble around a figure monument; sparklines draw (T11) |
| portfolio-012 | folio-and-verse | Literary translation studio | 24-sketch-margin | D | Masthead with margin annotations; footnote doodle hover |
| portfolio-013 | packet-ghost | Security research consultancy | 20-acid-utility | I | Barcode findings ledger; glitch-step reveals (T39) |
| portfolio-014 | cedar-scale | Timber furniture maker | 15-archive-index | G | Piece index with cursor-follow previews (T19); pedestal hero |
| portfolio-015 | velvet-hour | Film wedding photographer | 12-depth-field | J | Depth dolly through veiled light planes (T35) |
| portfolio-016 | sugar-rocket | Kids brand and toy packaging studio | 21-soft-inflate | B | Inflated wordmark monument; puff press micro |
| portfolio-017 | ballast-marine | Naval architecture and refit yard | 13-brutalist-poster | A | Raw spec-sheet poster; sticky-stack refits (T18) |
| portfolio-018 | limelight-letters | Sign painting and gilding duo | 08-deco-marquee | B | Marquee type monument; bulb light-chase signature |
| portfolio-019 | white-glove-type | Type foundry of one | 18-type-specimen | L | Glyph marginalia specimen; waterfall text; axis scrub on hover (T17) |
| portfolio-020 | gum-wall | Skate video production crew | 25-pixel-arcade | C | Pixel-step reel frames (T40); glitch titles (T39) |
| portfolio-021 | true-north-books | Independent bookkeeping practice | 23-midcentury-annual | I | Annual report plates; ledger figures count (T05) |
| portfolio-022 | field-recordings | Radio documentary producer | 17-scrolly-atlas | L | Pinned waveform scrubs per chapter (T12); margin chapter index |
| portfolio-023 | mortar-and-pixel | Retail interior design studio | 14-chrome-liquid | K | Corridor of chrome storefront frames; sweep on hover (T37) |
| portfolio-024 | last-looks | Freelance film colorist | 19-grain-cinema | J | Letterbox reveal (T38); before/after grade split horizon |
| portfolio-025 | paper-crane-games | Indie tabletop game studio | 11-kinetic-editorial | H | Rulebook type stretches on the diagonal (T17); card-name marquee (T16) |

Language counts: each of 01-25 exactly once. No (language, archetype) pair repeats within this type.
