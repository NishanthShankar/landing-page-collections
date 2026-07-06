# 00. The Manifesto: What Slop Is and How This Repo Kills It

Every page built from this repo must read as if a specific human designer with strong opinions made it. This document defines the non-negotiable rules. Every other doc in this repo assumes you have read this one. If any instruction elsewhere conflicts with this file, this file wins.

## 1. Definition of AI slop

Slop is design that pattern-matches to "modern website" without a single decision behind it. It is recognizable at a glance. The complete banned list:

### 1.1 Banned fonts

Never use these as display OR body faces:

- Inter, Roboto, Open Sans, Lato, Arial, Helvetica (bare), system-ui stacks as the visible brand face
- Space Grotesk, Sora, Outfit, Plus Jakarta Sans, Manrope, DM Sans (the "AI default" generation)
- Montserrat and Poppins (the "template default" generation)

System fonts are allowed only for form inputs and code samples where OS-native rendering is the point. Every design language in `docs/design-languages/` declares its own exact font pairing. Use those. Never substitute.

### 1.2 Banned colors and treatments

- Purple-to-blue or purple-to-pink gradients. Any gradient where both stops are in the 220-300 hue range.
- The `#6366F1` / `#8B5CF6` / `#A78BFA` indigo-violet family as a primary.
- Evenly-distributed pastel palettes with no dominant color.
- Glassmorphism cards (blurred translucent white cards with 1px white borders) unless a design language explicitly specs a glass treatment with exact values.
- Drop shadows of the form `0 4px 6px rgba(0,0,0,0.1)` on white cards on light grey backgrounds.
- Dark mode as "invert the palette". Dark themes are designed as dark from the start or not at all.

### 1.3 Banned layout patterns

- Centered hero: badge pill on top, gradient headline, grey subhead, two buttons (one filled one outlined), floating screenshot below. This exact stack is the single most recognizable slop signature. Never produce it.
- Three feature cards in a row, each with a small icon in a rounded square, bold title, two lines of grey text. Never three. Never icon-title-text stacked in identical cards.
- Logo cloud strip labeled "Trusted by teams at".
- Alternating image-left / image-right feature rows with identical spacing, repeated more than twice.
- Emoji as icons. Icon fonts. Generic Heroicons/Feather sets used at default weight with no customization.
- Rounded-corner radius 8px or 12px applied uniformly to every element on the page. Radius is a designed decision per element class.

### 1.4 Banned copy patterns

All demo copy in this repo is product-generic (see 01-ARCHITECTURE) but it must still be written like a human. Banned:

- "Supercharge", "Unleash", "Unlock", "Empower", "Seamless", "Effortless", "Blazingly fast", "10x your", "on steroids"
- Headline formula "The [noun] platform for [audience]" unless the page-type doc explicitly calls for it
- "Lorem ipsum" anywhere. Placeholder copy must be believable copy for the fictional product.
- Em dashes and en dashes in any copy. Use periods, commas, or restructure the sentence.
- Exclamation marks in more than one place per page.

### 1.5 Banned motion

- Fade-up-on-scroll applied identically to every section (the "AOS default").
- Bouncy spring on everything. Springs are for playful languages only, and they are specified there.
- Parallax on every image.
- Animations longer than 800ms blocking content visibility.
- Typewriter effect on hero headlines, unless the design language is terminal-themed where it is the signature.

## 2. What good looks like

Every page must have ALL of the following:

1. **One memorable thing.** Before building, write one sentence: "The thing someone remembers about this page is ___." If you cannot fill the blank, do not start. The memorable thing is usually spatial (a layout no template has), typographic (scale or composition), or kinetic (one signature motion).
2. **A committed aesthetic direction** taken verbatim from one design language doc. No mixing languages on one page. Precision within the language beats novelty outside it.
3. **Typographic scale contrast.** The largest text on the page is at least 4x the body size. Timid 2x headlines read as template output.
4. **A dominant color with sharp accents**, per the language's palette. Never an evenly weighted palette.
5. **Designed density.** Either generous negative space (luxury, editorial, airy languages) or controlled high density (industrial, collage, terminal languages). The language doc says which. The default middle is what templates do.
6. **At least one grid violation.** One element that overlaps a boundary, bleeds off-canvas, sits asymmetrically, or interrupts the column rhythm. Specified per language.
7. **Motion with a signature**, per 02-MOTION and the language's motion section. One orchestrated entrance, purposeful scroll behavior, and micro-interactions on every interactive element.
8. **Real structure for the page type**, per the relevant `docs/page-types/` doc. Beauty that ignores conversion anatomy is a poster, not a landing page.

## 3. The distinctiveness law

No two pages in this repo may share the same combination of (hero layout archetype, headline typeface, palette). Before building page N, read `catalogue/catalogue.json`, check every existing page's `distinctiveness` block, and pick a combination not yet used. Record yours when done. This is enforced at review (04-QA-CHECKLIST).

## 4. Craft floor

Non-negotiable technical quality on every page:

- Semantic HTML. Real `<header> <main> <section> <footer>`, one `<h1>`, ordered heading levels.
- WCAG AA contrast for body text (4.5:1) and large text (3:1). Decorative text may go lower only if the same content is accessible elsewhere.
- Keyboard: every interactive element focusable, visible focus styles designed to match the language (never the default blue ring, never `outline: none` without replacement).
- `prefers-reduced-motion: reduce` honored: entrances become instant, scroll effects become static, looping animation stops. This is implemented on every page, not optionally.
- Mobile-first, responsive from 360px to 1920px. Base styles target phones; wider viewports are the enhancement. The mobile layout is designed, not merely stacked: at least one deliberate mobile-specific decision per page, and zero body-level horizontal overflow at any width (04-QA has the exact test).
- Performance: no layout shift on font load (self-hosted fonts, `font-display: swap` plus metric fallbacks or `size-adjust`), animations on `transform` and `opacity` only, `will-change` used sparingly and removed after use.
- Astro static output. Pages ship as prerendered HTML with zero framework JS. Per-page vanilla scripts only, and dependencies only from the allowed list in 02-MOTION.

## 5. How to use this repo (for implementing models)

1. Read this file fully.
2. Read `docs/01-ARCHITECTURE.md` for file layout and the content/token swap system.
3. Read `docs/02-MOTION.md` for the motion system.
4. Read the ONE design language doc assigned to your page.
5. Read the ONE page-type doc for your page, and find your page's brief in its roster.
6. Read `docs/03-BUILD-GUIDE.md` and follow its build order.
7. Verify against `docs/04-QA-CHECKLIST.md` before marking done.
8. Update `catalogue/catalogue.json` and `PROGRESS.md`.

Do not skim. The specificity in these docs is the point: they contain the design decisions so you only have to execute them well.
