/*
 * js/interactions.js — Menu hamburger (mobile/tablet), smooth scroll aux ancres.
 * Respecte prefers-reduced-motion pour la navigation fluide.
 */
(function () {
  'use strict';
  const prefersReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hamburger = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const closeMobile = () => mobileNav && mobileNav.classList.remove('open');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.toggle('open'));
    Array.from(mobileNav.querySelectorAll('a')).forEach(a => a.addEventListener('click', closeMobile));
  }

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReduce ? 'instant' : 'smooth', block: 'start' });
    });
  });
})();
