/*
MOTION PLAN (02-MOTION budget, gilded-reel / 19-grain-cinema)
entrance: T38 letterbox reveal: bars part 900ms while the timecode runs up from zero;
          title-card lines then dissolve in whole, 150ms apart (CSS, keyed on .is-open)
scroll:   rich 1: T11 scroll timecode, page progress mapped to a fixed 2m30s at 24fps, rAF-throttled;
          rich 2: scene dissolves, sections fade from black at 30% visibility (never scrubbed)
micro:    button/link 300ms dissolves (CSS), input underline lifts to amber with soft glow (CSS),
          slate scene numbers type in steps(3) when a scene lights
signature: End-slate stamp: on submit the SCENE SAVED slate snaps in over the form (2-frame rotation)
reduced motion: bars open instantly, timecode static at 00:02:30:00, dissolves instant, no stamp snap
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reel = document.querySelector('[data-reel]');
const timecode = document.querySelector('[data-timecode]');

const TOTAL_SECONDS = 150; // 2m30s of fictional footage
const FPS = 24;

function formatTimecode(frames) {
  const total = Math.max(0, Math.min(frames, TOTAL_SECONDS * FPS));
  const s = Math.floor(total / FPS);
  const ff = Math.floor(total % FPS);
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return `00:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
}

// Entrance: T38. Bars part, timecode runs up, then title cards dissolve (CSS delays).
if (reel) {
  if (reduced) {
    reel.classList.add('is-open');
    if (timecode) timecode.textContent = '00:02:30:00';
  } else {
    requestAnimationFrame(() => requestAnimationFrame(() => reel.classList.add('is-open')));
    if (timecode) {
      const t0 = performance.now();
      const runUp = (now) => {
        const p = Math.min((now - t0) / 900, 1);
        timecode.textContent = formatTimecode(p * 4 * FPS); // runs to 4s during the reveal
        if (p < 1) requestAnimationFrame(runUp);
      };
      requestAnimationFrame(runUp);
    }
  }
}

// Scroll timecode (T11): overall progress -> HH:MM:SS:FF, rAF-throttled
if (timecode && !reduced) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const t = max > 0 ? window.scrollY / max : 0;
    timecode.textContent = formatTimecode(t * TOTAL_SECONDS * FPS);
    const nav = document.querySelector('.nav');
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

// Scene dissolves: light each scene at 30% visibility, once
const scenes = document.querySelectorAll('[data-scene]');
if (!reduced) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-lit');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.3 }
  );
  scenes.forEach((s) => io.observe(s));
} else {
  scenes.forEach((s) => s.classList.add('is-lit'));
}

// Signature: end-slate stamp on submit
const form = document.querySelector('[data-capture]');
if (form) {
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const email = form.querySelector('input[type="email"]');
    if (!email || !email.value || !email.checkValidity()) {
      email?.focus();
      return;
    }
    const success = form.querySelector('[data-success]');
    const row = form.querySelector('.capture-row');
    const risk = form.querySelector('.risk');
    const label = form.querySelector('.capture-label');
    if (row) row.hidden = true;
    if (risk) risk.hidden = true;
    if (label) label.hidden = true;
    if (success) {
      success.hidden = false;
      if (!reduced) success.classList.add('is-in');
    }
  });
}
