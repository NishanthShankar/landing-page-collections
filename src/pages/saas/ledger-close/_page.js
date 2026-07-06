/*
MOTION PLAN (02-MOTION budget, 01-swiss-ledger)
entrance: T30 grid materialize (rules draw via .rules-drawn class) + T01 staggered rise on hero children (CSS, --i delays)
scroll:   T10 role reveals via one IntersectionObserver on [data-reveal] (headings line-mask, copy rises, rules draw)
          T12 pinned ledger-fill: walkthrough steps set data-stage on the sticky panel
          T11 flux bars scaleY on first view; T05 counters on stat values
micro:    CSS only: T21 fill sweep buttons, T22 underline links, cell index flips, T25 input rule (see _style.css)
signature: Red stamp: submitting the final CTA form stamps FILED over the form
reduced motion: entrance instant, reveals instant, bars full, counters final, stamp static, panel unpinned (CSS)
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* T30: draw the rules right after first paint */
requestAnimationFrame(() => document.documentElement.classList.add('rules-drawn'));

/* Nav: hairline hardens + CTA appears after the hero scrolls out */
const navEl = document.querySelector('[data-nav]');
const heroEl = document.querySelector('.hero');
if (navEl && heroEl && 'IntersectionObserver' in window) {
  new IntersectionObserver(
    ([entry]) => navEl.classList.toggle('is-scrolled', !entry.isIntersecting),
    { rootMargin: '-80px 0px 0px 0px' }
  ).observe(heroEl);
}

/* T05 counters */
function runCounter(el) {
  if (reduced) return;
  const raw = el.dataset.count || '';
  const target = parseFloat(raw.replace(/,/g, ''));
  if (Number.isNaN(target)) return;
  const decimals = raw.includes('.') ? raw.split('.')[1].length : 0;
  const useCommas = raw.includes(',');
  const start = performance.now();
  const dur = 1000;
  function frame(now) {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    let v = (target * eased).toFixed(decimals);
    if (useCommas) v = Number(v).toLocaleString('en-US', { minimumFractionDigits: decimals });
    el.textContent = v;
    if (t < 1) requestAnimationFrame(frame);
    else el.textContent = raw;
  }
  requestAnimationFrame(frame);
}

/* One observer for all reveals (T10), counters (T05), and bar draws (T11) */
const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      entry.target.querySelectorAll('[data-count]').forEach(runCounter);
      if (entry.target.hasAttribute('data-count')) runCounter(entry.target);
      io.unobserve(entry.target);
    }
  },
  { threshold: 0.15 }
);
document.querySelectorAll('[data-reveal], [data-bars]').forEach((el) => io.observe(el));

/* T12: the ledger panel fills as the walkthrough steps pass */
const panel = document.querySelector('[data-panel]');
const steps = document.querySelectorAll('.walk-step');
if (panel && steps.length) {
  if (reduced) {
    panel.dataset.stage = '3';
  } else {
    const stepIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          panel.dataset.stage = entry.target.dataset.step;
          steps.forEach((s) => s.classList.toggle('is-active', s === entry.target));
        }
      },
      { threshold: 0.5 }
    );
    steps.forEach((s) => stepIo.observe(s));
  }
}

/* Signature: red stamp on the final CTA */
const form = document.querySelector('.cta-form');
if (form) {
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (form.querySelector('.stamp')) return;
    const stamp = document.createElement('div');
    stamp.className = 'stamp';
    stamp.textContent = 'FILED';
    stamp.setAttribute('aria-hidden', 'true');
    const row = form.querySelector('.form-row');
    stamp.style.left = '50%';
    stamp.style.top = row ? row.offsetTop - 14 + 'px' : '0px';
    stamp.style.marginLeft = '-3.5em';
    form.appendChild(stamp);
    requestAnimationFrame(() => stamp.classList.add('is-stamped'));
    const label = form.querySelector('.form-label');
    if (label) label.textContent = 'RECEIVED. CHECK YOUR INBOX.';
  });
}
