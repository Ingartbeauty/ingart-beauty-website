/* Képnagyítás: minden .work elemre kattintva (vagy Enterrel) nagyban megnyílik a kép. */
(function () {
  'use strict';
  var box = document.getElementById('lightbox');
  if (!box || typeof box.showModal !== 'function') return;
  var bigImg = box.querySelector('img');
  var cap = box.querySelector('p');
  var open = function (el) {
    var img = el.querySelector('img');
    bigImg.src = img.getAttribute('data-full') || img.src;
    bigImg.alt = img.alt;
    cap.textContent = el.getAttribute('data-title') || '';
    var meta = document.createElement('span');
    meta.textContent = el.getAttribute('data-meta') || '';
    cap.appendChild(meta);
    box.showModal();
  };
  Array.prototype.forEach.call(document.querySelectorAll('.work'), function (el) {
    el.setAttribute('tabindex', '0');
    el.addEventListener('click', function () { open(el); });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(el); }
    });
  });
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.classList.contains('lightbox__close')) box.close();
  });
})();
