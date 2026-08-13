// ==========================================================================
// MAJESTIC SMILES DENTAL — MAIN JS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item__q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');

      item.parentElement.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('is-open');
        other.querySelector('.faq-item__q').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---- Testimonial carousel ---- */
  const track = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  if (track && prevBtn && nextBtn) {
    const cards = track.children;
    let index = 0;

    const getPerView = () => window.innerWidth <= 760 ? 1 : 2;

    const update = () => {
      const perView = getPerView();
      const maxIndex = Math.max(0, cards.length - perView);
      index = Math.min(index, maxIndex);
      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
    };

    nextBtn.addEventListener('click', () => {
      const perView = getPerView();
      const maxIndex = Math.max(0, cards.length - perView);
      index = index >= maxIndex ? 0 : index + 1;
      update();
    });

    prevBtn.addEventListener('click', () => {
      const perView = getPerView();
      const maxIndex = Math.max(0, cards.length - perView);
      index = index <= 0 ? maxIndex : index - 1;
      update();
    });

    window.addEventListener('resize', update);
    update();
  }

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---- Highlight today in any hours list (footer + directions page) ---- */
  const today = new Date().getDay(); // 0 = Sunday
  document.querySelectorAll(`#footerHours li[data-day="${today}"], #hoursTable li[data-day="${today}"]`)
    .forEach(row => row.classList.add('is-today'));

  /* ---- Footer year ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
