/* INGART Beauty – small, dependency-free interactions */
(function () {
  'use strict';

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Sticky header shadow
  var header = document.getElementById('header');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    var fc = document.getElementById('float-cta');
    if (fc) fc.classList.toggle('is-visible', window.scrollY > 320);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    var closeNav = function () {
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeNav); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  }

  // Reveal on scroll (IntersectionObserver + a cheap scroll fallback so nothing stays hidden)
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (/[?&]nofx\b/.test(location.search)) {
    // ?nofx disables entrance animations (used for full-page screenshots / QA)
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    document.querySelectorAll('.stat__num[data-count]').forEach(function (c) { c.textContent = Number(c.getAttribute('data-count')).toLocaleString('hu-HU'); c.removeAttribute('data-count'); });
    revealEls = [];
  }
  var revealCheck = function () {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls = revealEls.filter(function (el) {
      var r = el.getBoundingClientRect();
      // anything at or above the reveal line (including content already scrolled past) becomes visible
      if (r.top < vh * 0.94) { el.classList.add('is-visible'); return false; }
      return true;
    });
  };
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
  }
  var ticking = false;
  var onRevealScroll = function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { revealCheck(); ticking = false; });
  };
  window.addEventListener('scroll', onRevealScroll, { passive: true });
  window.addEventListener('resize', onRevealScroll);
  revealCheck();
  // Safety net: after 2.5s anything still hidden above the fold is shown
  setTimeout(revealCheck, 2500);

  // Stat counters
  var counters = document.querySelectorAll('.stat__num[data-count]');
  var animateCount = function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var duration = 1600;
    var start = null;
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('hu-HU');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-count'); });
  }

  // FAQ: only one open at a time
  var faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) faqItems.forEach(function (o) { if (o !== item) o.removeAttribute('open'); });
    });
  });

  // Language toggle (EN version comes in a later round)
  document.querySelectorAll('.lang__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.textContent.trim() === 'EN') {
        btn.setAttribute('title', 'English version coming soon');
      }
    });
  });
})();
