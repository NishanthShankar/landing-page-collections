/*
MOTION PLAN: education-009 / packet-school / 22-terminus-board
entrance: T36 hero board flaps its rows in, left to right, top to bottom; hall copy uses quiet T01 reveals.
scroll:   the syllabus board re-flaps through 4 chapters as its tall section scrolls (T36 + T12 hybrid, IO steps);
          platform ticker advances per hall (T15); T10 role-varied reveals; dot-matrix marquee is CSS (T16).
micro:    chevron single-step advances (CSS), row hover states (CSS), FAQ status plates (CSS).
signature: the split-flap system itself; maximum 2 intermediate characters per flap, per the language law.
reduced motion: every flap resolves to an instant character swap; boards read as split-flap at rest via the midline.
*/

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const FLAP_MS = 180;
const STAGGER_MS = 40;
const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const NBSP = ' ';

const randomChar = () => CHARSET[Math.floor(Math.random() * CHARSET.length)];

/* Flap one cell through up to `intermediates` characters to `target`. */
function flapCell(cell, target, intermediates = 1) {
  const finalChar = target === ' ' || target === '' ? NBSP : target;
  if (reduced.matches) {
    cell.textContent = finalChar;
    return;
  }
  const sequence = [];
  for (let i = 0; i < intermediates; i++) sequence.push(randomChar());
  sequence.push(finalChar);
  let step = 0;
  const run = () => {
    if (step >= sequence.length) return;
    const ch = sequence[step];
    step += 1;
    cell.classList.remove('is-flapping');
    void cell.offsetWidth; /* restart the animation */
    cell.classList.add('is-flapping');
    setTimeout(() => {
      cell.textContent = ch;
    }, FLAP_MS / 2);
    setTimeout(run, FLAP_MS);
  };
  run();
}

/* Flap a row of cells to a padded string, staggered left to right. */
function flapGroup(group, text, generation, getGeneration) {
  const cellEls = group.querySelectorAll('.cell');
  const padded = text.toUpperCase().padEnd(cellEls.length).slice(0, cellEls.length);
  cellEls.forEach((cell, i) => {
    const target = padded[i];
    const current = cell.textContent === NBSP ? ' ' : cell.textContent;
    if (current === target) return;
    setTimeout(() => {
      if (getGeneration() !== generation) return;
      flapCell(cell, target, 1);
    }, i * STAGGER_MS);
  });
}

/* ---------- Reveals: one observer ---------- */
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

/* ---------- Entrance: the hero board flaps in ---------- */
const heroBoard = document.querySelector('[data-flap-entrance]');
if (heroBoard) {
  if (reduced.matches) {
    heroBoard.classList.add('is-boarded');
  } else {
    const rows = heroBoard.querySelectorAll('.board-row');
    rows.forEach((row, rowIndex) => {
      row.querySelectorAll('.cell').forEach((cell, cellIndex) => {
        const finalChar = cell.textContent;
        cell.textContent = NBSP;
        setTimeout(() => {
          cell.classList.add('is-on');
          flapCell(cell, finalChar, finalChar === NBSP || finalChar === ' ' ? 0 : 1);
        }, 200 + rowIndex * 220 + cellIndex * STAGGER_MS);
      });
    });
    setTimeout(() => heroBoard.classList.add('is-boarded'), 200);
  }
}

/* ---------- Re-flap board: chapters advance with scroll ---------- */
const wrap = document.querySelector('.reflap-wrap');
if (wrap) {
  const chapters = JSON.parse(wrap.dataset.chapters);
  const label = wrap.querySelector('[data-chapter-label]');
  const rows = wrap.querySelectorAll('[data-reflap-row]');
  let current = 0;
  let generation = 0;
  const getGeneration = () => generation;

  const setChapter = (index) => {
    if (index === current || !chapters[index]) return;
    current = index;
    generation += 1;
    const gen = generation;
    label.textContent = chapters[index].label;
    rows.forEach((row, r) => {
      const data = chapters[index].rows[r];
      if (!data) return;
      flapGroup(row.querySelector('.group-time'), data.time, gen, getGeneration);
      flapGroup(row.querySelector('.group-dest'), data.destination, gen, getGeneration);
      flapGroup(row.querySelector('.group-gate'), data.gate, gen, getGeneration);
      flapGroup(row.querySelector('.group-status'), data.status, gen, getGeneration);
    });
  };

  const stopObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setChapter(Number(entry.target.dataset.chapterStop));
        }
      }
    },
    { threshold: 0.4 }
  );
  wrap.querySelectorAll('[data-chapter-stop]').forEach((el) => stopObserver.observe(el));
}

/* ---------- Platform ticker (T15) ---------- */
const tickerValue = document.querySelector('[data-ticker]');
if (tickerValue) {
  const halls = document.querySelectorAll('[data-hall]');
  const hallObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const next = entry.target.dataset.hall;
          if (tickerValue.textContent !== next) tickerValue.textContent = next;
        }
      }
    },
    { threshold: 0.3 }
  );
  halls.forEach((el) => hallObserver.observe(el));
}
