// MOTION PLAN (02-MOTION budget)
// entrance: T01 rise on hero copy; tablescape and horizon strokes draw; hero marker
//           highlight draws 350ms after the headline settles (CSS, .in-view on load)
// scroll:   T10 role reveals via one IntersectionObserver: printed copy rises, hand
//           strokes draw (dashoffset), margin notes write in (clip reveal);
//           signature = Marker pass on the mid-page statement (animation-timeline
//           view() where supported, IO-triggered fallback otherwise)
// micro:    wobbly button outline redraw on hover, wavy link underlines, faq mark tilt (CSS)
// signature: Marker pass + the page's single crossed-out correction (static typography)
// reduced motion: strokes, highlights, and notes render complete (CSS)

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// one observer; sections reveal their children with --ri stagger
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

document.querySelectorAll('.hero-top, .hero-bottom, .horizon, .statement, .sec, .footer').forEach((el) => io.observe(el));

// hero marker highlight: draw once the hero is in view (covers page load)
const heroMark = document.querySelector('.hero .hl');
if (heroMark) {
  requestAnimationFrame(() => heroMark.classList.add('in-view'));
}

// statement marker pass fallback where scroll timelines are unsupported:
// the CSS @supports block handles the scrubbed version; here we only ensure
// the IO path still paints the highlight once.
if (!CSS.supports('animation-timeline: view()')) {
  const scrub = document.querySelector('.hl-scrub');
  if (scrub) {
    const scrubIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('in-view');
          scrubIo.unobserve(e.target);
        }
      },
      { threshold: 0.6 }
    );
    scrubIo.observe(scrub);
  }
}

// sticky nav: the hand-rule draws in on first scroll
const nav = document.querySelector('.nav');
let ticking = false;
window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      nav.classList.toggle('is-stuck', window.scrollY > 24);
      ticking = false;
    });
  },
  { passive: true }
);

// reduced motion: nothing to run; CSS renders everything complete
if (reduced) {
  document.querySelectorAll('.sec, .statement, .hero-top, .hero-bottom, .horizon, .footer').forEach((el) => el.classList.add('in-view'));
}
