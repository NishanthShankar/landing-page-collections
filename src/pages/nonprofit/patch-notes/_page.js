/* nonprofit-025 / patch-notes / 25-pixel-arcade
 *
 * MOTION PLAN (02-MOTION budget, all stepped per the frame law):
 * entrance  = boot sequence: HUD instant, headline 3 stepped frames, savefile
 *             slots type in staggered, floppy sprite drops on the pixel grid
 *             (T40), hero score tallies 000000 -> 001247 in 12 ticks (T05).
 * scroll    = rich 1: nav health bar as scrubbed level progress (T15, cells
 *             flip whole). rich 2: walker sprite traverses the theory rule,
 *             position scrubbed to section scroll, 2-frame walk cycle at 8px
 *             strides (T11 + T40). Plus stepped role reveals (T10) via one
 *             IntersectionObserver on [data-reveal].
 * micro     = button glitch hover (T39, CSS), arcade press drop (CSS active),
 *             blinking nav cursors and footer attract (CSS steps), preset
 *             selection swaps the equivalence line, cadence toggle reveals the
 *             monthly line.
 * signature = INSERT COIN: clicking Give drops a coin sprite into the slot in
 *             4 frames and the HUD score increments by 100 (stepped).
 * easter egg= konami swap (up up down down left right left right) flips the
 *             palette to the Player Two variant with a single full-frame
 *             flash. Ignores keys typed inside inputs; never blocks tab.
 * reduced   = boot renders complete, counters show final values, walker stands
 *             at its scroll position with legs on frame 1, health bar still
 *             reflects position (informational), blinks hold visible. CSS
 *             kills all keyframes; JS checks the media query before rAF work.
 */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- entrance: boot sequence ---------- */

const cabinet = document.querySelector('[data-boot]');
const scoreEl = document.querySelector('[data-score]');
const finalScore = scoreEl ? parseInt(scoreEl.dataset.score, 10) : 0;
const pad = (n) => String(n).padStart(6, '0');

function bootScore() {
  if (!scoreEl || reduced.matches) return;
  const ticks = 12;
  let i = 0;
  scoreEl.textContent = pad(0);
  const timer = setInterval(() => {
    i += 1;
    scoreEl.textContent = pad(Math.round((finalScore / ticks) * i));
    if (i >= ticks) {
      scoreEl.textContent = pad(finalScore);
      clearInterval(timer);
    }
  }, 64);
}

if (cabinet) {
  if (reduced.matches) {
    cabinet.classList.add('booted');
    if (scoreEl) scoreEl.textContent = pad(finalScore);
  } else {
    requestAnimationFrame(() => {
      cabinet.classList.add('booted');
      bootScore();
    });
  }
}

/* ---------- scroll: one observer, role-varied stepped reveals (T10) ---------- */

const revealables = document.querySelectorAll('[data-reveal]');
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
revealables.forEach((el) => io.observe(el));

/* ---------- scroll rich 1: health-bar level progress (T15) ---------- */

const progressCells = document.querySelectorAll('[data-progress] i');
let progressTicking = false;

function paintProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const filled = max > 0 ? Math.round((window.scrollY / max) * progressCells.length) : 0;
  progressCells.forEach((cell, i) => cell.classList.toggle('is-fill', i < filled));
  progressTicking = false;
}

/* ---------- scroll rich 2: walker sprite on the theory rule (T11 + T40) ---------- */

const walker = document.querySelector('[data-walker]');
const walkRule = walker ? walker.closest('.walk-rule') : null;
const STRIDE = 8; /* px per step; motion snaps to this grid */
let walkTicking = false;

function paintWalker() {
  const rect = walkRule.getBoundingClientRect();
  const span = window.innerHeight + rect.height;
  const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / span));
  const travel = walkRule.offsetWidth - 32;
  const x = Math.round((progress * travel) / STRIDE) * STRIDE;
  walker.style.transform = `translateX(${x}px)`;
  if (!reduced.matches) walker.classList.toggle('step', (x / STRIDE) % 2 === 1);
  walkTicking = false;
}

window.addEventListener(
  'scroll',
  () => {
    if (!progressTicking && progressCells.length) {
      progressTicking = true;
      requestAnimationFrame(paintProgress);
    }
    if (!walkTicking && walker && walkRule) {
      walkTicking = true;
      requestAnimationFrame(paintWalker);
    }
  },
  { passive: true }
);
if (progressCells.length) paintProgress();
if (walker && walkRule) paintWalker();

/* ---------- transparency counters (T05, stepped) ---------- */

const pcts = document.querySelectorAll('[data-count]');
const pctIo = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      pctIo.unobserve(entry.target);
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      if (reduced.matches) {
        el.textContent = String(target);
        continue;
      }
      let i = 0;
      const ticks = 8;
      const timer = setInterval(() => {
        i += 1;
        el.textContent = String(Math.round((target / ticks) * i));
        if (i >= ticks) {
          el.textContent = String(target);
          clearInterval(timer);
        }
      }, 64);
    }
  },
  { threshold: 0.6 }
);
pcts.forEach((el) => pctIo.observe(el));

/* ---------- donate box micro ---------- */

const presetInputs = document.querySelectorAll('[data-presets] input[type="radio"]');
const customInput = document.querySelector('[data-custom]');
const equivalenceEl = document.querySelector('[data-equivalence]');
const equivalenceLines = {
  12: '$12 images one floppy at flux level before it fails.',
  30: '$30 acquires and dumps one cartridge.',
  75: '$75 fully verifies one game and shelves it.',
  180: '$180 rescues one estate-sale lot, 40 to 60 disks.',
};

presetInputs.forEach((input) => {
  input.addEventListener('change', () => {
    if (customInput) customInput.value = '';
    if (equivalenceEl) equivalenceEl.textContent = equivalenceLines[input.value] || '';
  });
});

if (customInput) {
  customInput.addEventListener('input', () => {
    presetInputs.forEach((i) => (i.checked = false));
    if (!equivalenceEl) return;
    const v = parseInt(customInput.value, 10);
    equivalenceEl.textContent = v > 0 ? `$${v} goes straight to the rescue queue, at the lab rates above.` : '';
  });
}

const cadenceInputs = document.querySelectorAll('[data-cadence] input');
const cadenceLine = document.querySelector('[data-cadence-line]');
cadenceInputs.forEach((input) => {
  input.addEventListener('change', () => {
    if (cadenceLine) cadenceLine.hidden = input.value !== 'monthly' || !input.checked;
  });
});

/* ---------- signature: INSERT COIN ---------- */

const giveBtn = document.querySelector('[data-give]');
const coin = document.querySelector('[data-coin]');

if (giveBtn && coin) {
  giveBtn.addEventListener('click', () => {
    if (!reduced.matches) {
      coin.classList.remove('drop');
      void coin.getBoundingClientRect(); /* restart the stepped animation */
      coin.classList.add('drop');
    }
    if (scoreEl) {
      const current = parseInt(scoreEl.textContent, 10) || finalScore;
      const target = current + 100;
      if (reduced.matches) {
        scoreEl.textContent = pad(target);
      } else {
        let i = 0;
        const timer = setInterval(() => {
          i += 25;
          scoreEl.textContent = pad(Math.min(target, current + i));
          if (current + i >= target) clearInterval(timer);
        }, 64);
      }
    }
  });
}

/* ---------- easter egg: konami swap to Player Two ---------- */

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];
let konamiIndex = 0;

document.addEventListener('keydown', (ev) => {
  const tag = ev.target && ev.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (ev.key === KONAMI[konamiIndex]) {
    konamiIndex += 1;
    if (konamiIndex === KONAMI.length) {
      konamiIndex = 0;
      document.documentElement.classList.toggle('player-two');
      if (!reduced.matches) {
        document.body.classList.remove('frame-flash-once');
        void document.body.getBoundingClientRect();
        document.body.classList.add('frame-flash-once');
      }
    }
  } else {
    konamiIndex = ev.key === KONAMI[0] ? 1 : 0;
  }
});
