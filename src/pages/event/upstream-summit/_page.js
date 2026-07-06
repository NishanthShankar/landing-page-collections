/*
MOTION PLAN (02-MOTION budget, 13-brutalist-poster: nothing tweens)
entrance: none. First paint is the entrance; the page is simply there.
scroll:   steps(1) reveals: [data-reveal] sections flip visible at 20% via ONE IntersectionObserver;
          T18 sticky stack on the agenda panels (pure CSS position: sticky; incoming panel covers, no scale, no dim)
micro:    all hover/focus swaps are instant and live in CSS; no JS state theater
signature: The march: the single 36s marquee (CSS); JS only computes the live days-left figure in steps
states:   final CTA swaps to deadline_passed after Sep 12 (real date logic, no fake urgency)
reduced-motion: reveals always visible, marquee static, stack unstuck (CSS handles all three)
no-JS:    everything visible and readable; the days-left span keeps its server-rendered label
*/

/* ---------- Step reveals (present or absent) ---------- */
const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.2 }
);
document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

/* ---------- Live days-left, stepped (no ticking animation, one computation) ---------- */
for (const el of document.querySelectorAll('[data-deadline]')) {
  const deadline = new Date(`${el.dataset.deadlineDate}T23:59:59`);
  const days = Math.ceil((deadline - Date.now()) / 86400000);
  if (days > 1) el.textContent = `${days} DAYS LEFT TO APPLY.`;
  else if (days === 1) el.textContent = 'APPLICATIONS CLOSE TOMORROW.';
  else if (days === 0) el.textContent = 'APPLICATIONS CLOSE TODAY.';
  else {
    /* deadline_passed state: swap the final CTA per _content.json states */
    el.textContent = 'APPLICATIONS CLOSED SEP 12.';
    const cta = document.querySelector('[data-state="open"]');
    const note = document.querySelector('[data-state-note]');
    if (cta) {
      cta.textContent = 'APPLICATIONS CLOSED';
      cta.setAttribute('aria-disabled', 'true');
    }
    if (note) note.textContent = 'Early applications closed Sep 12. Released seats go to the waitlist in order.';
  }
}
