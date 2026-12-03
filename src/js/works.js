/* Munkáink oldal: szűrés szakember és terület szerint, keresés, nagyítás.
   A szűrők az URL-ben is megjelennek (pl. /munkaink/?szakember=niki&terulet=szemoldok),
   így más oldalakról közvetlenül egy szűrt nézetre lehet hivatkozni. */
(function () {
  'use strict';
  var grid = document.getElementById('works-grid');
  if (!grid) return;

  var items = Array.prototype.slice.call(grid.querySelectorAll('.work'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-group]'));
  var input = document.getElementById('works-q');
  var countEl = document.getElementById('works-count');
  var emptyEl = document.getElementById('works-empty');
  var resetBtn = document.getElementById('works-reset');
  var state = { szakember: '', terulet: '', q: '' };

  // ékezet nélküli összehasonlítás: "szemoldok" megtalálja a "szemöldök"-öt is
  var norm = function (s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  };
  items.forEach(function (el) { el._text = norm(el.getAttribute('data-text')); });

  var matches = function (el, st) {
    if (st.szakember && el.getAttribute('data-artist') !== st.szakember) return false;
    if (st.terulet && (' ' + el.getAttribute('data-cats') + ' ').indexOf(' ' + st.terulet + ' ') === -1) return false;
    if (st.q) {
      var words = norm(st.q).split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (el._text.indexOf(words[i]) === -1) return false;
    }
    return true;
  };

  var render = function (push) {
    var shown = 0;
    items.forEach(function (el) {
      var ok = matches(el, state);
      el.hidden = !ok;
      if (ok) shown++;
    });
    emptyEl.hidden = shown !== 0;
    countEl.textContent = shown + ' munka';

    // darabszám a gombokon: mennyi találat lenne, ha arra váltanál
    chips.forEach(function (chip) {
      var g = chip.getAttribute('data-group');
      var v = chip.getAttribute('data-value');
      chip.classList.toggle('is-active', state[g] === v);
      chip.setAttribute('aria-pressed', state[g] === v ? 'true' : 'false');
      var probe = { szakember: state.szakember, terulet: state.terulet, q: state.q };
      probe[g] = v;
      var n = items.filter(function (el) { return matches(el, probe); }).length;
      var small = chip.querySelector('small');
      if (!small) { small = document.createElement('small'); chip.appendChild(small); }
      small.textContent = n;
    });

    if (push && window.history && history.replaceState) {
      var p = new URLSearchParams();
      if (state.szakember) p.set('szakember', state.szakember);
      if (state.terulet) p.set('terulet', state.terulet);
      if (state.q) p.set('q', state.q);
      var qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    }
  };

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      state[chip.getAttribute('data-group')] = chip.getAttribute('data-value');
      render(true);
    });
  });
  var t;
  input.addEventListener('input', function () {
    clearTimeout(t);
    t = setTimeout(function () { state.q = input.value.trim(); render(true); }, 120);
  });
  resetBtn.addEventListener('click', function () {
    state = { szakember: '', terulet: '', q: '' };
    input.value = '';
    render(true);
  });

  // kezdőállapot az URL-ből
  try {
    var params = new URLSearchParams(location.search);
    var valid = function (group, v) {
      return chips.some(function (c) { return c.getAttribute('data-group') === group && c.getAttribute('data-value') === v; });
    };
    var a = params.get('szakember') || '';
    var c = params.get('terulet') || '';
    if (valid('szakember', a)) state.szakember = a;
    if (valid('terulet', c)) state.terulet = c;
    state.q = (params.get('q') || '').slice(0, 60);
    input.value = state.q;
  } catch (e) { /* régi böngésző: marad az "összes" nézet */ }
  render(false);

  // nagyítás
  var box = document.getElementById('lightbox');
  if (box && typeof box.showModal === 'function') {
    var bigImg = box.querySelector('img');
    var cap = box.querySelector('p');
    var open = function (el) {
      var img = el.querySelector('img');
      bigImg.src = img.src;
      bigImg.alt = img.alt;
      cap.textContent = el.getAttribute('data-title');
      var meta = document.createElement('span');
      meta.textContent = el.getAttribute('data-meta');
      cap.appendChild(meta);
      box.showModal();
    };
    items.forEach(function (el) {
      el.addEventListener('click', function () { open(el); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(el); } });
    });
    box.addEventListener('click', function (e) { if (e.target === box || e.target.classList.contains('lightbox__close')) box.close(); });
  }
})();
