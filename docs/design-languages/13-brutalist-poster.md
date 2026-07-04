# 13. Brutalist Poster

> The design language of a photocopied manifesto stapled to a telephone pole, rebuilt by someone who understands typesetting to the point of violence. White page, black ink, blue links, yellow highlighter: the whole palette of a 1994 browser plus a stationery drawer. Nothing is decorated, nothing is softened, and nothing tweens: elements are present or absent, black or blue, still or marching. The joke of this language is that its "unstyled" look is the most exactingly styled thing in the repo. It flatters subjects with conviction: portfolios with opinions, activist campaigns, events with manifestos, tools that pride themselves on bluntness.

**Register:** light. **Density:** dense (poster-dense: the page is a wall of committed statements, not a airy showcase). **Best for page types:** portfolio, event, education, nonprofit (activism), prelaunch.

## Tokens

```css
:root {
  --color-bg: #FFFFFF;         /* pure white. The one language allowed it. */
  --color-surface: #FFFFFF;    /* no cards exist; surface equals bg by decree */
  --color-ink: #000000;        /* pure black. Also allowed only here. */
  --color-ink-soft: #444444;
  --color-accent: #0000EE;     /* 1994 link blue. Every interactive element. */
  --color-accent-ink: #FFFFFF;
  --color-line: #000000;       /* rules are ink, 2px, always */

  --font-display: 'Bebas Neue', 'Arial Narrow', sans-serif;
  --font-body: 'Libre Franklin', 'Helvetica Neue', sans-serif;
  --font-mono: unset;
  --scale-hero: clamp(4.5rem, 16vw, 15rem);
  --scale-h2: clamp(2.4rem, 6vw, 5rem);
  --scale-h3: 1.5rem;
  --scale-body: 1.0625rem;
  --scale-small: 0.8125rem;

  --space-unit: 0.5rem;
  --radius-interactive: 0;
  --radius-surface: 0;
  --line-weight: 2px;

  --ease-signature: steps(1, end);  /* the language's easing is NO easing */
  --dur-fast: 0ms; --dur-base: 0ms; --dur-slow: 0ms;
}
```

Highlight: `#FFFF00`, applied only as `<mark>`-style background on inline text runs, exactly like a highlighter pen. Never a panel color, never a button.

Palette variants (swap the full color group):

- **Carbon:** bg `#EFEFEF` (photocopy grey), ink `#111111`, accent `#0000EE` unchanged, highlight `#FFF200`. For pages that want the xerox feel.
- **Red Notice:** accent `#EE0000` replaces link blue entirely (all interactive elements red), highlight unchanged. One page per type maximum; the red must be earned by the subject (protest, deadline, urgency with a real date).

## Typography rules

- `@fontsource/bebas-neue` (400, its only weight). `@fontsource/libre-franklin` (400, 600).
- Headlines: Bebas Neue, `line-height: 0.85`, `letter-spacing: 0.01em`, filling the viewport: the hero headline is sized to touch both margins (use `--scale-hero` and break lines manually). Bebas is condensed violence; never letterspace it wide, never set it small.
- Body: Libre Franklin 400, `line-height: 1.55`, measure 60ch, `--scale-body`. Emphasis is 600, never italic. These values are the "secretly styled" part: the page looks default but the measure, leading, and rhythm are exact.
- Lists and tables are first-class typography: dense `<ul>` walls and 2px-bordered `<table>` grids carry content other languages would put in cards.
- Text-as-texture: a repeated word or slogan filling a band (6 to 10 rows, Bebas, ink at 8% opacity), `aria-hidden`. Once per page.
- Eyebrows: Libre Franklin 600, uppercase, `letter-spacing: 0.1em`, preceded by a 2px rule.

## Layout system

- The grid is a poster grid: 6 columns, max-width 1280px, 16px gutters, everything flush-left except full-bleed headline blocks.
- Sections are separated by visible `<hr>` elements: 2px solid ink, full width. The hr is not shy here; it is a design element with 64px of air above and below.
- Characteristic moves: a hero that is one enormous Bebas statement plus one blue underlined link and nothing else; a "table of demands" (2px bordered table as the features section); dense list walls with highlighted key phrases; a poster-panel sticky stack where each panel is a single statement.
- Grid violation options (pick one per page): the hero headline overflowing the viewport right edge mid-word (clipped, deliberate); one section set in a single 60ch column hard against the LEFT margin while everything else spans; a 90deg-rotated Bebas label running up the margin.
- Density: 48 to 80px between blocks, 64px around hrs. The page should feel like it has more to say than space to say it, without ever colliding.

## Texture and background recipe

- None. White. The refusal is the recipe.
- Permitted marks: 2px ink rules, the repeated-word band (typography, not texture), and yellow highlighter runs on inline text (`background: #FFFF00; padding: 0 0.15em; box-decoration-break: clone;`).
- Images, when a brief demands them, are printed like a zine: grayscale, `filter: grayscale(1) contrast(1.15)`, 2px ink border, captioned in Libre Franklin 600 small caps. No color photography exists in this language.

## Component treatments

- **Nav:** a 2px-bordered strip: wordmark in Bebas left, links right as classic blue underlined text. No sticky behavior; the nav scrolls away like it would have in 1994 (a deliberate choice: the final CTA section repeats every nav action).
- **Buttons:** there are no styled buttons; there are LINKS and there are BLOCKS. Primary action: a full-column-width block, accent bg, white Bebas label at `--scale-h3`, 2px ink border. Hover: bg and ink swap instantly (white bg, blue text, blue border): no transition. Focus: 3px solid ink outline, no offset. Active: inverted again to black bg.
- **Links:** `#0000EE`, always underlined (`text-decoration-thickness: 2px`), visited MAY show `#551A8B`... no. Visited stays `#0000EE` (the one 1994 behavior refused; purple range is banned repo-wide). External links get " ->" appended as text.
- **Cards/surfaces:** banned. Content that would be a card is a table row, a list item, or a bordered block sharing the page's white.
- **Forms:** fields are 2px ink-bordered rectangles, white, Libre Franklin, generous 14px padding. Focus: border to accent, no glow, no transition. Labels above in 600. Errors: "ERROR:" prefix in Red Notice red, plain text. The submit block follows the primary-action treatment.
- **Tables:** 2px collapsed borders, header row ink-on-white 600 uppercase, cells padded 12px 16px. Row hover: instant yellow highlight on the row (steps, no fade).
- **Footer:** the colophon as a dense plain-text block: every link, the fictional org's address, and a final Bebas sign-off line at `--scale-h2`.

## Motion signature

- The easing is `steps(1, end)` and the durations are 0ms: state changes are INSTANT. This bluntness demands more precision, not less: because nothing eases, every layout distance, swap state, and reveal threshold is felt exactly as authored; a 4px misalignment that a tween would blur is fully visible here. Author states as carefully as a letterpress lockup.
- Entrance: none. The page is simply there, fully formed, first paint complete. (This is the entrance: the fastest one in the repo. The hero's only motion is the marquee, if present.)
- Scroll: T10 replaced by step-reveals: sections below the fold render hidden and appear with `steps(1)` when they cross 20% viewport (present or absent, no rise, no fade). T18 sticky stack of poster-panels allowed once per page: panels pin and the incoming panel simply covers the previous (no scale, no dim). Reduced motion: everything rendered visible, no step-reveals, stack becomes plain sections.
- **The one exception:** a single slow T16 marquee is permitted per page (a demand, a date, a slogan), `linear`, 30 to 45s, pause on hover. It is the only thing that moves continuously, which is why it works. Reduced motion: static centered text.
- Micro: hover swaps (link to yellow-highlighted, block inversions, table row highlights) all instant. Focus states instant. Nothing transitions, ever.
- Signature moves (pick one): **The march** (the single marquee, above); **Stamp counter**: numbers (attendees, signatures, days left) render as static text but increment in visible steps(1) ticks of the real value when first seen, 5 ticks maximum, then stop (reduced motion: final value only); **Ballot flip**: the final CTA block swaps between its two states (question / action) every 4 seconds, instantly, like a flipboard with two cards (reduced motion: action state only).

## Voice

- Manifesto register: short declaratives, second person, imperatives welcome. Numbered demands beat bulleted benefits.
- No softeners: "we believe", "we're passionate about", and "welcome to" are banned on top of MANIFESTO 1.4.
- The highlighter marks the phrase the reader must not miss: one or two runs per section, chosen like evidence.
- Generic: "Powerful analytics for modern teams." In this voice: "YOUR NUMBERS. IN PLAIN SIGHT. NO DASHBOARD THEATER."
- Generic: "Join our community newsletter!" In this voice: "READ IT OR MISS IT. FIRST OF THE MONTH."

## Hard don'ts

- Nearest slop neighbor one: the neobrutalism template (pastel cards, 4px black borders, hard offset shadows, rounded corners). This language has NO cards, NO shadows of any kind, NO radii, NO pastel. If a section starts growing a colored panel, it becomes a table or a list instead.
- Nearest slop neighbor two: lazily actual-unstyled HTML. Default-looking is a costume: measure 60ch, leading 1.55, spacing scale 8/16/48/64, manual headline breaks. If a default value is kept, it is kept on purpose and survives QA scrutiny.
- Never add a transition "just to soften" a swap. The instant is the aesthetic. One eased element destroys the system.
- Never more than one marquee, and never faster than 30s per loop.
- The highlight yellow never becomes a background block, button, or border. Highlighter is for lines of text.
- No icons, no emoji, no SVG decoration. Arrows are typed characters.
- Bebas Neue never appears below 1.5rem and never in body copy; Libre Franklin never appears above `--scale-h3`. The two faces do not blend jobs.
- No grayscale-photo hero. Images are evidence deep in the page, never atmosphere.
