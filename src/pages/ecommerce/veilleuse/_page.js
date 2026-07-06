/*
MOTION PLAN (02-MOTION budget, 05-noir-atelier signature)
entrance: "lamp up" vignette fade (900ms) then T02-flavored stagger: eyebrow, headline, deck, link, buy box (110ms steps)
scroll:   T10 role reveals (rules scaleX center-out, headings mask up, groups stagger) via ONE IntersectionObserver;
          T12 pinned accords (three states crossfade at --dur-slow); T14 ghost numeral drift at 0.85x
micro:    T21 sweep + T20 subtle magnet on primary buttons; variant/price live updates; qty stepper; T25 handled in CSS
signature: T31 ink spread from the add-to-cart click point; final section transitions palette; confirmation line arrives
reduced-motion: everything instant and lit; accords unpinned and stacked; ink spread becomes a class swap
no-JS:    all content visible; accords stacked; buy bar absent
*/

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Entrance: lamp up ---------- */
const hero = document.querySelector('.hero');
if (hero) requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-lit')));

/* ---------- One observer for [data-reveal] ---------- */
const revealables = document.querySelectorAll('[data-reveal]');
for (const group of document.querySelectorAll('[data-reveal="group"]')) {
  [...group.children].forEach((child, i) => child.style.setProperty('--reveal-index', i));
}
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

/* ---------- Nav velvet state ---------- */
const nav = document.querySelector('[data-nav]');
let navTicking = false;
addEventListener('scroll', () => {
  if (navTicking) return;
  navTicking = true;
  requestAnimationFrame(() => {
    nav?.classList.toggle('is-scrolled', scrollY > 40);
    navTicking = false;
  });
}, { passive: true });

/* ---------- T12 pinned accords ---------- */
const accords = document.querySelector('[data-accords]');
if (accords && !reduceMotion.matches) {
  const panels = accords.querySelectorAll('[data-accord]');
  const steps = accords.querySelectorAll('[data-accord-step]');
  const stepIo = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const i = entry.target.dataset.accordStep;
        panels.forEach((p) => p.classList.toggle('is-active', p.dataset.accord === i));
      }
    },
    { threshold: 0.6 }
  );
  steps.forEach((s) => stepIo.observe(s));
}

/* ---------- T14 ghost numeral drift (0.85x) ---------- */
const ghost = document.querySelector('[data-ghost]');
if (ghost && !reduceMotion.matches) {
  let ghostVisible = false;
  new IntersectionObserver((e) => (ghostVisible = e[0].isIntersecting), { rootMargin: '20%' }).observe(ghost);
  let lastY = -1;
  const drift = () => {
    if (ghostVisible && scrollY !== lastY) {
      lastY = scrollY;
      const rect = ghost.parentElement.getBoundingClientRect();
      ghost.style.transform = `translateY(${rect.top * 0.15}px)`;
    }
    requestAnimationFrame(drift);
  };
  requestAnimationFrame(drift);
}

/* ---------- Buy box state ---------- */
const state = { price: 148, qty: 1 };
const fmt = () => state.price * state.qty;
function paintPrice() {
  document.querySelectorAll('[data-price], [data-price-final], [data-buybar-price]').forEach((el) => (el.textContent = state.price));
  document.querySelectorAll('[data-cta-price]').forEach((el) => (el.textContent = fmt()));
  const math = document.querySelector('[data-unit-math]');
  if (math) math.textContent = state.price === 148 ? math.dataset.mathFlacon : math.dataset.mathRefill;
}
document.querySelectorAll('input[name="variant"]').forEach((input) => {
  input.addEventListener('change', () => {
    state.price = Number(input.dataset.priceValue);
    paintPrice();
  });
});
const qtyValue = document.querySelector('[data-qty-value]');
document.querySelector('[data-qty-dec]')?.addEventListener('click', () => {
  state.qty = Math.max(1, state.qty - 1);
  qtyValue.textContent = state.qty;
  paintPrice();
});
document.querySelector('[data-qty-inc]')?.addEventListener('click', () => {
  state.qty = Math.min(3, state.qty + 1);
  qtyValue.textContent = state.qty;
  paintPrice();
});

/* ---------- T20 subtle magnet on primary buttons (2px max, pointer only) ---------- */
if (matchMedia('(pointer: fine)').matches && !reduceMotion.matches) {
  document.querySelectorAll('.btn-primary').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 4;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 4;
      btn.querySelector('.btn-label').style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.querySelector('.btn-label').style.transform = '';
    });
  });
}

/* ---------- Signature: T31 ink spread on add-to-cart ---------- */
const finalSection = document.querySelector('[data-final]');
const inkEl = document.querySelector('[data-ink]');
const confirmation = document.querySelector('[data-confirmation]');
const cartCount = document.querySelector('[data-cart-count]');
let cart = 0;
function addToCart(e) {
  cart += state.qty;
  if (cartCount) cartCount.textContent = `(${cart})`;
  if (finalSection && inkEl) {
    const rect = finalSection.getBoundingClientRect();
    if (rect.top < innerHeight && rect.bottom > 0 && !reduceMotion.matches) {
      inkEl.style.left = `${e.clientX - rect.left}px`;
      inkEl.style.top = `${e.clientY - rect.top}px`;
      inkEl.classList.add('is-spreading');
    }
    finalSection.classList.add('is-inked');
  }
  if (confirmation) confirmation.hidden = false;
}
document.querySelectorAll('[data-add-to-cart]').forEach((btn) => btn.addEventListener('click', addToCart));

/* ---------- Sticky mobile buy bar (IO on the buy box, per ecommerce anatomy) ---------- */
const buybox = document.querySelector('[data-buybox]');
const buybar = document.querySelector('[data-buybar]');
if (buybox && buybar) {
  buybar.hidden = false;
  buybar.setAttribute('data-hidden', '');
  let pastBuybox = false;
  let beforeFooter = true;
  const paintBar = () => {
    if (pastBuybox && beforeFooter) buybar.removeAttribute('data-hidden');
    else buybar.setAttribute('data-hidden', '');
  };
  new IntersectionObserver((e) => { pastBuybox = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; paintBar(); }).observe(buybox);
  const footer = document.querySelector('.cta-final');
  if (footer) new IntersectionObserver((e) => { beforeFooter = !e[0].isIntersecting; paintBar(); }).observe(footer);
}
