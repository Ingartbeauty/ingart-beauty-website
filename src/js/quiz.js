/* Főoldali kezelésválasztó kérdőív. A kérdések a src/_data/quiz.json fájlból jönnek
   (a #quiz elem data-quiz attribútumában), az eredménykártyák már benne vannak az oldalban. */
(function () {
  'use strict';
  var root = document.getElementById('quiz');
  if (!root) return;
  var data;
  try { data = JSON.parse(root.getAttribute('data-quiz')); } catch (e) { return; }
  if (!data || !data.questions || !data.questions[data.start]) return;

  var EN = document.documentElement.lang === 'en'; // angol oldal (/en/)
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
    stepEl.textContent = EN ? 'Question ' + (path.length + 1) : (path.length + 1) + '. kérdés';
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
    Array.prototype.forEach.call(card.querySelectorAll('.quiz__pick'), function (p) {
      p.hidden = String(o.menu) !== p.getAttribute('data-menu');
    });
    // also: második ajánlás (pl. a mikrotűs kezelés mellé Green Peel)
    var also = card.querySelector('.quiz__also');
    if (also) {
      also.textContent = '';
      also.hidden = true;
      var other = null;
      if (o.also) results.forEach(function (r) { if (r.getAttribute('data-result') === o.also.result) other = r; });
      if (other) {
        var name = other.querySelector('.quiz__title').textContent;
        var pick = other.querySelector('.quiz__pick[data-menu="' + o.also.menu + '"]');
        var strong = document.createElement('strong');
        strong.textContent = EN ? 'We also recommend: ' : 'Emellett ajánljuk: ';
        var link = document.createElement('a');
        var more = other.querySelector('.quiz__actions a'); // a kezelés oldala (nyelvenként más cím)
        link.href = more ? more.getAttribute('href') : '/' + o.also.result + '/';
        link.textContent = pick ? pick.getAttribute('data-name') : name;
        also.appendChild(strong);
        also.appendChild(link);
        if (pick) also.appendChild(document.createTextNode('. ' + pick.getAttribute('data-text')));
        also.hidden = false;
      }
    }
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
