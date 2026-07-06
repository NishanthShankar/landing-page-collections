/*
 * MOTION PLAN / portfolio-013 packet-ghost / 20-acid-utility
 * entrance: 3-step slam drops on hero apparatus (CSS, steps(3)) then the tape
 *           banner wipes across once (T03, 300ms linear, class-triggered)
 * scroll:   T18 flyer wall (work panels land with 1-frame rotation snap and
 *           dim when covered), T05 counter charge with stepped digits and a
 *           single acid flash on the final frame, T16 double marquees (CSS)
 * micro:    T39 glitch step on buttons and nav CTA (CSS), one-step link swaps,
 *           care-label border flips, ledger row ref flips (CSS)
 * signature: flyer wall
 * reduced:  slams and reveals render final, flyers unstick and stack plain,
 *           marquees freeze, counters print final values, glitch becomes a
 *           plain inversion. All handled in CSS; JS respects the same query.
 */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Tape wipe after the hero slams land ---------- */
const tape = document.querySelector('[data-tape]');
if (tape) {
  const arm = () => tape.classList.add('is-wiped');
  if (reduced) arm();
  else setTimeout(arm, 720); // after the last slam delay (5 * 80ms) + base
}

/* ---------- Nav gains its barcode strip past the hero ---------- */
const nav = document.querySelector('[data-nav]');
const hero = document.querySelector('.hero');
if (nav && hero) {
  new IntersectionObserver(
    ([e]) => nav.classList.toggle('is-scrolled', !e.isIntersecting),
    { rootMargin: '-60px 0px 0px 0px' }
  ).observe(hero);
}

/* ---------- Reveals: one observer, stepped by CSS ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in-view');
      const num = e.target.querySelector('[data-count]');
      if (num) charge(num);
      revealObserver.unobserve(e.target);
    }
  },
  { threshold: 0.15 }
);
document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

/* ---------- T05 counter charge: digits flip in steps, final frame flashes ---------- */
function charge(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const to = parseInt(el.dataset.to, 10);
  if (reduced) {
    el.textContent = String(to);
    return;
  }
  const frames = 12;
  let i = 0;
  const tick = () => {
    i++;
    el.textContent = String(Math.round((to * i) / frames));
    if (i < frames) {
      setTimeout(tick, 70); // stepped, not tweened: digits flip frame by frame
    } else {
      el.classList.add('is-charged'); // single flash to acid...
      setTimeout(() => el.classList.remove('is-charged'), 260); // ...then back to ink
    }
  };
  tick();
}

/* ---------- T18 flyer wall: land with a snap, dim when covered ---------- */
const flyers = [...document.querySelectorAll('[data-flyer]')];
if (flyers.length && !reduced) {
  const landObserver = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const idx = flyers.indexOf(e.target);
        e.target.classList.add('is-landed');
        e.target.classList.remove('is-covered');
        flyers.slice(0, idx).forEach((f) => f.classList.add('is-covered'));
        flyers.slice(idx + 1).forEach((f) => f.classList.remove('is-covered'));
      }
    },
    { rootMargin: '-20% 0px -55% 0px' }
  );
  flyers.forEach((f) => landObserver.observe(f));
} else {
  flyers.forEach((f) => f.classList.add('is-landed'));
}
