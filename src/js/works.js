/* Munkáink oldal: kategóriák (sminktetoválás, tetováláseltávolítás, szempilla lifting, szemöldök styling,
   arckezelések), a sminktetoválásnál terület, szakember és „gyógyult eredmények” szűrő, keresés.
   A szűrők az URL-ben is megjelennek (pl. /munkaink/?szakember=niki&terulet=szemoldok),
   így más oldalakról közvetlenül egy szűrt nézetre lehet hivatkozni. */
(function () {
  'use strict';
  // Munkáink főoldal: a régi szűrős linkek (?kategoria=, ?terulet=, ?szakember=) a megfelelő aloldalra visznek.
  var hub = document.querySelector('[data-works-hub]');
  if (hub) {
    try {
      var map = JSON.parse(hub.getAttribute('data-works-hub'));
      var hp = new URLSearchParams(location.search);
      var hk = hp.get('kategoria') || '';
      var ht = hp.get('terulet') || '';
      if (ht === 'eltavolitas' || ht === 'lifting') { hk = ht; hp.delete('terulet'); }
      if (!hk && (ht || hp.get('szakember') || hp.get('gyogyult') || hp.get('q'))) hk = 'pmu';
      if (map[hk]) { hp.delete('kategoria'); var hq = hp.toString(); location.replace(map[hk] + (hq ? '?' + hq : '')); }
    } catch (e) { /* marad a főoldal */ }
    return;
  }
  var grid = document.getElementById('works-grid');
  if (!grid) return;

  var EN = document.documentElement.lang === 'en'; // angol oldal (/en/)
  var items = Array.prototype.slice.call(grid.querySelectorAll('.work'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-group]'));
  var rows = Array.prototype.slice.call(document.querySelectorAll('.works-bar__row[data-for]'));
  var input = document.getElementById('works-q');
  var countEl = document.getElementById('works-count');
  var emptyEl = document.getElementById('works-empty');
  var emptyTitle = document.getElementById('works-empty-title');
  var resetBtn = document.getElementById('works-reset');
  var DEFAULT = grid.getAttribute('data-kat') || 'pmu'; // az aloldal kategóriája
  var fresh = function () { return { kategoria: DEFAULT, szakember: '', terulet: '', gyogyult: '', q: '' }; };
  var state = fresh();

  // ékezet nélküli összehasonlítás: "szemoldok" megtalálja a "szemöldök"-öt is
  var norm = function (s) {
    return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  };
  items.forEach(function (el) { el._text = norm(el.getAttribute('data-text')); });

  // melyik szűrő melyik kategóriában él
  var uses = function (group, kat) {
    if (group === 'terulet' || group === 'gyogyult') return kat === 'pmu';
    if (group === 'szakember') return kat === 'pmu' || kat === 'arc';
    return true;
  };

  var matches = function (el, st) {
    if (el.getAttribute('data-kat') !== st.kategoria) return false;
    if (uses('szakember', st.kategoria) && st.szakember && el.getAttribute('data-artist') !== st.szakember) return false;
    if (uses('terulet', st.kategoria) && st.terulet && (' ' + el.getAttribute('data-cats') + ' ').indexOf(' ' + st.terulet + ' ') === -1) return false;
    if (uses('gyogyult', st.kategoria) && st.gyogyult && el.getAttribute('data-healed') !== '1') return false;
    if (st.q) {
      var words = norm(st.q).split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (el._text.indexOf(words[i]) === -1) return false;
    }
    return true;
  };

  var copy = function (st) {
    return { kategoria: st.kategoria, szakember: st.szakember, terulet: st.terulet, gyogyult: st.gyogyult, q: st.q };
  };

  var render = function (push) {
    var shown = 0;
    var inKat = 0;
    items.forEach(function (el) {
      var ok = matches(el, state);
      el.hidden = !ok;
      if (ok) shown++;
      if (el.getAttribute('data-kat') === state.kategoria) inKat++;
    });
    emptyEl.hidden = shown !== 0;
    if (emptyTitle) emptyTitle.textContent = inKat === 0 ? (EN ? 'Images for this category are coming soon' : 'Ehhez a kategóriához a képek feltöltés alatt vannak') : (EN ? 'No images uploaded for this filter yet' : 'Ehhez a szűréshez még nincs feltöltött kép');
    resetBtn.hidden = !state.szakember && !state.terulet && !state.gyogyult && !state.q;
    countEl.textContent = inKat === 0 ? '' : shown + (EN ? (shown === 1 ? ' image' : ' images') : ' kép');

    rows.forEach(function (row) {
      row.hidden = (' ' + row.getAttribute('data-for') + ' ').indexOf(' ' + state.kategoria + ' ') === -1;
    });

    // darabszám a gombokon: mennyi találat lenne, ha arra váltanál
    chips.forEach(function (chip) {
      var g = chip.getAttribute('data-group');
      var v = chip.getAttribute('data-value');
      var toggle = chip.hasAttribute('data-toggle');
      var active = state[g] === v;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      var probe = copy(state);
      probe[g] = v;
      if (g === 'kategoria') { probe.szakember = ''; probe.terulet = ''; probe.gyogyult = ''; probe.q = ''; }
      var n = items.filter(function (el) { return matches(el, probe); }).length;
      var small = chip.querySelector('small');
      if (!small) { small = document.createElement('small'); chip.appendChild(small); }
      small.textContent = n;
      if (toggle) chip.title = active ? (EN ? 'Click again to show all images' : 'Kattints újra az összes kép mutatásához') : '';
    });

    if (push && window.history && history.replaceState) {
      var p = new URLSearchParams();
      if (state.kategoria !== DEFAULT) p.set('kategoria', state.kategoria);
      if (uses('szakember', state.kategoria) && state.szakember) p.set('szakember', state.szakember);
      if (uses('terulet', state.kategoria) && state.terulet) p.set('terulet', state.terulet);
      if (uses('gyogyult', state.kategoria) && state.gyogyult) p.set('gyogyult', '1');
      if (state.q) p.set('q', state.q);
      var qs = p.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    }
  };

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var g = chip.getAttribute('data-group');
      var v = chip.getAttribute('data-value');
      if (chip.hasAttribute('data-toggle')) state[g] = state[g] === v ? '' : v;
      else state[g] = v;
      if (g === 'kategoria') { state.szakember = ''; state.terulet = ''; state.gyogyult = ''; }
      render(true);
    });
  });
  var t;
  if (input) input.addEventListener('input', function () {
    clearTimeout(t);
    t = setTimeout(function () { state.q = input.value.trim(); render(true); }, 120);
  });
  resetBtn.addEventListener('click', function () {
    state = fresh();
    if (input) input.value = '';
    render(true);
  });

  // kezdőállapot az URL-ből (a régi ?terulet=eltavolitas és ?terulet=lifting linkek is működnek)
  try {
    var params = new URLSearchParams(location.search);
    var valid = function (group, v) {
      return chips.some(function (c) { return c.getAttribute('data-group') === group && c.getAttribute('data-value') === v; });
    };
    var a = params.get('szakember') || '';
    var c = params.get('terulet') || '';
    if (valid('szakember', a)) state.szakember = a;
    if (valid('terulet', c)) state.terulet = c;
    if (params.get('gyogyult') === '1') state.gyogyult = '1';
    state.q = (params.get('q') || '').slice(0, 60);
    if (input) input.value = state.q; else state.q = '';
  } catch (e) { /* régi böngésző: marad a sminktetoválás nézet */ }
  render(false);

})();
