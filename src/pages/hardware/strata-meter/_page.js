/*
MOTION PLAN (02-MOTION budget, strata-meter / 04-terra-workshop)
entrance: T01 "settle" on hero orbits + plate (rise 12px, rotate 0.6deg to 0, 90ms stagger)
          + hero botanical plate stroke draw (1200ms, roots and rules delayed)
scroll:   T10 role reveals via one IntersectionObserver on [data-reveal];
          rich 1: T12+T32 pinned exploded probe driven by step sentinels;
          rich 2: T11 moisture curves (native view() timeline, IO fallback plays time-based)
micro:    squiggle link redraw, button stem nudge, card lift + tape tilt, table row hover (all CSS)
signature: Field sketch, the probe drawing itself apart with labels completing per step
reduced motion: CSS shows everything complete and static; JS bails out of observers below
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Entrance: arm the hero once fonts settle enough to avoid a flash
const hero = document.querySelector('.hero');
if (hero) {
  if (reduced) hero.classList.add('is-in');
  else requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-in')));
}

// Nav shadow after the hero scrolls out
const nav = document.querySelector('[data-nav]');
if (nav) {
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// One observer for all reveals (T10); stagger via --reveal-index within section groups
if (!reduced) {
  const revealed = document.querySelectorAll('[data-reveal]');
  const bySection = new Map();
  revealed.forEach((el) => {
    const key = el.closest('section') ?? document.body;
    const idx = bySection.get(key) ?? 0;
    el.style.setProperty('--reveal-index', String(idx));
    bySection.set(key, idx + 1);
  });
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.15 }
  );
  revealed.forEach((el) => io.observe(el));

  // T11 fallback trigger for the claim chart (native path uses animation-timeline)
  const chart = document.querySelector('.claim-chart');
  if (chart) {
    const cio = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          chart.classList.add('in-view');
          cio.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    cio.observe(chart);
  }
} else {
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('in-view'));
}

// T12+T32: exploded probe. Step sentinels set data-state on the section.
const exploded = document.querySelector('[data-exploded]');
if (exploded && !reduced) {
  exploded.setAttribute('data-state', '0');
  const sio = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) exploded.setAttribute('data-state', e.target.dataset.step);
      }
    },
    { rootMargin: '-45% 0px -45% 0px' }
  );
  exploded.querySelectorAll('.xstep').forEach((s) => sio.observe(s));
} else if (exploded) {
  exploded.setAttribute('data-state', '4');
}
