/* Képnagyítás lapozással: a .work elemre kattintva (vagy Enterrel) nagyban megnyílik a kép,
   a nyilakkal, a billentyűzet ← → gombjaival vagy húzással lehet a többi képre lapozni. */
(function () {
  'use strict';
  var box = document.getElementById('lightbox');
  if (!box || typeof box.showModal !== 'function') return;
  var bigImg = box.querySelector('img');
  var cap = box.querySelector('p');
  var count = box.querySelector('.lightbox__count');
  var prevBtn = box.querySelector('.lightbox__nav--prev');
  var nextBtn = box.querySelector('.lightbox__nav--next');
  var list = [];
  var idx = 0;

  var fullSrc = function (el) {
    var img = el.querySelector('img');
    return img.getAttribute('data-full') || img.src;
  };
  var show = function (i) {
    idx = (i + list.length) % list.length;
    var el = list[idx];
    bigImg.src = fullSrc(el);
    bigImg.alt = el.querySelector('img').alt;
    cap.textContent = el.getAttribute('data-title') || '';
    var meta = document.createElement('span');
    meta.textContent = el.getAttribute('data-meta') || '';
    cap.appendChild(meta);
    var many = list.length > 1;
    prevBtn.hidden = nextBtn.hidden = !many;
    if (count) count.textContent = many ? (idx + 1) + ' / ' + list.length : '';
    if (many) { new Image().src = fullSrc(list[(idx + 1) % list.length]); }
  };
  var open = function (el) {
    // Csak az éppen látható képek között lapozunk, ugyanabban a galériában (szűrés után is jó).
    var group = el.parentElement;
    // data-lightbox-all: a rejtett (work--more) képek is lapozhatók.
    var all = group.hasAttribute('data-lightbox-all');
    list = Array.prototype.filter.call(group.querySelectorAll('.work'), function (w) { return !w.hidden && (all || w.offsetParent !== null); });
    if (list.indexOf(el) < 0) list = [el];
    show(list.indexOf(el));
    if (!box.open) box.showModal();
  };
  Array.prototype.forEach.call(document.querySelectorAll('.work'), function (el) {
    el.setAttribute('tabindex', '0');
    el.addEventListener('click', function () { open(el); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(el); }
    });
  });
  // Oldalsó (nyitó) kép: az oldal első galériáját nyitja meg; ha nincs galéria, magát a képet.
  Array.prototype.forEach.call(document.querySelectorAll('[data-gallery-open]'), function (el) {
    var go = function () {
      var first = document.querySelector('.strip .work, .member-works .work, .works-grid .work');
      open(first || el);
    };
    el.addEventListener('click', go);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    });
  });
  prevBtn.addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  nextBtn.addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  box.addEventListener('keydown', function (e) {
    if (list.length < 2) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
  });
  // Húzás (érintőképernyő)
  var startX = null, startY = null;
  box.addEventListener('touchstart', function (e) {
    if (e.touches.length === 1) { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }
  }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (startX === null || list.length < 2) return;
    var dx = e.changedTouches[0].clientX - startX, dy = e.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) show(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lightbox__close')) box.close();
  });
})();

/* Lapozható képsáv (.strip): a nyilak egy "oldalnyit" görgetnek, a széleken eltűnnek. */
(function () {
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('[data-strip]'), function (strip) {
    var sec = strip.closest('section') || document;
    var prev = sec.querySelector('[data-strip-prev]');
    var next = sec.querySelector('[data-strip-next]');
    if (!prev || !next) return;
    var step = function (dir) {
      strip.scrollBy({ left: dir * Math.max(240, strip.clientWidth * 0.8), behavior: 'smooth' });
    };
    var sync = function () {
      prev.disabled = strip.scrollLeft < 8;
      next.disabled = strip.scrollLeft + strip.clientWidth > strip.scrollWidth - 8;
    };
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    strip.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
  });
})();
