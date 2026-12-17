/* Főoldali kezelésválasztó kérdőív. A kérdések a src/_data/quiz.json fájlból jönnek
   (a #quiz elem data-quiz attribútumában), az eredménykártyák már benne vannak az oldalban. */
(function () {
  'use strict';
  var root = document.getElementById('quiz');
  if (!root) return;
  var data;
  try { data = JSON.parse(root.getAttribute('data-quiz')); } catch (e) { return; }
  if (!data || !data.questions || !data.questions[data.start]) return;

  var stage = root.querySelector('.quiz__stage');
  var stepEl = root.querySelector('.quiz__step');
  var backBtn = root.querySelector('.quiz__back');
  var qEl = root.querySelector('.quiz__q');
  var optsEl = root.querySelector('.quiz__opts');
  var results = Array.prototype.slice.call(root.querySelectorAll('.quiz__result'));
  var path = [];          // a megválaszolt kérdések kulcsai
  var started = false;

  var hideResults = function () { results.forEach(function (r) { r.hidden = true; }); };

  var ask = function (key, focus) {
    var q = data.questions[key];
    hideResults();
    stage.hidden = false;
    stepEl.textContent = (path.length + 1) + '. kérdés';
    backBtn.hidden = path.length === 0;
    qEl.textContent = q.text;
    optsEl.textContent = '';
    q.options.forEach(function (o) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz__opt';
      b.textContent = o.label;
      b.addEventListener('click', function () {
        started = true;
        path.push(key);
        if (o.next && data.questions[o.next]) ask(o.next, true);
        else show(o);
      });
      optsEl.appendChild(b);
    });
    stage.dataset.key = key;
    if (focus) qEl.focus({ preventScroll: true });
  };

  var show = function (o) {
    var card = null;
    results.forEach(function (r) { if (r.getAttribute('data-result') === o.result) card = r; });
    if (!card) { window.location.href = '/' + o.result + '/'; return; }
    stage.hidden = true;
    hideResults();
    var title = card.querySelector('.quiz__title');
    var lead = card.querySelector('.quiz__lead');
    var facts = card.querySelector('.quiz__facts');
    if (!title.dataset.base) { title.dataset.base = title.textContent; lead.dataset.base = lead.textContent; }
    title.textContent = title.dataset.base;
    lead.textContent = lead.dataset.base;
    if (facts) facts.hidden = false;
    Array.prototype.forEach.call(card.querySelectorAll('.quiz__pick'), function (p) {
      var mine = String(o.menu) === p.getAttribute('data-menu');
      p.hidden = !mine;
      // focus: az eredmény a kiemelt kezelésről szóljon, ne az egész oldalról
      if (mine && o.focus) {
        title.textContent = p.getAttribute('data-name');
        lead.textContent = p.getAttribute('data-text');
        if (facts) facts.hidden = true;
        p.hidden = true;
      }
    });
    card.hidden = false;
    card.querySelector('.quiz__title').focus({ preventScroll: true });
    var top = root.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight * 0.6) root.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  backBtn.addEventListener('click', function () {
    var prev = path.pop();
    ask(prev || data.start, true);
  });
  results.forEach(function (r) {
    r.querySelector('.quiz__again').addEventListener('click', function () { path = []; ask(data.start, true); });
  });

  root.classList.add('quiz--on');
  ask(data.start, false);
})();
