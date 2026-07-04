# Page Type: Education (`education`)

> Courses, cohort programs, bootcamps, workshops, and info products. The visitor arrives with a goal (a skill, a career move, a craft) and a fear (wasting money on another course they never finish). They are asking: who teaches this, what exactly will I be able to do afterward, how much of my life does it take, and what if it is not for me. A conversion is an enrollment, or an application for cohort-gated programs.

## Conversion goal and CTA policy

- One primary goal per page: `enroll now` (self-serve courses) OR `apply for the cohort` (application-gated programs). Application-gated pages must say what the application involves ("10 minutes, 4 questions, answer in 48 hours").
- Allowed secondary: "see the full syllabus" (anchor), or a free sample lesson link. One only, and never an email-capture popup.
- Mandated positions: hero, immediately after the curriculum section, after student proof, and the final section. Cohort pages repeat the date atom ("Cohort 7 starts Sep 14") beside every CTA.
- CTA copy names the commitment or the start: "Enroll for the Sep 14 cohort", "Start lesson one free", "Apply, 4 questions". Never "Join now", never "Transform your career".
- Risk reducers within 24px of every primary CTA: refund policy with its real terms ("Full refund through week 2, one email"), seat count if capped (specific: "24 seats, 9 left"), or the payment plan line. Never fake urgency; deadlines shown must be real cohort dates.

## Section anatomy

Required, in this order unless a brief says otherwise:

1. **Nav**: wordmark, anchors (Syllabus, Instructor, Pricing, FAQ), primary CTA.
2. **Hero**: eyebrow (audience + format: "A 6-week live cohort for senior ICs"), headline (the capability gained, stated concretely), subhead (the mechanism: how the program produces it), primary CTA + risk reducer, and the logistics atom: start date, duration, hours per week, live/async split. The logistics atom is non-negotiable hero content for cohort pages.
3. **Outcome framing**: what the student can DO afterward, expressed as artifacts and abilities ("You leave with a deployed model, a review checklist you wrote, and the ability to run a postmortem"). Rules: concrete artifacts and skills only; career impact allowed ("the work senior engineers are hired for"); income claims never ("make $150k") and job guarantees never unless the brief is explicitly a guarantee-backed program with terms.
4. **Curriculum / syllabus disclosure**: full module table with real lesson names, durations, and formats. Vague module names ("Module 3: Going deeper") are a QA failure; each lesson name should teach something by itself. This is the page's prime rich-motion candidate: T12 pinned syllabus walkthrough (weeks step through a sticky panel) or T13 horizontal week rail. Include the workload honestly ("Week 3 is the heavy one: 6 hours").
5. **Instructor credibility**: bio written as specific career facts (companies, shipped things, years, students taught), one candid paragraph in the instructor's voice about why this course exists, and what they are NOT going to teach. No "guru" energy: no follower counts, no lifestyle photos, no "featured in" logo rows.
6. **How it works / format**: the weekly rhythm (live calls, async work, feedback loops, community), tools used, what a Tuesday actually looks like.
7. **Student proof**: named students with specific before/after roles ("QA analyst at an insurer, now data engineer at a logistics firm, 7 months later") and one concrete thing they built. One long story beats six blurbs. Numbers non-round.
8. **Pricing**: the price plainly, payment plan option with real math ("3 x $420"), what is included (calls, feedback, community lifetime), team/employer invoice option. The refund policy restated with its exact terms.
9. **FAQ**: this type carries the most objections; 6-8 items. Must cover: time commitment, prerequisite level, recordings for missed sessions, refund mechanics, how it differs from free content, and cohort vs self-paced differences.
10. **Final CTA**: the capability restated fresh + date atom + CTA + risk reducer.
11. **Footer** per design language.

## Content schema extensions

`sections[]` kinds used: `outcomes` (artifacts[]), `curriculum` (modules: [{week, title, lessons: [{name, minutes, format}], workload_hours}]), `instructor` (facts[], candid, not_covered), `format` (rhythm[], tools[]), `proof` (stories: [{name, before, after, built, quote}]), `pricing` (price, plan {installments, amount}, included[], refund_terms), `faq`, `cta_final`. Cohort pages add `logistics` (start_date, duration_weeks, hours_per_week, live_async_split, seats {total, left}).

## SEO notes

- JSON-LD: `Course` with `provider`, `hasCourseInstance` (`CourseInstance` with `courseMode`, `startDate`, `courseSchedule`), `offers` (price, priceCurrency, category: "Paid"). `syllabusSections` where supported.
- Title pattern: `<Capability> in <duration> | <Program name>`. Description: audience + mechanism + start date.
- The syllabus table is real HTML table content: it is the page's best long-tail keyword surface. Never render it as images.

## Roster: 25 pages

| id | slug | fictional product | language | hero | mandate |
|---|---|---|---|---|---|
| education-001 | model-city | Financial modeling cohort for operators | 01-swiss-ledger | A | Syllabus table beside the pitch; T05 workload counters |
| education-002 | axis-and-ink | Data visualization course for analysts | 17-scrolly-atlas | B | Monument headline, then a pinned chart evolves through chapters (T12); progress rail (T15) |
| education-003 | measure-twice | Analytics engineering bootcamp, dbt-centered | 16-bento-console | F | DAG panels assemble; tests pass as amber sparklines (T05) |
| education-004 | table-talk | Food writing workshop, 4 weekends | 24-sketch-margin | J | Split horizon: table above, notes below; marker highlights on tasting notes |
| education-005 | the-long-lede | Long-form journalism fellowship, 12 weeks | 02-editorial-broadsheet | L | Marginalia hero: editor's notes in the margins |
| education-006 | red-pen-studio | Developmental editing masterclass | 18-type-specimen | I | Manuscript ledger with live strike-through edits; waterfall of revised lines |
| education-007 | ring-zero | Systems programming course in Rust and C | 03-terminal-phosphor | K | Corridor of nested stack frames; T04 typed compiler session; memory-map scrub (T11) |
| education-008 | unbox-the-binary | Reverse engineering academy with CTF ladder | 20-acid-utility | I | Acid hex ladder; T39 glitch on flag capture; barcode challenge tags |
| education-009 | packet-school | Network engineering fundamentals, homelab-first | 22-terminus-board | F | Routes flip on a departure board (T36); hop-count flaps; amber on black |
| education-010 | swale-and-berm | Permaculture design certificate, site-based | 04-terra-workshop | L | Field-notebook margins; site plan grows on scroll (T11) |
| education-011 | hedgerow-school | Seasonal foraging field course | 25-pixel-arcade | C | Full-bleed pixel hedgerow; species sprites collected in stepped hops (T40) |
| education-012 | decant | Sommelier certification prep, blind-tasting method | 15-archive-index | A | Vintage index beside the copy; T19 cursor-follow label previews |
| education-013 | escapement | Weekend watchmaking atelier, build your own caliber | 05-noir-atelier | G | Movement on a pedestal; T32 exploded caliber pinned |
| education-014 | loop-and-var | Coding camp for ages 8-12, game-first | 06-toybox-pop | B | Chunky type monument; T33 badge drop |
| education-015 | yes-and-work | Improv for product teams, 5 evening sessions | 11-kinetic-editorial | H | Headline axes riff on scroll (T17); dialogue marquee (T16) |
| education-016 | bead-and-torch | Welding fundamentals, 3-weekend certification | 07-industrial-spec | J | Horizon: bench/sparks; PPE checklist manifest |
| education-017 | chips-and-coolant | CNC machining bootcamp, job-shop ready | 14-chrome-liquid | I | Tolerance spec sheet; T37 sweep across a machined billet; readout micro |
| education-018 | limelight-lab | Stage lighting design course with venue practicum | 08-deco-marquee | K | Corridor of lit prosceniums; follow-spot hover micro |
| education-019 | bel-canto-week | Classical voice intensive, 6 days residential | 21-soft-inflate | C | Inflated stage-cloud hero; breath-paced squash reveals |
| education-020 | field-notes-ux | UX research certificate, evidence-first | 23-midcentury-annual | A | Evidence plates as geometric figures; print-trio charts |
| education-021 | eight-weeks-still | Mindfulness-based stress reduction, live cohort | 09-porcelain-air | J | Breath-line horizon divides hero; slow ease throughout |
| education-022 | plain-words | Technical writing course for engineers | 13-brutalist-poster | B | Bebas PLAIN WORDS monument; before/after sentences raw; sticky-stack rewrites (T18) |
| education-023 | grain-and-frame | Street photography workshop, city-walk format | 19-grain-cinema | C | Letterbox contact-sheet reveal (T38); timecode walk log |
| education-024 | pull-and-cure | Screen printing weekend, take home your edition | 10-riso-print | H | Diagonal squeegee axis; ink-layer buildup on scroll |
| education-025 | bedroom-to-master | Music production course, finish 3 tracks | 12-depth-field | K | Corridor dolly into the studio (T35); stem layers glow-draw |

Language counts: each of 01-25 exactly once. No (language, archetype) pair repeats within this type.
