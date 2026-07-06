/*
MOTION PLAN :: saas-003 oncall-relay (03-terminal-phosphor)
entrance: T04 typed hero command (35ms/char, one typo corrected), then output
          lines print whole, 80ms apart, each with a one-frame wake overshoot
scroll:   T10 pane cut-ins via one IntersectionObserver + phosphor wake;
          T05 counters with tabular figures; T16 log marquee is pure CSS
micro:    CSS-only (button bloom + cursor blink, stepped sweep, link > prefix,
          pane border wake); JS adds only the nav scrolled state
signature: Phosphor wake (brightness 1.6 -> 1 decay on section entry)
reduced motion: everything renders final and static (CSS + guards below)
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- entrance: typed prompt, printed output (T04) ---- */
const session = document.querySelector('[data-session]');
if (session) {
  const typed = session.querySelector('[data-typed]');
  const prompt = session.querySelector('.session-prompt');
  const lines = [...session.querySelectorAll('[data-print]')];
  const command = session.dataset.command;
  const typo = session.dataset.typo;

  const printLines = () => {
    lines.forEach((line, i) => {
      setTimeout(() => line.classList.add('printed'), 80 * (i + 1));
    });
  };

  if (reduced) {
    prompt.classList.add('typing');
    lines.forEach((l) => l.classList.add('printed'));
  } else {
    prompt.classList.add('typing');
    typed.textContent = '';
    // type the typo first, backspace the wrong tail, finish correctly
    const frames = [];
    for (let i = 1; i <= typo.length; i++) frames.push(typo.slice(0, i));
    for (let i = typo.length - 1; i >= typo.length - 2; i--) frames.push(typo.slice(0, i));
    for (let i = typo.length - 2; i < command.length; i++) frames.push(command.slice(0, i + 1));
    let f = 0;
    const tick = () => {
      typed.textContent = frames[f];
      f += 1;
      if (f < frames.length) setTimeout(tick, 35);
      else setTimeout(printLines, 180);
    };
    setTimeout(tick, 300);
  }
}

/* ---- scroll: one observer for panes (T10) + counters (T05) ---- */
const counters = new Set(document.querySelectorAll('[data-count]'));

function runCounter(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals, 10) || 0;
  if (reduced) return; // markup already contains the final value
  const start = performance.now();
  const dur = 1000;
  const from = target * 0.4;
  const step = (now) => {
    const t = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = from + (target - from) * eased;
    el.textContent = value.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      if (!reduced) entry.target.classList.add('wake');
      entry.target.querySelectorAll('[data-count]').forEach((c) => {
        if (counters.has(c)) {
          counters.delete(c);
          runCounter(c);
        }
      });
      io.unobserve(entry.target);
    }
  },
  { threshold: 0.15 }
);
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

/* ---- nav scrolled state ---- */
const nav = document.querySelector('[data-nav]');
let navTicking = false;
window.addEventListener(
  'scroll',
  () => {
    if (navTicking) return;
    navTicking = true;
    requestAnimationFrame(() => {
      nav.toggleAttribute('data-scrolled', window.scrollY > 8);
      navTicking = false;
    });
  },
  { passive: true }
);
