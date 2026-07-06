/*
MOTION PLAN: event-018 / intermission-ball / 08-deco-marquee
entrance: hero frame draws (border/outline fade-draw + medallions), sunburst
          rays fan open ray by ray (45ms stagger), headline T02 line-mask,
          deck/atom/countdown/CTA T01 rise (90ms cadence). Total ~1.2s.
scroll:   T10 deco flavor via one IntersectionObserver on [data-reveal]
          (eyebrows tracking-in, dividers grow from diamond, headings clip-mask,
          rows/cards staggered rise, framed sections draw borders).
micro:    stepped-plaque buttons (steps close on hover, CSS), center-out
          underlines (CSS), leader dots brighten (CSS), faq diamond rotate (CSS).
signature: fan open (mandate) + bulb chase loop on final CTA (CSS, pause on
          hover). Countdown numerals roll with steps(3) on change.
reduced-motion: all entrances instant (CSS overrides), countdown static
          (updated once, no roll), bulb chase off, rAF work skipped.
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Entrance */
const hero = document.querySelector('.ib-hero');
const frame = document.querySelector('.ib-hero-frame');
if (hero && frame) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      hero.classList.add('is-in');
      frame.classList.add('is-drawn');
    })
  );
}

/* Scroll reveals: one observer, unobserve after fire */
const revealed = document.querySelectorAll('[data-reveal]');
let groupIndex = new Map();
revealed.forEach((el) => {
  const parent = el.parentElement;
  const i = groupIndex.get(parent) ?? 0;
  el.style.setProperty('--reveal-index', i);
  groupIndex.set(parent, i + 1);
});
const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.15 }
);
revealed.forEach((el) => io.observe(el));

/* Nav condenses after the hero scrolls out */
const nav = document.querySelector('[data-nav]');
if (nav && hero) {
  const navIo = new IntersectionObserver(
    ([entry]) => nav.classList.toggle('is-scrolled', !entry.isIntersecting),
    { rootMargin: '-120px 0px 0px 0px' }
  );
  navIo.observe(hero);
}

/* Countdown: theatre board. Updates once per second; numerals roll with a
   steps(3) animation on change; static under reduced motion; hidden after
   the house opens. */
const board = document.querySelector('[data-countdown]');
if (board) {
  const target = new Date(board.dataset.countdown).getTime();
  const cells = {
    days: board.querySelector('[data-count-unit="days"]'),
    hours: board.querySelector('[data-count-unit="hours"]'),
    mins: board.querySelector('[data-count-unit="mins"]'),
    secs: board.querySelector('[data-count-unit="secs"]'),
  };
  const pad = (n) => String(n).padStart(2, '0');

  function render() {
    const diff = target - Date.now();
    if (diff <= 0) {
      board.classList.add('is-over');
      return false;
    }
    const next = {
      days: pad(Math.floor(diff / 86400000)),
      hours: pad(Math.floor(diff / 3600000) % 24),
      mins: pad(Math.floor(diff / 60000) % 60),
      secs: pad(Math.floor(diff / 1000) % 60),
    };
    for (const [key, el] of Object.entries(cells)) {
      if (!el || el.textContent === next[key]) continue;
      el.textContent = next[key];
      if (!reduced) {
        el.classList.remove('is-rolling');
        void el.offsetWidth; /* restart the roll */
        el.classList.add('is-rolling');
      }
    }
    return true;
  }

  if (render() && !reduced) {
    const tick = setInterval(() => {
      if (!render()) clearInterval(tick);
    }, 1000);
  }
}
