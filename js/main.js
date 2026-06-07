/* ============================================================
   LUMEN — interactions
   Vanilla JS, no dependencies. ~2kb.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Header: shrink + hide-on-scroll ---------------- */
  const header = document.querySelector('[data-header]');
  let lastY = window.scrollY;

  function onScroll() {
    const y = window.scrollY;
    if (!header) return;
    header.classList.toggle('is-scrolled', y > 24);
    // hide when scrolling down past the hero, reveal when scrolling up
    if (y > 600 && y > lastY) header.classList.add('is-hidden');
    else header.classList.remove('is-hidden');
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ------------------------------------ */
  const burger = document.querySelector('[data-burger]');
  const menu = document.querySelector('[data-menu]');

  function toggleMenu(force) {
    const open = force !== undefined ? force : !menu.classList.contains('is-open');
    burger.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
  }

  if (burger && menu) {
    burger.addEventListener('click', () => toggleMenu());
    menu.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => toggleMenu(false))
    );
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') toggleMenu(false);
    });
  }

  /* ---------- Scroll reveal (IntersectionObserver) ----------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    revealEls.forEach((el, i) => {
      // gentle stagger for siblings sharing a parent
      el.style.setProperty('--reveal-delay', (i % 4) * 0.08 + 's');
      io.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Animated stat counters ------------------------- */
  const counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          const dur = 1400;
          const start = performance.now();
          function tick(now) {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target % 1 ? (target * eased).toFixed(1) : Math.floor(target * eased);
            el.firstChild.textContent = val;
            if (p < 1) requestAnimationFrame(tick);
            else el.firstChild.textContent = target + (target % 1 ? '' : '');
          }
          requestAnimationFrame(tick);
          co.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => co.observe(c));
  }

  /* ---------- Current year in footer ------------------------- */
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
