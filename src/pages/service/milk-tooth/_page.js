/* milk-tooth / 06-toybox-pop
 * MOTION PLAN
 * entrance: T01 "toys dropped in" stagger on [data-drop] (CSS keyframes, .entered gate here)
 * scroll:   T10 role reveals on [data-reveal] via one IntersectionObserver;
 *           T33 physics drop on the credentials shelf (.dropped);
 *           T05 counter on the 11,438-visits pill
 * micro:    press squash (CSS :active), T25 form life with the tooth-check draw,
 *           wavy underline hovers, chevron overshoot on FAQ (all CSS)
 * signature: T33 physics drop; the pills rain in and settle at scattered angles
 * reduced-motion: CSS zeroes every animation; JS below skips counter tween
 */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Entrance: arm the drop animations on load
for (const el of document.querySelectorAll('[data-drop]')) el.classList.add('entered');

// One observer for reveals + the credentials drop zone + shelf compression
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      if (e.target.hasAttribute('data-dropzone')) {
        e.target.classList.add('dropped');
        startCounter(e.target);
      } else {
        e.target.classList.add('in-view');
      }
      io.unobserve(e.target);
    }
  },
  { threshold: 0.15 }
);
for (const el of document.querySelectorAll('[data-reveal], [data-dropzone]')) io.observe(el);

// T05: the visits counter, tabular and friendly
function startCounter(zone) {
  const el = zone.querySelector('[data-count]');
  if (!el) return;
  const target = parseInt(el.dataset.count, 10);
  if (reduced) {
    el.textContent = target.toLocaleString('en-US');
    return;
  }
  const t0 = performance.now();
  const dur = 1100;
  const from = Math.floor(target * 0.72);
  const tick = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(from + (target - from) * eased).toLocaleString('en-US');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Nav shelf compresses on scroll
const shelf = document.querySelector('[data-shelf]');
let ticking = false;
addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    shelf.classList.toggle('is-compact', scrollY > 40);
    ticking = false;
  });
}, { passive: true });

// T25: the booking form. Tooth-check per completed field, shake on empty-required submit.
const form = document.querySelector('[data-bookform]');
if (form) {
  const fields = form.querySelectorAll('[data-field]');
  const validate = (wrap, input) => {
    const filled = input.value.trim().length > (input.type === 'tel' ? 6 : 1);
    wrap.classList.toggle('is-valid', input.required ? filled : input.value.trim().length > 0);
    if (filled) wrap.classList.remove('is-error');
  };
  for (const wrap of fields) {
    const input = wrap.querySelector('input, textarea');
    input.addEventListener('blur', () => validate(wrap, input));
    input.addEventListener('input', () => {
      if (wrap.classList.contains('is-valid') || wrap.classList.contains('is-error')) validate(wrap, input);
    });
  }
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    let firstBad = null;
    for (const wrap of fields) {
      const input = wrap.querySelector('input, textarea');
      if (input.required && input.value.trim().length < 2) {
        wrap.classList.add('is-error');
        wrap.classList.remove('shake');
        void wrap.offsetWidth; /* restart the shake */
        wrap.classList.add('shake');
        firstBad = firstBad || input;
      }
    }
    if (firstBad) {
      firstBad.focus();
      return;
    }
    form.querySelector('[data-done]').hidden = false;
    form.querySelector('.form-submit').disabled = true;
  });
}
