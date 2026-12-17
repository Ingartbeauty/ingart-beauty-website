/* Főoldal nyitó telefonon: a nagy kép görgetésre áttűnik a szövegre.
   --p: 0 (csak kép + cím) … 1 (teljes szöveg a sötétített képen). Stílus: pages.css, "főoldal nyitó telefonon". */
(function () {
  'use strict';
  var hero = document.querySelector('.home .hero');
  if (!hero) return;
  var content = hero.querySelector('.hero__content');
  var slogan = hero.querySelector('.hero__slogan');
  var mq = window.matchMedia('(max-width: 700px)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var on = false, startTop = 0, ticking = false;

  var measure = function () {
    on = mq.matches && !reduce.matches;
    hero.classList.toggle('hero--fx', on);
    if (!on) { hero.style.removeProperty('--p'); hero.style.removeProperty('--shift'); document.body.classList.remove('hero-active'); return; }
    // mennyivel kell lejjebb tolni a szöveget, hogy induláskor csak a cím és a szlogen látsszon
    var rest = content.offsetHeight - (slogan.offsetTop + slogan.offsetHeight) - 30;
    startTop = Math.max(0, hero.getBoundingClientRect().top + window.scrollY - 64);
    hero.style.setProperty('--shift', Math.max(0, rest - startTop) + 'px');
    update();
  };
  var update = function () {
    ticking = false;
    if (!on) return;
    var dist = hero.offsetHeight - hero.querySelector('.hero__grid').offsetHeight;
    // az áttűnés a görgetés első 65%-án lezajlik, utána a kész szöveg még egy ideig a helyén marad
    var p = dist > 0 ? window.scrollY / (dist * 0.65) : 1;
    p = Math.min(1, Math.max(0, p));
    hero.style.setProperty('--p', p.toFixed(3));
    document.body.classList.toggle('hero-active', window.scrollY < startTop + dist);
  };
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
})();
