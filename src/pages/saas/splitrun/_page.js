/*
MOTION PLAN: saas-009 / splitrun / 11-kinetic-editorial
entrance: T02 line-mask on hero lines (CSS, staggered 90ms), hero-foot fade-rise. Nothing below the fold animates on load.
scroll:   T17 variant-halves scrub (CSS scroll-timeline; rAF fallback here), T18 sticky capability stack (CSS),
          T16 marquee dividers (CSS), T10 role-varied reveals (one IntersectionObserver, below).
micro:    button wdth-louden (CSS), T22 underline draws (CSS), nav wordmark scrub + scrolled rule, FAQ asterisk turn (CSS).
signature: the variant halves scrubbing apart; the page demonstrates the split.
reduced motion: all scrubs and reveals render final states (CSS); every rAF loop below bails.
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const hasScrollTimeline = CSS.supports('animation-timeline: scroll()');

/* Reveals: one observer, unobserve after fire (02-MOTION section 5). */
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.15 }
);
document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

/* Footer sentence: wdth 60 -> 100 as it enters (T17, transition-based). */
const footerSentence = document.querySelector('.footer-sentence');
if (footerSentence) observer.observe(footerSentence);

/* Nav: bottom rule appears once scrolled. */
const nav = document.querySelector('.nav');
let navTicking = false;
addEventListener(
  'scroll',
  () => {
    if (navTicking) return;
    navTicking = true;
    requestAnimationFrame(() => {
      nav.classList.toggle('is-scrolled', scrollY > 8);
      navTicking = false;
    });
  },
  { passive: true }
);

/* Button width reservation: the ::before sizer reads data-label. */
document.querySelectorAll('.btn').forEach((btn) => {
  const label = btn.querySelector('.btn-label');
  if (label) btn.setAttribute('data-label', label.textContent.trim());
});

/* T17 fallback: no CSS scroll timelines, so bind the axes in a rAF loop.
   Writes only when the rounded axis value moves by >= 1 to keep reflow sane. */
if (!hasScrollTimeline && !reduced.matches) {
  const lineA = document.querySelector('.line-a');
  const lineB = document.querySelector('.line-b');
  const wordmark = document.querySelector('.wordmark');
  let lastA = -1;
  let lastNav = -1;
  let scrubTicking = false;

  const scrub = () => {
    scrubTicking = false;
    const heroProgress = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.9)));
    const a = Math.round(80 + heroProgress * 68); /* 80 -> 148 */
    if (a !== lastA) {
      lastA = a;
      const b = Math.round(80 - heroProgress * 28); /* 80 -> 52 */
      lineA.style.fontVariationSettings = `'wdth' ${a}, 'wght' 700`;
      lineB.style.fontVariationSettings = `'wdth' ${b}, 'wght' 700`;
    }
    const navProgress = Math.min(1, Math.max(0, scrollY / 200));
    const w = Math.round(110 - navProgress * 30); /* 110 -> 80 */
    if (w !== lastNav) {
      lastNav = w;
      wordmark.style.fontVariationSettings = `'wdth' ${w}, 'wght' 800`;
    }
  };

  addEventListener(
    'scroll',
    () => {
      if (!scrubTicking) {
        scrubTicking = true;
        requestAnimationFrame(scrub);
      }
    },
    { passive: true }
  );
  scrub();
}

/* If the user flips reduced-motion on mid-visit, strip inline scrub styles. */
reduced.addEventListener('change', () => {
  if (reduced.matches) {
    document.querySelectorAll('.line-a, .line-b, .wordmark').forEach((el) => {
      el.style.fontVariationSettings = '';
    });
  }
});
