# Page Type: Mobile App (`mobile-app`)

> A consumer or prosumer mobile app. The visitor arrives from social, a podcast, or an app store ad, on their phone, with seconds of patience. They are asking: what does this feel like to use, does it fit a moment in my actual day, and is it worth the download friction. A conversion is a tap on a store badge, or a waitlist/TestFlight signup for unreleased apps.

## Conversion goal and CTA policy

- One primary goal per page: `store download` (both badges) or `join waitlist` / `join the TestFlight` (unreleased). The brief says which.
- Allowed secondary: "watch it work" (anchor to the walkthrough rail), never an email capture competing with store badges.
- Mandated positions: hero, after the moments section, and the final CTA section. On mobile widths a compact badge pair may dock at the bottom after 50% scroll, designed in the page's language.
- Store badge treatment: official Apple/Google badge artwork is required by both platforms' brand rules, and it is visually loud. Tame it per register: light languages set badges on a `--color-surface` plinth with a hairline; dark languages use the white-outline badge variants; playful languages may frame badges inside a designed sticker shape but never redraw the badges themselves. Badges always come as a pair at equal size, monochrome variants preferred where the palette demands it.
- Unreleased apps state platform and timeline plainly: "iOS first, February 2027. Android follows in spring."
- Risk reducers near CTAs: price model stated flat ("Free. Pro is $4/month, no ads either way"), privacy one-liner ("No account needed. Your entries never leave the device"), and size/offline notes where relevant.

## Section anatomy

Required, in this order unless a brief says otherwise:

1. **Nav**: wordmark, 2-3 anchors, primary CTA (badge pair collapses to "Download" pill in nav).
2. **Hero**: eyebrow (platform + category), headline (the feeling or the moment, not the feature list), subhead (what the app replaces or unlocks), badge pair or waitlist form, price/privacy risk reducer, and the app shown inside a device frame. Device-frame rule: frames are hand-authored CSS or inline SVG (rounded rect, camera cutout as a simple pill, hairline bezel in `--color-line`, screen as a designed vignette). Stock device PNGs and 3D mockup renders are banned. The canonical recipe: an 9:19.5 rounded rect, `--radius-surface` x3 corner radius, 8-12px bezel, the screen content built as real HTML/SVG so it can animate.
3. **Screen truth**: the hero screen and every screen shown on the page must be the same fictional app: consistent app name, palette (the APP has its own micro-palette, distinct from but harmonized with the page), data, and user. Screens are designed vignettes, not blurry screenshots.
4. **Moments, not features**: 3-4 sections, each one moment in the user's day ("7:40am, platform 2: the commute session starts itself"). Each moment pairs a device vignette with copy about the situation. Layouts vary per section. This structure replaces the feature grid entirely.
5. **The walkthrough rail**: the type's rich-motion candidate. T13 horizontal rail of 4-6 screens advancing with vertical scroll, or T12 pinned single frame whose screen content steps through states. One of these, never both.
6. **Depth for prosumers** (optional per brief): one section of power detail (shortcuts, export, integrations, data model) proving substance under the charm.
7. **Proof**: 2-3 store-review styled quotes (plausible, specific, non-round: "4.7, 3,412 ratings"), press one-liners from fictional outlets. Ratings appear as designed typography, never fake star-widget screenshots.
8. **Privacy nutrition**: a designed summary of data practices (collected / not collected / on-device), styled per language (ledger table, spec panel, zine cutout). This is a differentiating trust section for consumer apps; keep it honest and specific.
9. **FAQ**: 3-5 items: offline behavior, sync, family/multiple devices, export, what happens if you stop paying.
10. **Final CTA**: the moment restated in one line, badge pair or waitlist form, risk reducer. May carry the signature move.
11. **Footer** per design language, with platform requirement line ("Requires iOS 17+").

## Content schema extensions

`sections[]` kinds used: `moment` (time_label, situation, body, screen: {title, elements}), `rail` (screens: [{caption, screen}]), `depth` (title, body, artifact), `proof` (reviews: [{stars, count_line, quote, handle}], press: [{quote, outlet}]), `privacy` (collected: [], not_collected: [], note), `faq`, `cta_final` (badges | waitlist_form). Hero gains `badges` {mode: "store" | "waitlist", platforms: []} and `frame_screen` (the hero vignette spec).

## SEO notes

- JSON-LD: `MobileApplication` with `operatingSystem` ("iOS", "Android"), `applicationCategory`, `offers` (price 0 with subscription noted in description, or the app price). Omit `aggregateRating` markup; keep ratings in body copy.
- Title pattern: `<App>: <the moment> for <platform>`. Description: what it replaces plus the privacy line.
- Store links are real anchor tags with descriptive text fallback; badges get `alt` naming the store.

## Roster: 25 pages

| id | slug | fictional app | language | hero | mandate |
|---|---|---|---|---|---|
| mobile-app-001 | hushling | White noise and sleep sounds for newborns | 09-porcelain-air | C | Full-bleed night gradient recipe; volume-wave scrub (T11) |
| mobile-app-002 | frond | Plant identification and care schedules | 04-terra-workshop | A | 60/40 split; leaf-vein SVG draws around the frame |
| mobile-app-003 | pennyjar | Shared budgeting for couples | 06-toybox-pop | G | Coin jar on a pedestal; coin stickers drop (T33); jar-fill signature |
| mobile-app-004 | twelve-rounds | Interval timer for boxing gyms | 07-industrial-spec | B | Type monument round numbers; bell-count entrance |
| mobile-app-005 | larksong | Birdsong recognition and walk log | 15-archive-index | L | Species index rows in the margins; T19 cursor-follow sonogram previews |
| mobile-app-006 | stanza | One poem every morning, read slowly | 02-editorial-broadsheet | A | Poem left, dateline right; line-mask verse entrance (T02) |
| mobile-app-007 | pocket-tty | SSH client with hardware key support | 03-terminal-phosphor | F | Frame IS the terminal; T04 typed session |
| mobile-app-008 | cellar-door | Wine cellar inventory with drink windows | 05-noir-atelier | G | Bottle pedestal; label-engraving reveal |
| mobile-app-009 | wheatpaste | Photo stickers and zine-style collage maker | 10-riso-print | E | Collage hero; T34 misregistration on every hover |
| mobile-app-010 | quiet-carriage | Meditation timed to your actual commute | 22-terminus-board | K | Departure board flips to BREATHE (T36); carriage-corridor calm |
| mobile-app-011 | evensplit | Trip expense splitting without accounts | 21-soft-inflate | H | Puffy receipt bubbles cascade on the diagonal; balance pill squashes on settle |
| mobile-app-012 | pixel-warren | Habit tracker where streaks feed pixel pets | 25-pixel-arcade | F | Cabinet frame; pet sprites hop in stepped frames (T40); streak counter ticks |
| mobile-app-013 | starwheel | Stargazing guide with light pollution maps | 12-depth-field | C | Layered star planes dolly on scroll (T35); constellations glow-draw (T11) |
| mobile-app-014 | slangcard | Language flashcards built from meme formats | 20-acid-utility | B | Acid type monument; T39 glitch card flips; barcode deck labels |
| mobile-app-015 | wanderlap | Random running routes at your exact distance | 17-scrolly-atlas | J | Pinned route map redraws per chapter (T12); km progress rail (T15) |
| mobile-app-016 | zinefold | Journaling app that prints a monthly zine | 24-sketch-margin | L | Margin doodles annotate the pages; marker-highlight reveals |
| mobile-app-017 | tideline | Tide, swell, and wind for sea swimmers | 11-kinetic-editorial | J | Headline width axis scrubs with the tide curve (T17) |
| mobile-app-018 | back-rank | One chess puzzle a day, no engine chat | 01-swiss-ledger | B | Notation type monument; piece-move micro on solve |
| mobile-app-019 | crumbscale | Recipe scaling and baker's percentages | 18-type-specimen | L | Recipe in the margin-noted column; numeral waterfall scales it; T17 weight scrub |
| mobile-app-020 | woodshed | Metronome and practice log for musicians | 23-midcentury-annual | H | Geometric plates rotate in on the beat; tempo pulse paces reveals |
| mobile-app-021 | tintype | Vintage film camera emulator | 14-chrome-liquid | E | Chrome camera amid film-frame collage; T37 sweep across the lens |
| mobile-app-022 | curtain-call | Focus timer that draws a theatre curtain over apps | 08-deco-marquee | C | Full-bleed curtain; T03 wipe as the signature |
| mobile-app-023 | earmark | Timestamped notes on podcast moments | 19-grain-cinema | J | Letterbox horizon opens (T38); notes appear as subtitles under running timecode |
| mobile-app-024 | gridsmith | Crossword construction and clue community | 13-brutalist-poster | I | Raw black grid hero; Bebas clue monument; sticky-stack clue cards (T18) |
| mobile-app-025 | night-bell | On-call alerts with sleep-safe escalation | 16-bento-console | A | Status panels assemble beside the copy; escalation sparkline; T05 counters |

Language counts: each of 01-25 exactly once. No (language, archetype) pair repeats within this type.
