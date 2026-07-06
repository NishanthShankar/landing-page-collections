// MOTION PLAN (02-MOTION budget)
// entrance: T02 line-mask headline + glyph fade 96 to 100 (CSS), apparatus T01 70ms stagger
// scroll:   T11 glyph slow-rotate -4deg to 0 (view-timeline; static fallback),
//           waterfall stepped reveal largest-first (IO), styles table 40ms row stagger (IO)
// micro:    T21 button sweep (CSS), T22 underlines (CSS), T25 input underline draw (CSS),
//           footnote asterisk rotate (CSS)
// signature: T17 stepped weight play (pointer x sets static weight, keyboard steps it,
//           touch cycles once) + success state inks the giant W solid

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Glyph scroll binding ---------- */
const glyph = document.querySelector('[data-glyph]');
if (CSS.supports('animation-timeline: view()') && !reduced) {
  glyph.classList.add('is-scroll-bound');
}

/* ---------- Reveals: one observer, unobserve after fire ---------- */
const revealables = document.querySelectorAll('[data-reveal], [data-waterfall]');
const rows = document.querySelectorAll('tr[data-row]');
if (reduced) {
  revealables.forEach((el) => el.classList.add('in-view'));
  rows.forEach((el) => el.classList.add('in-view'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        if (e.target.tagName === 'TABLE') {
          e.target.querySelectorAll('tr[data-row]').forEach((row, i) => {
            setTimeout(() => row.classList.add('in-view'), i * 40);
          });
        } else {
          e.target.classList.add('in-view');
        }
        io.unobserve(e.target);
      }
    },
    { threshold: 0.15 }
  );
  revealables.forEach((el) => io.observe(el));
  const table = document.querySelector('.styles-table');
  if (table) io.observe(table);
}

/* ---------- T17 weight play (static proofs: stepped weights) ---------- */
const WEIGHTS = [400, 500, 600, 700];
const play = document.querySelector('[data-weight-play]');
const playLabel = document.querySelector('[data-weight-label]');
let resetTimer;

function setWeight(w) {
  play.dataset.activeWeight = String(w);
  playLabel.textContent = WEIGHTS.map((x) => (x === w ? `[${x}]` : x)).join(' / ');
}
setWeight(400);

if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  play.addEventListener('pointermove', (ev) => {
    clearTimeout(resetTimer);
    const r = play.getBoundingClientRect();
    const t = Math.min(Math.max((ev.clientX - r.left) / r.width, 0), 0.999);
    setWeight(WEIGHTS[Math.floor(t * WEIGHTS.length)]);
  });
  play.addEventListener('pointerleave', () => {
    resetTimer = setTimeout(() => setWeight(400), 300);
  });
} else if (!reduced) {
  // Touch: cycle the range once when the specimen control enters view, then rest.
  const cycleIo = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      cycleIo.disconnect();
      WEIGHTS.concat([400]).forEach((w, i) => setTimeout(() => setWeight(w), i * 350));
    },
    { threshold: 0.6 }
  );
  cycleIo.observe(play);
}
play.addEventListener('keydown', (ev) => {
  const i = WEIGHTS.indexOf(Number(play.dataset.activeWeight) || 400);
  if (ev.key === 'ArrowRight' && i < WEIGHTS.length - 1) setWeight(WEIGHTS[i + 1]);
  if (ev.key === 'ArrowLeft' && i > 0) setWeight(WEIGHTS[i - 1]);
});

/* ---------- Capture: designed success state (the signature lands here) ---------- */
const form = document.querySelector('[data-capture]');
const success = document.querySelector('[data-success]');
const error = document.querySelector('[data-error]');

form.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const email = form.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error.hidden = false;
    form.email.setAttribute('aria-invalid', 'true');
    return;
  }
  error.hidden = true;
  form.hidden = true;
  success.hidden = false;
  glyph.classList.add('is-inked'); // the W fills with ink: you are in the book
});
