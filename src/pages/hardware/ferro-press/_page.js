/*
MOTION PLAN (02-MOTION budget, 14-chrome-liquid)
entrance: T01 rise on hero orbit blocks (CSS --i delays) + T37 shine across the chrome headline once + T03 pedestal wipe (clip-path)
scroll:   MANDATE: T37 sweep along the lever scrubbed by hero scroll progress (--sweep custom property, transform-only)
          T12/T32 pinned exploded view: --spread 0..1 from section scroll progress
          Sweep-on-view: each [data-sweep] h2 runs one shine when first visible; T11 plot lines draw on view
micro:    CSS: T37 button sweeps, T22 crimson underlines, capsule nav snap; JS: T24 tilt + specular tracking on [data-tilt]
signature: Laser sight: crimson line arms across the viewport behind the primary CTA on hover/focus
reduced motion: shines off, wipe off, exploded rests fully open, lever shine static, tilt disabled (CSS + guards here)
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Nav capsule compresses (state snap) once the hero scrolls out */
const navEl = document.querySelector('[data-nav]');
const heroEl = document.querySelector('[data-hero]');
if (navEl && heroEl) {
  new IntersectionObserver(([e]) => navEl.classList.toggle('is-scrolled', !e.isIntersecting), {
    rootMargin: '-120px 0px 0px 0px',
  }).observe(heroEl);
}

/* One observer: reveals + sweep-on-view + plot draw */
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
document.querySelectorAll('[data-reveal], [data-plot], [data-sweep]').forEach((el) => io.observe(el));

/* MANDATE: lever shine scrubbed by scroll while the hero is on screen */
if (!reduced && heroEl) {
  let heroVisible = false;
  let ticking = false;
  new IntersectionObserver(([e]) => (heroVisible = e.isIntersecting)).observe(heroEl);
  function scrub() {
    ticking = false;
    const r = heroEl.getBoundingClientRect();
    const total = r.height + window.innerHeight;
    const passed = window.innerHeight - r.top;
    const p = Math.min(Math.max(passed / total, 0), 1);
    heroEl.style.setProperty('--sweep', p.toFixed(3));
  }
  window.addEventListener(
    'scroll',
    () => {
      if (heroVisible && !ticking) {
        ticking = true;
        requestAnimationFrame(scrub);
      }
    },
    { passive: true }
  );
  scrub();
}

/* T12/T32: exploded view spread follows section progress */
const exploded = document.querySelector('[data-exploded]');
if (exploded) {
  if (reduced) {
    exploded.style.setProperty('--spread', '1');
  } else {
    let vis = false;
    let ticking = false;
    new IntersectionObserver(([e]) => (vis = e.isIntersecting)).observe(exploded);
    function spread() {
      ticking = false;
      const r = exploded.getBoundingClientRect();
      const usable = r.height - window.innerHeight;
      const p = usable > 0 ? Math.min(Math.max(-r.top / usable, 0), 1) : 1;
      exploded.style.setProperty('--spread', p.toFixed(3));
    }
    window.addEventListener(
      'scroll',
      () => {
        if (vis && !ticking) {
          ticking = true;
          requestAnimationFrame(spread);
        }
      },
      { passive: true }
    );
    spread();
  }
}

/* T24 tilt with specular dot (pointer devices only) */
if (!reduced && window.matchMedia('(pointer: fine)').matches) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (ev) => {
      const r = card.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width;
      const py = (ev.clientY - r.top) / r.height;
      card.style.transform = `perspective(800px) rotateX(${(0.5 - py) * 5}deg) rotateY(${(px - 0.5) * 5}deg)`;
      card.style.setProperty('--sx', `${px * 100}%`);
      card.style.setProperty('--sy', `${py * 100}%`);
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
      card.classList.remove('is-tilting');
    });
  });
}

/* Signature: laser sight behind primary CTAs */
const laser = document.querySelector('[data-laser-line]');
if (laser) {
  document.querySelectorAll('[data-laser]').forEach((btn) => {
    const arm = () => {
      if (reduced) return;
      const r = btn.getBoundingClientRect();
      laser.style.top = `${r.top + r.height / 2}px`;
      laser.classList.add('is-armed');
    };
    const disarm = () => laser.classList.remove('is-armed');
    btn.addEventListener('mouseenter', arm);
    btn.addEventListener('mouseleave', disarm);
    btn.addEventListener('focus', arm);
    btn.addEventListener('blur', disarm);
  });
}
