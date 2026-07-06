/* prelaunch-010 broadsheet-daily. Motion per 02-MOTION + 02-editorial-broadsheet.
   MOTION PLAN
   entrance: nameplate + headline line-mask (T02), rules draw (scaleX), dateline
             fades via reveal order, edition number ticks 001 -> 014 (T05)
   scroll:   T10 role reveals (rules scaleX, masks rise, copy fades 8px, chart
             draws T11), T15 reading-progress rule under the sticky strip
   micro:    T21 ink-soak buttons, T22 underline thicken, T25 slip focus (CSS)
   signature: T31 ink spread on slip submit, settling into the success state
   reduced motion: all transitions neutralized in CSS; counter renders final;
             progress rule still updates (position, not decoration) via transform
   no-JS:    everything visible; reveal styles are gated on html.js */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Entrance: masthead + hero orchestration */
const masthead = document.querySelector('.masthead');
const lead = document.querySelector('.lead');
requestAnimationFrame(() => {
  masthead?.classList.add('is-entered');
  lead?.classList.add('is-inview');
});
document.querySelectorAll('.headline .mask-inner').forEach((el, i) => {
  el.style.setProperty('--mi', String(i + 1));
});

/* T05: edition number ticks up, zero-padded, tabular */
const edition = document.getElementById('edition-no');
if (edition && !reduced) {
  const start = Number(edition.dataset.start || 1);
  const final = Number(edition.dataset.final || 14);
  const t0 = performance.now();
  const dur = 1100;
  const pad = (n) => String(n).padStart(3, '0');
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    edition.textContent = pad(Math.round(start + (final - start) * eased));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* One observer for scroll reveals (unobserve after fire) */
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-inview');
        io.unobserve(e.target);
      }
    }
  },
  { threshold: 0.15 }
);
document
  .querySelectorAll('.story [data-reveal], .proof [data-reveal], .story .double-rule, .colophon .double-rule, .sheet')
  .forEach((el) => io.observe(el));

/* Sticky strip appears once the masthead has scrolled away; T15 progress rule */
const strip = document.getElementById('strip');
const progress = document.getElementById('strip-progress');
if (masthead && strip) {
  new IntersectionObserver(
    ([e]) => strip.classList.toggle('is-shown', !e.isIntersecting),
    { rootMargin: '-1px 0px 0px 0px' }
  ).observe(masthead);
}
if (progress) {
  let raf = 0;
  const update = () => {
    raf = 0;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener('scroll', () => {
    if (!raf) raf = requestAnimationFrame(update);
  }, { passive: true });
  update();
}

/* Signature: T31 ink spread on submit, then the success state */
const slip = document.getElementById('slip');
if (slip) {
  slip.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const input = slip.querySelector('input[type="email"]');
    if (!input.value || !input.checkValidity()) {
      let err = slip.querySelector('.slip-error');
      if (!err) {
        err = document.createElement('p');
        err.className = 'slip-error';
        err.setAttribute('role', 'alert');
        input.closest('.slip-field').append(err);
      }
      err.textContent = 'Correction: that address will not reach the post room.';
      input.focus();
      return;
    }
    const success = slip.querySelector('.slip-success');
    success.hidden = false;
    slip.classList.add('is-sent');
    slip.querySelector('.slip-btn').disabled = true;
    if (reduced) success.style.opacity = '1';
  });
}
