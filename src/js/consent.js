/* Süti-hozzájárulás (saját, külső szolgáltatás nélkül).
   - A választás a böngészőben tárolódik (localStorage: "ingart-consent"), 12 hónapig érvényes.
   - Három választható kategória: stats (statisztika), marketing, external (külső tartalom, pl. Google-térkép).
   - A Google Analytics / Meta Pixel azonosítóját a src/_data/site.js-ben kell megadni (ga4Id, metaPixelId);
     a kódok csak hozzájárulás után töltődnek be.
   - A sütiablak újra megnyitható bármely [data-cookie-open] elemmel (lábléc: "Sütibeállítások"). */
(function () {
  'use strict';
  var KEY = 'ingart-consent', VERSION = 1, MAX_AGE = 365 * 24 * 3600 * 1000;
  var cfg = window.INGART_TRACK || {};
  var box = document.getElementById('cookie');
  var loaded = {};

  var read = function () {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && c.v === VERSION && Date.now() - c.ts < MAX_AGE) return c;
    } catch (e) {}
    return null;
  };
  var write = function (c) {
    c.v = VERSION; c.ts = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    return c;
  };
  var addScript = function (src) {
    var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s);
  };

  // Google Consent Mode v2: alapból minden elutasítva.
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });

  var loadEmbeds = function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-consent-embed]'), function (wrap) {
      var frame = wrap.querySelector('iframe[data-src]');
      if (!frame) return;
      frame.src = frame.getAttribute('data-src');
      frame.removeAttribute('data-src');
      frame.hidden = false;
      var ph = wrap.querySelector('.embed-ph');
      if (ph) ph.hidden = true;
    });
  };

  var apply = function (c) {
    window.gtag('consent', 'update', {
      analytics_storage: c.stats ? 'granted' : 'denied',
      ad_storage: c.marketing ? 'granted' : 'denied',
      ad_user_data: c.marketing ? 'granted' : 'denied',
      ad_personalization: c.marketing ? 'granted' : 'denied'
    });
    if (c.stats && cfg.ga4 && !loaded.ga) {
      loaded.ga = true;
      addScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4));
      window.gtag('js', new Date());
      window.gtag('config', cfg.ga4, { anonymize_ip: true });
    }
    if (c.marketing && cfg.pixel && !loaded.fb) {
      loaded.fb = true;
      var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!window._fbq) window._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      addScript('https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', cfg.pixel);
      window.fbq('track', 'PageView');
    }
    if (window.fbq && loaded.fb) window.fbq('consent', c.marketing ? 'grant' : 'revoke');
    if (c.external) loadEmbeds();
  };

  // Külső tartalom egyszeri betöltése gombbal (nem menti el a választást)
  Array.prototype.forEach.call(document.querySelectorAll('[data-embed-load]'), function (btn) {
    btn.addEventListener('click', loadEmbeds);
  });

  var current = read();
  if (current) apply(current);
  if (!box) return;

  var panel = box.querySelector('.cookie__panel');
  var inputs = {
    stats: box.querySelector('[name="stats"]'),
    marketing: box.querySelector('[name="marketing"]'),
    external: box.querySelector('[name="external"]')
  };
  var show = function (withPanel) {
    var c = read() || {};
    Object.keys(inputs).forEach(function (k) { if (inputs[k]) inputs[k].checked = !!c[k]; });
    panel.hidden = !withPanel;
    box.classList.toggle('is-settings', !!withPanel);
    box.hidden = false;
    document.body.classList.add('has-cookie');
  };
  var hide = function () { box.hidden = true; document.body.classList.remove('has-cookie'); };
  var save = function (c) { current = write(c); apply(current); hide(); };

  box.addEventListener('click', function (e) {
    var t = e.target.closest('[data-cookie]');
    if (!t) return;
    var a = t.getAttribute('data-cookie');
    if (a === 'accept') save({ stats: true, marketing: true, external: true });
    if (a === 'reject') save({ stats: false, marketing: false, external: false });
    if (a === 'settings') show(panel.hidden);
    if (a === 'save') save({ stats: inputs.stats.checked, marketing: inputs.marketing.checked, external: inputs.external.checked });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-cookie-open]'), function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); show(true); });
  });

  if (!current) show(false);
})();
