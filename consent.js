/* PROOF — cookie consent (Google Consent Mode v2).
   Loaded synchronously in <head> BEFORE the GTM snippet on every page.
   - Default: all Google storage denied.
   - A saved choice (localStorage "proof_consent") is applied immediately.
   - First visit: shows a small bottom banner (Accept / Decline).
   - Any element with [data-cookie-settings] re-opens the banner. */
(function () {
  'use strict';
  var KEY = 'proof_consent';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  var GRANTED = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
  var DENIED = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}

  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });
  if (saved === 'granted') gtag('consent', 'update', GRANTED);

  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    gtag('consent', 'update', v === 'granted' ? GRANTED : DENIED);
  }

  var CSS = '#proof-cc{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:720px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;padding:16px 20px;background:rgba(24,24,24,.97);border:1px solid rgba(247,243,236,.2);color:#F4F1EC;font:300 13.5px/1.55 Manrope,system-ui,sans-serif;box-shadow:0 18px 50px -20px rgba(0,0,0,.7)}' +
    '#proof-cc p{flex:1 1 300px;margin:0;color:rgba(244,241,236,.82)}' +
    '#proof-cc a{color:#D6FF3F;text-decoration:underline;text-underline-offset:3px}' +
    '#proof-cc .cc-b{display:flex;gap:10px}' +
    '#proof-cc button{font:500 12px/1 "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;padding:12px 18px;cursor:pointer;border:1px solid rgba(247,243,236,.3);background:transparent;color:#F4F1EC}' +
    '#proof-cc button.cc-y{background:#D6FF3F;border-color:#D6FF3F;color:#111107}' +
    '#proof-cc button:focus-visible{outline:2px solid #D6FF3F;outline-offset:2px}';

  function show() {
    if (document.getElementById('proof-cc')) return;
    var st = document.createElement('style');
    st.id = 'proof-cc-css';
    st.textContent = CSS;
    document.head.appendChild(st);
    var box = document.createElement('div');
    box.id = 'proof-cc';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie consent');
    box.innerHTML = '<p>We use cookies to measure traffic and ad performance. You can accept or decline; the site works either way. <a href="/privacy/">Privacy Policy</a></p>' +
      '<div class="cc-b"><button type="button" class="cc-n">Decline</button><button type="button" class="cc-y">Accept</button></div>';
    document.body.appendChild(box);
    function close(v) {
      save(v);
      box.remove();
      var s = document.getElementById('proof-cc-css');
      if (s) s.remove();
    }
    box.querySelector('.cc-y').addEventListener('click', function () { close('granted'); });
    box.querySelector('.cc-n').addEventListener('click', function () { close('denied'); });
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-cookie-settings]') : null;
    if (!t) return;
    e.preventDefault();
    show();
  });

  function init() { if (!saved) show(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
