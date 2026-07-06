// MOTION PLAN (02-MOTION budget)
// entrance: T01 assembly on hero children (CSS, .in-view on load), stamp arrives last (steps)
// scroll:   T10 role reveals via one IntersectionObserver; T11 dimension-line draws;
//           T05 counters on spec cells and dimension labels; T15 rail ticker; T16 marquee (CSS)
// micro:    T21 fill-sweep buttons, stepped tag/press states, instant underline swaps (CSS)
// signature: Line check - dimension labels count 0 -> true measurement after their line draws;
//            plus the LOGGED stamp on the order CTA
// reduced motion: all draws/counters render final instantly (CSS + guards below)

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- reveal observer (one per page) ----
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in-view');
      io.unobserve(e.target);
    }
  },
  { threshold: 0.15 }
);

// observe section-level containers so children stagger via --ri
document.querySelectorAll('.sec, .hero-sheet, .footer').forEach((el) => io.observe(el));

// ---- T05 counters ----
function runCounter(el, target, unit, duration = 1000) {
  if (reduced) {
    el.textContent = format(target) + (unit ? ` ${unit}` : '');
    return;
  }
  const t0 = performance.now();
  const tick = (t) => {
    const p = Math.min((t - t0) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = format(target * eased) + (unit ? ` ${unit}` : '');
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
function format(n) {
  const isFloat = String(n).includes('.') || (n < 100 && !Number.isInteger(n));
  return isFloat && n < 100 ? n.toFixed(1) : Math.round(n).toLocaleString('en-US');
}

const counterIo = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      counterIo.unobserve(e.target);
      const target = parseFloat(e.target.dataset.count);
      runCounter(e.target, target, '');
    }
  },
  { threshold: 0.4 }
);
document.querySelectorAll('[data-count]').forEach((el) => counterIo.observe(el));

// ---- signature: Line check (dimension labels count up after the line draws) ----
const dimIo = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      dimIo.unobserve(e.target);
      e.target.classList.add('in-view');
      const label = e.target.querySelector('.dim-label');
      const value = parseFloat(e.target.dataset.dim);
      const unit = e.target.dataset.unit || '';
      setTimeout(() => runCounter(label, value, unit, 800), reduced ? 0 : 550);
    }
  },
  { threshold: 0.5 }
);
document.querySelectorAll('.dim').forEach((el) => dimIo.observe(el));

// ---- T15 rail ticker ----
const ticker = document.getElementById('rail-ticker');
if (ticker) {
  const secIo = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) ticker.textContent = e.target.dataset.section;
      }
    },
    { threshold: 0.35 }
  );
  document.querySelectorAll('[data-section]').forEach((el) => secIo.observe(el));
}

// ---- sticky nav + buy bar ----
const nav = document.querySelector('.nav');
const buybar = document.getElementById('buybar');
const hero = document.querySelector('.hero');
if (buybar) buybar.hidden = false;
let ticking = false;
window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      nav.classList.toggle('is-stuck', y > 40);
      const past = hero ? y > hero.offsetTop + hero.offsetHeight : false;
      const nearOrder = document.getElementById('order').getBoundingClientRect().top < window.innerHeight;
      buybar.classList.toggle('is-on', past && !nearOrder);
      ticking = false;
    });
  },
  { passive: true }
);

// ---- LOGGED stamp on order CTA ----
const orderBtn = document.getElementById('order-btn');
const logged = document.getElementById('logged-stamp');
if (orderBtn && logged) {
  orderBtn.addEventListener('click', () => {
    logged.classList.remove('is-on');
    void logged.offsetWidth; // restart the stepped animation
    logged.classList.add('is-on');
  });
}
