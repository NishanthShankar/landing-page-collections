/*
MOTION PLAN: service-005 / stride-lab / 09-porcelain-air
entrance: hero children blur-in (12px to 0, 8px rise) staggered 90ms; the
          corridor settles; the gait line draws via stroke-dashoffset; the
          contact shadow breathes (the page's ONE ambient loop).
scroll:   T10 porcelain flavor via one IntersectionObserver (headings blur-in,
          body/rows rise 6px, hairlines scaleX, cards settle) + the ONE rich
          section: T12 pinned assessment step-through (phase panel swaps as
          steps pass) + T05 metric count-ups.
micro:    full T25 form life (float labels, ring fade, drawn valid check,
          error slide), button lift/press, row hovers (CSS).
signature: meniscus fill on CTA/submit click (accent circle from click point).
reduced-motion: entrances instant, gait line pre-drawn, breathing off,
          pinned visual hidden (steps carry the content), counters render
          final values, meniscus disabled.
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Entrance */
const heroEl = document.querySelector('.sl-hero');
if (heroEl) requestAnimationFrame(() => requestAnimationFrame(() => heroEl.classList.add('is-in')));

/* Scroll reveals: one observer, stagger within parent, unobserve after fire */
const revealed = document.querySelectorAll('[data-reveal]');
const groupIndex = new Map();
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

/* Nav floats after the hero scrolls out */
const nav = document.querySelector('[data-nav]');
if (nav && heroEl) {
  new IntersectionObserver(([e]) => nav.classList.toggle('is-floating', !e.isIntersecting), {
    rootMargin: '-80px 0px 0px 0px',
  }).observe(heroEl);
}

/* T12 pinned process: phase panel follows the step in view */
const phases = document.querySelectorAll('[data-phase]');
const steps = document.querySelectorAll('[data-step]');
const progress = document.querySelector('[data-phase-progress]');
if (phases.length && steps.length) {
  const stepIo = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const idx = Number(entry.target.dataset.step);
        phases.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.phase) === idx));
        if (progress) progress.style.transform = `scaleX(${(idx + 1) / steps.length})`;
      }
    },
    { rootMargin: '-40% 0px -40% 0px' }
  );
  steps.forEach((s) => stepIo.observe(s));
}

/* T05 counters: count up on first visibility, tabular final values */
const counters = document.querySelectorAll('[data-count]');
if (counters.length) {
  const fmt = new Intl.NumberFormat('en-US');
  const countIo = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        countIo.unobserve(entry.target);
        const el = entry.target;
        const target = Number(el.dataset.count);
        if (reduced) {
          el.textContent = fmt.format(target);
          continue;
        }
        const start = performance.now();
        const dur = 900;
        const from = Math.max(0, Math.floor(target * 0.4));
        (function tick(now) {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = fmt.format(Math.round(from + (target - from) * eased));
          if (t < 1) requestAnimationFrame(tick);
        })(start);
      }
    },
    { threshold: 0.4 }
  );
  counters.forEach((el) => countIo.observe(el));
}

/* Signature: meniscus fill from the click point on primary buttons */
if (!reduced) {
  document.querySelectorAll('[data-fill-btn]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      const rect = btn.getBoundingClientRect();
      const d = Math.max(rect.width, rect.height) * 2.2;
      const span = document.createElement('span');
      span.className = 'sl-meniscus';
      span.style.width = span.style.height = `${d}px`;
      span.style.left = `${(ev.clientX || rect.left + rect.width / 2) - rect.left - d / 2}px`;
      span.style.top = `${(ev.clientY || rect.top + rect.height / 2) - rect.top - d / 2}px`;
      btn.appendChild(span);
      requestAnimationFrame(() => span.classList.add('is-filling'));
      setTimeout(() => span.remove(), 500);
    });
  });
}

/* T25 form life: validity checks, drawn checkmarks, error slide, honest
   client-side confirmation (no backend in this repo). */
const form = document.querySelector('[data-form]');
if (form) {
  const fields = form.querySelectorAll('.sl-field');

  function validate(field, showError) {
    const control = field.querySelector('input, textarea, select');
    if (!control) return true;
    const ok = control.checkValidity() && (!control.required || control.value.trim() !== '');
    field.classList.toggle('is-valid', ok && control.value.trim() !== '');
    if (showError) {
      field.classList.toggle('is-error', !ok);
      if (!ok && !field.querySelector('.sl-field-msg')) {
        const msg = document.createElement('p');
        msg.className = 'sl-field-msg';
        msg.textContent = control.type === 'email' ? 'That email does not look complete.' : 'We need this one.';
        field.appendChild(msg);
      }
    } else if (ok) {
      field.classList.remove('is-error');
    }
    return ok;
  }

  fields.forEach((field) => {
    const control = field.querySelector('input, textarea, select');
    control?.addEventListener('blur', () => validate(field, control.required));
    control?.addEventListener('input', () => validate(field, false));
  });

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    let allOk = true;
    fields.forEach((f) => {
      if (!validate(f, true)) allOk = false;
    });
    if (!allOk) return;
    const confirmation = form.querySelector('[data-confirmation]');
    if (confirmation) {
      confirmation.hidden = false;
      form.querySelector('.sl-submit')?.setAttribute('disabled', '');
    }
  });
}
