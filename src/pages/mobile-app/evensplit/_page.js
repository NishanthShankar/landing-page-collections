/*
MOTION PLAN :: mobile-app-011 evensplit (21-soft-inflate)
entrance: T01 float-up on hero children (90ms stagger, CSS), pump-up hero
          device (two decreasing overshoots, CSS), receipts drift in on the
          diagonal after the device lands (CSS, .hero-loaded gate)
scroll:   T12 pinned walkthrough (JS maps scroll progress to 3 screen states;
          on small screens the pin is off and the settle screen shows);
          seam dividers stitch in (IO fallback for T11); squash-then-settle
          landings on [data-reveal]
micro:    CSS-only (button + badge squash on press, card breathe, caption pills)
signature: balance pill squash when the settle state arrives
reduced motion: all entrances and steps render final (CSS overrides + guards)
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile = window.matchMedia('(max-width: 900px)');

/* receipts drift in after the device pump finishes */
const hero = document.querySelector('.hero');
if (hero) {
  if (reduced) hero.classList.add('hero-loaded');
  else setTimeout(() => hero.classList.add('hero-loaded'), 400);
}

/* one observer: reveals + seam stitching */
const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add(entry.target.classList.contains('seam') ? 'stitched' : 'in-view');
      io.unobserve(entry.target);
    }
  },
  { threshold: 0.15 }
);
document.querySelectorAll('[data-reveal], .seam').forEach((el) => io.observe(el));

/* pinned walkthrough: scroll progress -> screen state */
const wrap = document.querySelector('.rail-wrap');
const railStage = document.querySelector('[data-rail]');
if (wrap && railStage) {
  const screens = [...railStage.querySelectorAll('.rail-screen')];
  const captions = [...railStage.querySelectorAll('[data-caption]')];
  const settlePill = railStage.querySelector('[data-settle-pill]');
  const order = ['add', 'balances', 'settle'];
  let current = -1;
  let settled = false;

  const setState = (index) => {
    if (index === current) return;
    current = index;
    const state = order[index];
    screens.forEach((s) => (s.hidden = s.dataset.state !== state));
    captions.forEach((c) => c.classList.toggle('is-active', c.dataset.caption === state));
    if (state === 'settle' && settlePill && !settled && !reduced) {
      settled = true;
      settlePill.classList.add('squash');
    }
  };

  if (mobile.matches || reduced) {
    // pin released: show the settle screen as the resolved story
    setState(mobile.matches ? 2 : 0);
    if (reduced) {
      captions.forEach((c) => c.classList.add('is-active'));
      if (mobile.matches === false) setState(2);
    }
  } else {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = wrap.getBoundingClientRect();
        const range = rect.height - window.innerHeight;
        const progress = Math.min(Math.max(-rect.top / range, 0), 0.999);
        setState(Math.floor(progress * order.length));
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}
