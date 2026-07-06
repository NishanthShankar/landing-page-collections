/*
MOTION PLAN (02-MOTION budget):
  entrance : T01 rise on hero copy (80ms steps) + plate assembly, print offsets settling 60ms late (CSS)
  scroll   : T10 role reveals (one IO); chapter bands wipe in (T03 chapter turn);
             SIGNATURE: chart draw (T11): donut sweeps, bars grow, on first visibility; T05 counters
  micro    : print-offset button hover (CSS), T22 underline links (CSS), cadence/preset states,
             echo line swaps with the selected amount (T25 flavor)
  signature: Chart draw + Edition stamp (RECEIVED mark on donate submit)
  reduced  : counters render final, charts render complete, bands render solid (CSS + guards here)
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* One observer for reveals, bands, and chart plates */
const observer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in-view');
      if (e.target.matches('.chart-plate')) drawCharts(e.target);
      e.target.querySelectorAll('.counter').forEach(runCounter);
      observer.unobserve(e.target);
    }
  },
  { threshold: 0.15 }
);
document.querySelectorAll('[data-reveal], [data-band]').forEach((el) => observer.observe(el));

/* T11 chart draw: donut segments sweep to their dasharray */
function drawCharts(plate) {
  plate.querySelectorAll('.donut-seg').forEach((seg) => {
    const dash = parseFloat(seg.dataset.dash);
    const total = 2 * Math.PI * 70;
    requestAnimationFrame(() => {
      seg.style.strokeDasharray = `${dash} ${total - dash}`;
    });
  });
}

/* T05 counters: annual-report figures, 900ms ease-out, tabular numerals */
function runCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  if (reduced || !Number.isFinite(target)) return;
  const format = (n) => n.toLocaleString('en-US');
  const t0 = performance.now();
  const dur = 900;
  const step = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = format(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Nav binding tape thins once scrolled */
const nav = document.querySelector('.nav');
window.addEventListener(
  'scroll',
  () => nav.classList.toggle('is-scrolled', window.scrollY > 8),
  { passive: true }
);

/* Donate box: echo line follows the selected amount; button label follows cadence */
const box = document.querySelector('.donate-box form');
if (box) {
  const echoMap = {
    10: 'keeps the moisture meter calibrated for a month',
    25: "bags and labels a whole mill day's flour",
    60: "grades and stores one grower's harvest for a season",
    150: 'funds a full public mill day, about 640 lb of flour',
  };
  const echo = box.querySelector('[data-echo]');
  const btn = box.querySelector('.btn-donate');
  const state = { amount: 60, cadence: 'once' };
  const render = () => {
    echo.textContent = echoMap[state.amount]
      ? `Your gift ${echoMap[state.amount]}.`
      : 'Your gift goes where the report says it goes.';
    btn.textContent = `Give $${state.amount} ${state.cadence === 'monthly' ? 'monthly' : 'once'}`;
  };
  box.addEventListener('change', (ev) => {
    if (ev.target.name === 'amount') {
      state.amount = parseInt(ev.target.value, 10);
      box.querySelector('input[name="custom"]').value = '';
    }
    if (ev.target.name === 'cadence') state.cadence = ev.target.value;
    render();
  });
  box.querySelector('input[name="custom"]').addEventListener('input', (ev) => {
    const v = parseInt(ev.target.value, 10);
    if (Number.isFinite(v) && v > 0) {
      state.amount = v;
      box.querySelectorAll('input[name="amount"]').forEach((r) => (r.checked = false));
      render();
    }
  });
  /* Edition stamp on submit */
  box.addEventListener('submit', (ev) => {
    ev.preventDefault();
    document.querySelector('.received-stamp').classList.add('is-stamped');
    btn.textContent = 'Received. Thank you.';
    btn.disabled = true;
  });
}
