/* Főoldal nyitó telefonon: görgetésre a nagy kép lágyan beleolvad a háttérbe, a szöveg ráúszik.
   A --hp változó (0–1) vezérli, a stílus a pages.css „főoldal nyitó telefonon” blokkjában van. */
(function () {
  var hero = document.querySelector('.home .hero');
  if (!hero) return;
  var img = hero.querySelector('.hero__image');
  if (!img) return;
  var phone = window.matchMedia('(max-width: 700px)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fixed = /[?&]hp=([0-9.]+)/.exec(location.search);
  if (fixed) { hero.style.setProperty('--hp', fixed[1]); return; }
  if (/[?&]nofx/.test(location.search)) return;
  var waiting = false;
  function update() {
    waiting = false;
    if (!phone.matches || calm.matches) { hero.style.removeProperty('--hp'); return; }
    var p = window.scrollY / ((img.offsetHeight || 1) * 0.85);
    p = Math.min(1, Math.max(0, p));
    p = p * p * (3 - 2 * p);
    hero.style.setProperty('--hp', p.toFixed(3));
  }
  function ask() { if (!waiting) { waiting = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  update();
})();
