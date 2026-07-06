/* tidesong-tins / 15-archive-index
 * MOTION PLAN
 * entrance: T02 line-mask on the hero title; per-character fade on the mono meta line
 *           (20ms steps); index rows cascade at 30ms with hairlines drawing (CSS, .rows-in)
 * scroll:   T19 living index (cursor-follow tin previews, lerp 0.12, touch = inline drawer);
 *           T15 margin ticker "TIN 00N / 006" stepping per row in view; T10 section reveals
 * micro:    whole-row hover choreography (CSS), T21 fill sweep on the buy button,
 *           cadence toggle updates prices, final row inverts to Klein
 * signature: T19, the living index
 * reduced-motion: CSS statics everything; JS below skips the trailing lerp and typing
 */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Entrance: mask up + type the meta line
document.querySelector('.hero').classList.add('entered');
const meta = document.querySelector('[data-metatype]');
if (meta && !reduced) {
  const text = meta.textContent;
  meta.textContent = '';
  text.split('').forEach((c, i) => {
    const s = document.createElement('span');
    s.className = 'ch';
    s.style.setProperty('--ch', i);
    s.textContent = c;
    meta.appendChild(s);
  });
  meta.classList.add('typed');
}

// Reveals + row cascade + ticker + buy bar, one observer each concern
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
for (const el of document.querySelectorAll('[data-reveal]')) io.observe(el);

const indexEl = document.querySelector('[data-index]');
new IntersectionObserver(
  (entries, obs) => {
    if (entries.some((e) => e.isIntersecting)) {
      indexEl.classList.add('rows-in');
      obs.disconnect();
    }
  },
  { threshold: 0.1 }
).observe(indexEl);

// T15: margin ticker steps per row crossing mid-viewport
const ticker = document.querySelector('[data-ticker]');
const rows = Array.from(document.querySelectorAll('[data-row]'));
new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) ticker.textContent = `TIN ${e.target.dataset.no} / 006`;
    }
  },
  { rootMargin: '-40% 0px -40% 0px' }
).observe(indexEl);
for (const row of rows) {
  new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) ticker.textContent = `TIN ${e.target.dataset.no} / 006`;
      }
    },
    { rootMargin: '-45% 0px -45% 0px' }
  ).observe(row);
}

// T19: the living index. Preview trails the cursor on pointer devices;
// on touch, rows expand their drawer inline instead.
const preview = document.querySelector('[data-preview]');
let px = 0, py = 0, tx = 0, ty = 0, rafOn = false;

function lerpLoop() {
  px += (tx - px) * (reduced ? 1 : 0.12);
  py += (ty - py) * (reduced ? 1 : 0.12);
  preview.style.transform = `translate3d(${px + 24}px, ${py - 100}px, 0)`;
  if (Math.abs(tx - px) > 0.5 || Math.abs(ty - py) > 0.5) {
    requestAnimationFrame(lerpLoop);
  } else {
    rafOn = false;
  }
}

for (const row of rows) {
  const line = row.querySelector('.row-line');
  const drawer = row.querySelector('.drawer');
  if (hasHover) {
    row.addEventListener('pointerenter', () => {
      preview.innerHTML = drawer.querySelector('svg').outerHTML +
        `<p class="cap">FIG. ${row.dataset.no} / ${row.querySelector('.row-name').textContent.toUpperCase()}</p>`;
      preview.classList.add('is-on');
    });
    row.addEventListener('pointermove', (ev) => {
      tx = ev.clientX;
      ty = ev.clientY;
      if (!rafOn) {
        rafOn = true;
        requestAnimationFrame(lerpLoop);
      }
    });
    row.addEventListener('pointerleave', () => preview.classList.remove('is-on'));
  }
  // Click always toggles the inline drawer (the accessible, touch-first path)
  line.addEventListener('click', () => {
    const open = !drawer.hidden;
    drawer.hidden = open;
    line.setAttribute('aria-expanded', String(!open));
  });
}

// Cadence toggle drives the visible price
const note = document.querySelector('[data-cadence-note]');
const priceEl = document.querySelector('[data-price]');
const btnPrice = document.querySelector('[data-btn-price]');
for (const radio of document.querySelectorAll('input[name="cadence"]')) {
  radio.addEventListener('change', () => {
    const standing = radio.value === 'standing' && radio.checked;
    note.hidden = !standing;
    priceEl.textContent = standing ? '$61' : '$68';
    btnPrice.textContent = standing ? '$61 / 12 wk' : '$68';
  });
}

// Sticky mobile buy bar: appears when the buy box leaves, unpins at the footer
const buybar = document.querySelector('[data-buybar]');
const buybox = document.querySelector('[data-buybox]');
const colophon = document.querySelector('.colophon');
let boxGone = false, footerNear = false;
buybar.hidden = false;
new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.target === buybox) boxGone = !e.isIntersecting && e.boundingClientRect.top < 0;
    if (e.target === colophon) footerNear = e.isIntersecting;
  }
  buybar.classList.toggle('is-on', boxGone && !footerNear);
}).observe(buybox);
new IntersectionObserver((entries) => {
  for (const e of entries) footerNear = e.isIntersecting;
  buybar.classList.toggle('is-on', boxGone && !footerNear);
}).observe(colophon);

// Cart action: honest demo behavior, counts up the nav indicator
let cart = 0;
for (const btn of document.querySelectorAll('[data-addcart]')) {
  btn.addEventListener('click', () => {
    cart += 1;
    const navCart = document.querySelector('.nav-links a[href="#buy"]');
    if (navCart) navCart.textContent = `CART / ${cart}`;
  });
}
