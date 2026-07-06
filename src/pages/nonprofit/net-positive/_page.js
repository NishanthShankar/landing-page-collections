/*
 * MOTION PLAN / nonprofit-023 net-positive / 17-scrolly-atlas
 * entrance: T01 staggered rise on hero apparatus (CSS) + T11 hero route draw (CSS)
 * scroll:   T12 evolving pinned panels (steps drive declarative panel states),
 *           T11 route draws inside panel layers, T15 progress rail with traveled
 *           line, T05 counters on pull-stats, allocation bars scale on reveal
 * micro:    waypoint dot single pulse on becoming current, button route-arrow
 *           draw (CSS), dotted->solid links (CSS), donate preset echo swap
 * signature: the traveled line (rail + hero route exiting into chapter one)
 * reduced:  everything renders final and static; observers still mark states
 *           instantly so no content depends on animation.
 */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- T10 role-based reveals: one observer, unobserve after fire ---------- */
const revealables = document.querySelectorAll('[data-reveal]');
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in-view');
      const counter = e.target.querySelector?.('[data-count]');
      if (counter) runCounters(e.target);
      revealObserver.unobserve(e.target);
    }
  },
  { threshold: 0.15 }
);
revealables.forEach((el) => revealObserver.observe(el));

/* ---------- T05 counters (mono, tnum; instant under reduced motion) ---------- */
function runCounters(scope) {
  for (const el of scope.querySelectorAll('[data-count]')) startCounter(el);
}
function startCounter(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const to = parseInt(el.dataset.to, 10);
  if (reduced) {
    el.textContent = String(to);
    return;
  }
  const dur = 1000;
  const t0 = performance.now();
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(to * eased));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- T12 evolving panels: prose steps drive declarative states ---------- */
for (const chapter of document.querySelectorAll('[data-chapter]')) {
  const panel = chapter.querySelector('[data-panel]');
  const steps = chapter.querySelectorAll('[data-step]');
  if (!panel || !steps.length) continue;

  const setState = (n) => {
    const current = parseInt(panel.dataset.state || '0', 10);
    if (n <= current) return; // states only advance; scrolling back keeps the map drawn
    panel.dataset.state = String(n);
    for (const layer of panel.querySelectorAll('.p-layer')) {
      if (parseInt(layer.dataset.min, 10) <= n) {
        layer.classList.add('on');
        const svgCounter = layer.querySelector('[data-count]');
        if (svgCounter) startCounter(svgCounter);
      }
    }
    const looseCounter = panel.querySelector(':scope > svg > g [data-count]');
    if (n >= steps.length && looseCounter) startCounter(looseCounter);
  };

  if (reduced) {
    setState(steps.length); // full figure, immediately
    continue;
  }
  const stepObserver = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setState(parseInt(e.target.dataset.step, 10));
      }
    },
    { rootMargin: '-45% 0px -45% 0px' }
  );
  steps.forEach((s) => stepObserver.observe(s));
}

/* ---------- T15 progress rail + nav waypoints ---------- */
const railDots = [...document.querySelectorAll('[data-rail]')];
const traveled = document.querySelector('.rail-traveled');
const railTargets = railDots
  .map((d) => document.getElementById(d.dataset.rail))
  .filter(Boolean);

if (railTargets.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const idx = railTargets.indexOf(e.target);
        if (idx === -1) continue;
        railDots.forEach((d, i) => {
          d.classList.toggle('is-current', i === idx);
          d.classList.toggle('is-passed', i < idx);
        });
        document.querySelectorAll('[data-nav]').forEach((a) => {
          a.classList.toggle('is-active', a.dataset.nav === e.target.id);
        });
        if (traveled) traveled.style.transform = `scaleY(${idx / (railTargets.length - 1)})`;
      }
    },
    { rootMargin: '-30% 0px -55% 0px' }
  );
  railTargets.forEach((t) => sectionObserver.observe(t));
}

/* ---------- Donate box: preset echoes its impact equivalence ---------- */
const echoTarget = document.querySelector('[data-echo-target]');
if (echoTarget) {
  for (const input of document.querySelectorAll('.preset input')) {
    const update = () => {
      const amount = input.type === 'number' ? input.value || '?' : input.value;
      echoTarget.textContent = `£${amount} ${input.dataset.echo}`;
    };
    input.addEventListener('change', update);
    if (input.type === 'number') input.addEventListener('input', update);
  }
}
