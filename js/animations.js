(function () {
  'use strict';

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  function setupMotion() {
    var observer;
    var counterObserver;
    var nav = document.querySelector('.site-nav');

    document.body.classList.add('motion-ready');

    function updateNavState() {
      if (nav) { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
    }
    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });

    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.8 });

    function animateCounter(element) {
      var target = Number(element.getAttribute('data-count'));
      var duration = 550;
      var start = null;
      if (!Number.isFinite(target) || element.getAttribute('data-counted') === 'true') { return; }
      element.setAttribute('data-counted', 'true');
      function tick(timestamp) {
        if (!start) { start = timestamp; }
        var progress = Math.min((timestamp - start) / duration, 1);
        element.textContent = Math.round(progress * target);
        if (progress < 1) { window.requestAnimationFrame(tick); }
      }
      window.requestAnimationFrame(tick);
    }

    function prepareElements() {
      var targets = document.querySelectorAll('.hero-intro, .hero-explore-link, .hero-carousel, .event-area, .registration-section, .admin-page, .event-card');
      var cards = document.querySelectorAll('.event-card');
      var counters = document.querySelectorAll('[data-count]');
      targets.forEach(function (element) {
        if (!element.classList.contains('reveal')) {
          element.classList.add('reveal');
          observer.observe(element);
        }
      });
      cards.forEach(function (card, index) { card.style.setProperty('--stagger', index % 6); });
      counters.forEach(function (counter) {
        if (Number.isFinite(Number(counter.getAttribute('data-count'))) && counter.getAttribute('data-counted') !== 'true') {
          counterObserver.observe(counter);
        }
      });
    }

    prepareElements();
    new MutationObserver(prepareElements).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-count'] });
  }

  if ('IntersectionObserver' in window) {
    document.addEventListener('DOMContentLoaded', setupMotion);
  }
})();
