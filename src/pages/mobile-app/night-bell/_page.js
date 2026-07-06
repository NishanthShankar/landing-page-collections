/* mobile-app-025 night-bell. Motion per 02-MOTION + 16-bento-console.
   MOTION PLAN
   entrance:  the assembly: headline line-masks (T02) while bench panels rise in
              reading order at 40ms steps; hero stat counts up (T05, tabular);
              hero sparkline draws (T11) after assembly
   scroll:    T12 pinned incident walkthrough (3 states swap by scroll progress),
              [data-reveal] role reveals elsewhere; mobile badge dock after hero
   micro:     button detents, panel hover lift + border warm, T22 underline
              draws, faq disclosure mark (CSS)
   signature: detach-and-dock: the dashed digest tile docks into the bench once
              the assembly settles; plus the singular live feed panel
   reduced:   assembly/counters/spark render final (CSS); walkthrough static
              final state + full list; feed frozen with a "paused" note
   no-JS:     all content visible; reveal styles gated on html.js */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Entrance assembly */
const hero = document.querySelector('.hero');
requestAnimationFrame(() => hero?.classList.add('is-assembled'));
document.querySelectorAll('.headline .mask-inner').forEach((el, i) => {
  el.style.setProperty('--mi', String(i + 1));
});

/* T05: hero stat count-up */
const stat = document.querySelector('.stat-num');
if (stat && !reduced) {
  const final = Number(stat.dataset.count || 0);
  const t0 = performance.now();
  const dur = 900;
  const fmt = (n) => n.toLocaleString('en-US');
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    stat.textContent = fmt(Math.round(final * eased));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* Signature: detach-and-dock after the assembly settles */
const tile = document.getElementById('digest-tile');
if (tile) {
  if (reduced) tile.classList.add('is-docked');
  else setTimeout(() => tile.classList.add('is-docked'), 1500);
}

/* One observer for scroll reveals */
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
document.querySelectorAll('main [data-reveal]').forEach((el) => io.observe(el));

/* The singular live panel: tonight's feed */
const feed = document.getElementById('feed');
const feedLog = document.getElementById('feed-log');
if (feed && feedLog) {
  const pool = JSON.parse(feed.dataset.pool || '[]');
  const pausedNote = feed.querySelector('.feed-paused');
  if (reduced) {
    if (pausedNote) pausedNote.hidden = false;
  } else {
    let i = 0;
    let timer = null;
    const append = () => {
      const li = document.createElement('li');
      li.className = 'mono';
      li.textContent = pool[i % pool.length];
      i++;
      feedLog.append(li);
      while (feedLog.children.length > 6) feedLog.firstElementChild.remove();
    };
    const start = () => { if (!timer) timer = setInterval(append, 4500); };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.1 }).observe(feed);
  }
}

/* T12 pinned walkthrough: state follows scroll progress, native scroll only */
const walkSection = document.querySelector('.walkthrough');
const walkBench = document.getElementById('walk-bench');
if (walkSection && walkBench && !reduced) {
  const screens = walkBench.querySelectorAll('.walk-screen');
  const logs = walkBench.querySelectorAll('.walk-loglines');
  const rail = walkBench.querySelectorAll('.walk-railmap li');
  let raf = 0;
  let current = 0;
  const setState = (s) => {
    if (s === current) return;
    current = s;
    walkBench.dataset.state = String(s);
    screens.forEach((el) => el.classList.toggle('is-active', Number(el.dataset.i) === s));
    logs.forEach((el) => el.classList.toggle('is-active', Number(el.dataset.i) === s));
    rail.forEach((el, i) => el.classList.toggle('is-lit', i <= s));
  };
  const update = () => {
    raf = 0;
    const rect = walkSection.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    if (total <= 0) return;
    const p = Math.min(1, Math.max(0, -rect.top / total));
    setState(Math.min(2, Math.floor(p * 3)));
  };
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  update();
}

/* Mobile badge dock: appears after the hero scrolls out (page-type rule) */
const badges = document.querySelector('.hero .badges');
if (badges && hero) {
  const dock = document.createElement('div');
  dock.className = 'badge-dock';
  dock.setAttribute('aria-hidden', 'true');
  dock.innerHTML = badges.innerHTML;
  document.body.append(dock);
  new IntersectionObserver(
    ([e]) => dock.classList.toggle('is-docked', !e.isIntersecting),
    { rootMargin: '-1px 0px 0px 0px' }
  ).observe(hero);
}
