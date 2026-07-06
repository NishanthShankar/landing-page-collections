/*
MOTION PLAN (02-MOTION budget):
  entrance : press-pass plate layering (CSS, in _style.css): black plate 150ms, ink one steps(3), ink two last
  scroll   : T10 role reveals via one IntersectionObserver ([data-reveal], scraps settle INTO rotation);
             T16 marquee band at 3deg (CSS loop)
  micro    : T34 overprint hover on buttons (CSS steps), link ink flips (instant), stamp submit press,
             T26 ink-dot cursor (pointer devices only)
  signature: T34 structural: misregistration offsets breathe with scroll velocity (rAF, clamped 2..5px)
  reduced  : rAF work skipped, offsets fixed, marquee stopped, reveals instant (CSS)
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

/* Scroll reveals: one observer, unobserve after fire */
const observer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
        observer.unobserve(e.target);
      }
    }
  },
  { threshold: 0.15 }
);
document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

/* Countdown stamp: days only, honest, hidden after the event starts */
const stampEl = document.querySelector('[data-countdown]');
if (stampEl) {
  const start = new Date(stampEl.dataset.date + 'T10:00:00');
  const days = Math.ceil((start - Date.now()) / 86400000);
  const num = stampEl.querySelector('[data-countdown-num]');
  const label = stampEl.querySelector('[data-countdown-label]');
  if (days > 0 && days < 400) {
    num.textContent = String(days);
    label.textContent = days === 1 ? 'DAY TO GO' : 'DAYS TO GO';
  }
  /* during or after the fest the stamp keeps its FREE ENTRY fallback text */
}

/* SIGNATURE: T34 structural. The drum slips with scroll velocity. */
if (!reduced) {
  let lastY = window.scrollY;
  let velocity = 0;
  let raf = null;
  const tick = () => {
    const y = window.scrollY;
    velocity = velocity * 0.82 + Math.abs(y - lastY) * 0.18;
    lastY = y;
    const slip = Math.min(5, 2 + velocity * 0.06);
    root.style.setProperty('--mis-x', slip.toFixed(2) + 'px');
    root.style.setProperty('--mis-y', (slip * 0.66).toFixed(2) + 'px');
    if (velocity > 0.25) {
      raf = requestAnimationFrame(tick);
    } else {
      root.style.setProperty('--mis-x', '3px');
      root.style.setProperty('--mis-y', '2px');
      raf = null;
    }
  };
  window.addEventListener(
    'scroll',
    () => {
      if (raf === null) raf = requestAnimationFrame(tick);
    },
    { passive: true }
  );
}

/* T26: ink-dot cursor, pointer devices only */
if (!reduced && window.matchMedia('(pointer: fine)').matches) {
  root.classList.add('has-cursor');
  const dot = document.querySelector('.cursor-dot');
  let dx = -100;
  let dy = -100;
  let shown = false;
  window.addEventListener(
    'pointermove',
    (ev) => {
      dx = ev.clientX;
      dy = ev.clientY;
      if (!shown) {
        shown = true;
        requestAnimationFrame(function trail() {
          dot.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
          requestAnimationFrame(trail);
        });
      }
      const over = ev.target.closest('a, button, summary, input, label');
      dot.classList.toggle('is-over', Boolean(over));
    },
    { passive: true }
  );
}

/* Coupon: keep the demo form from navigating; stamp feedback on the button */
const coupon = document.querySelector('.coupon');
if (coupon) {
  coupon.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const btn = coupon.querySelector('.btn-stamp');
    btn.textContent = 'Registered. See you in October.';
    btn.disabled = true;
  });
}
