// MOTION PLAN (02-MOTION budget)
// entrance: T01 surfacing (CSS, [data-entrance] stagger), horizon glow last
// scroll:   T35 dolly (CSS view-timeline; rAF fallback), T11 constellation/route glow-draw
//           ([data-draw], view-timeline or IO fallback), T12 pinned walkthrough (IO steps)
// micro:    badge halo (CSS), card drift toward cursor quadrant ([data-drift]),
//           nav glow dots (CSS), FAQ dot + disclosure, nav scrolled chrome, mobile dock
// signature: Pressure gauge, ring fills with page scroll (CSS scroll-timeline; rAF fallback)

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const html = document.documentElement;
const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
if (!supportsScrollTimeline) html.classList.add('no-scroll-timeline');

/* ---------- Reveals: one observer, unobserve after fire ---------- */
const revealables = document.querySelectorAll('[data-reveal]');
if (reduced) {
  revealables.forEach((el) => el.classList.add('in-view'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.15 }
  );
  revealables.forEach((el) => io.observe(el));
}

/* ---------- T11 draw fallback (no scroll-timeline): trigger once in view ---------- */
if (!supportsScrollTimeline && !reduced) {
  const drawIo = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          drawIo.unobserve(e.target);
        }
      }
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('[data-draw]').forEach((p) => drawIo.observe(p));
}

/* ---------- T12 pinned walkthrough steps ---------- */
const screens = document.querySelectorAll('[data-walk-screen]');
const captions = document.querySelectorAll('[data-walk-caption]');
function setWalkStep(i) {
  screens.forEach((s) => s.classList.toggle('is-active', s.dataset.walkScreen === String(i)));
  captions.forEach((c) => c.classList.toggle('is-active', c.dataset.walkCaption === String(i)));
}
setWalkStep(0);
const stepIo = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) setWalkStep(e.target.dataset.walkStep);
    }
  },
  { threshold: 0.5 }
);
document.querySelectorAll('[data-walk-step]').forEach((s) => stepIo.observe(s));

/* ---------- Scroll-linked work, one rAF, reads batched ---------- */
const nav = document.querySelector('[data-nav]');
const dock = document.querySelector('[data-dock]');
const gauges = supportsScrollTimeline ? [] : Array.from(document.querySelectorAll('[data-gauge]'));
const fallbackScenes =
  !supportsScrollTimeline && !reduced
    ? Array.from(document.querySelectorAll('.scene')).map((scene) => ({
        scene,
        a: scene.querySelector('.plane-a'),
        c: scene.querySelector('.plane-c'),
      }))
    : [];

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    const progress = max > 0 ? y / max : 0;

    nav.classList.toggle('scrolled', y > 24);
    if (dock) dock.classList.toggle('docked', progress > 0.5);

    for (const g of gauges) {
      g.style.strokeDashoffset = String(1 - (reduced ? 1 : progress));
    }
    for (const { scene, a, c } of fallbackScenes) {
      const r = scene.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) continue;
      const p = (vh - r.top) / (vh + r.height); // 0 entering, 1 leaving
      const drift = (p - 0.5) * 2;
      if (a) a.style.transform = `translateY(${drift * 2.5}%)`;
      if (c) c.style.transform = `translateY(${drift * -3.5}%)`;
    }
    ticking = false;
  });
}
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });

/* ---------- Micro: card drift toward cursor quadrant (pointer devices only) ---------- */
if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('[data-drift]').forEach((wrap) => {
    const card = wrap.querySelector('.mini-panel, .spec-table') || wrap;
    wrap.addEventListener('pointermove', (ev) => {
      const r = wrap.getBoundingClientRect();
      const dx = ev.clientX < r.left + r.width / 2 ? -4 : 4;
      const dy = ev.clientY < r.top + r.height / 2 ? -4 : 4;
      card.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    wrap.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}
