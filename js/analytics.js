/**
 * Google Analytics (GA4) for dfwasocialbuzz.com.
 * One file for every page: change the ID or the click rules here only.
 * Runs on the live domain only, so Vercel previews never add visits.
 */
(function () {
  'use strict';

  var MEASUREMENT_ID = 'G-FVT13202FM';
  var LIVE_HOSTS = ['dfwasocialbuzz.com', 'www.dfwasocialbuzz.com'];

  if (LIVE_HOSTS.indexOf(location.hostname) === -1) return;
  if (window.__dfwaAnalytics) return;
  window.__dfwaAnalytics = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
  document.head.appendChild(s);

  function city() {
    var m = location.pathname.match(/^\/(arlington|dallas|fort-?worth)(\/|$)/);
    return m ? m[1].replace('fortworth', 'fort-worth') : 'network';
  }

  function clean(text) {
    return (text || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  }

  function send(name, text, url) {
    window.gtag('event', name, {
      link_text: clean(text),
      link_url: url || '',
      city: city(),
      transport_type: 'beacon'
    });
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a, button');
    if (!el) return;

    var url = el.tagName === 'A' ? el.href : '';
    var text = clean(el.textContent);

    // Article cards: report the headline, not "Read Issue".
    var card = el.closest('.issue-card');
    if (card && url) {
      var h = card.querySelector('h2, h3, h4');
      return send('article_card_click', h ? h.textContent : text, url);
    }

    // Submit buttons are counted by the submit listener below.
    if (el.tagName === 'BUTTON' && el.form) return;

    if (/subscribe|newsletter/i.test(text) || /\/signup(\?|$)/.test(url)) return send('subscribe_click', text, url);
    if (/\/deals(\/|\?|$)/.test(url)) return send('deals_click', text, url);
    if (/\/(business|advertise)(\/|\?|$)/.test(url)) return send('get_featured_click', text, url);
  }, true);

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (/subscribe/i.test((f.id || '') + ' ' + (f.getAttribute('class') || ''))) {
      send('subscribe_submit', 'Subscribe form', location.href.split(/[?#]/)[0]);
    }
  }, true);
})();
