'use strict';

// ===== Header scroll behavior =====
(function () {
  const header = document.querySelector('.site-header');
  const demoBanner = document.querySelector('.demo-banner');
  if (!header) return;

  function updateHeader() {
    const bannerH = demoBanner ? demoBanner.offsetHeight : 0;
    const scrolled = window.scrollY > 60;
    header.classList.toggle('scrolled', scrolled);
    header.style.top = scrolled ? '0' : `${bannerH}px`;
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();
})();

// ===== Hamburger menu =====
(function () {
  const btn = document.querySelector('.hamburger');
  const nav = document.querySelector('.mobile-nav');
  const links = document.querySelectorAll('.mobile-nav a');
  if (!btn || !nav) return;

  function toggle() {
    const open = btn.classList.toggle('open');
    nav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    btn.setAttribute('aria-expanded', open);
  }

  btn.addEventListener('click', toggle);
  links.forEach(a => a.addEventListener('click', () => {
    btn.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
    btn.setAttribute('aria-expanded', false);
  }));
})();

// ===== Scroll fade-in =====
(function () {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();

// ===== Google Form privacy checkbox =====
(function () {
  const checkbox = document.getElementById('privacy-agree');
  const gformWrap = document.getElementById('gform-wrap');
  if (!checkbox || !gformWrap) return;

  checkbox.addEventListener('change', function () {
    if (this.checked) {
      gformWrap.removeAttribute('hidden');
    } else {
      gformWrap.setAttribute('hidden', '');
    }
  });
})();

// ===== Smooth offset scroll for anchor links (compensate fixed header) =====
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerH = document.querySelector('.site-header')?.offsetHeight || 70;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
