/* Shared behaviour: nav, scroll reveal, analytics, segment memory, config-driven links. */
(function () {
  var C = window.AP || {};
  var params = new URLSearchParams(location.search);

  // --- analytics (Hotjar; internal devices excluded with ?internal=1) ---
  var internal = false;
  try {
    if (params.get('internal') === '1') localStorage.setItem('ap_internal', '1');
    if (params.get('internal') === '0') localStorage.removeItem('ap_internal');
    internal = localStorage.getItem('ap_internal') === '1';
  } catch (e) {}
  if (C.HOTJAR_ID && !internal) {
    (function (h, o, t, j, a, r) { h.hj = h.hj || function () { (h.hj.q = h.hj.q || []).push(arguments); };
      h._hjSettings = { hjid: C.HOTJAR_ID, hjsv: 6 }; a = o.getElementsByTagName('head')[0];
      r = o.createElement('script'); r.async = 1; r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv; a.appendChild(r);
    })(window, document, 'https://static.hotjar.com/c/hotjar-', '.js?sv=');
  }
  window.apTrack = function (name) { try { if (window.hj) window.hj('event', name); } catch (e) {} };
  var page = (document.body.getAttribute('data-page') || 'page');
  var src = (params.get('utm_medium') || (document.referrer ? 'referral' : 'direct')).toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 30) || 'direct';
  window.apTrack(page + '_src_' + src);

  // --- config-driven links ---
  if (C.INSTAGRAM) {
    document.querySelectorAll('[data-ig]').forEach(function (a) { a.href = 'https://www.instagram.com/' + C.INSTAGRAM + '/'; });
    document.querySelectorAll('[data-ig-dm]').forEach(function (a) { a.href = 'https://ig.me/m/' + C.INSTAGRAM; });
  }
  if (C.SUBSCRIBE_URL) document.querySelectorAll('[data-subscribe]').forEach(function (a) { a.href = C.SUBSCRIBE_URL; });
  if (C.PAYHIP_URL && C.PAYHIP_URL.indexOf('REPLACE') === -1) document.querySelectorAll('[data-buy-program]').forEach(function (a) { a.href = C.PAYHIP_URL; });
  if (C.CONTACT_EMAIL) document.querySelectorAll('[data-mail]').forEach(function (a) { a.href = 'mailto:' + C.CONTACT_EMAIL; a.textContent = C.CONTACT_EMAIL; });

  // --- mobile nav ---
  var btn = document.querySelector('.menu-btn'), nav = document.querySelector('.top nav');
  if (btn && nav) btn.addEventListener('click', function () { var open = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', open); });

  // --- scroll reveal ---
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && els.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
    setTimeout(function () { els.forEach(function (el) { el.classList.add('in'); }); }, 1200); // never leave content hidden
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  // --- "who are you" segment, remembered across pages ---
  window.apSegment = {
    get: function () { try { return params.get('for') || localStorage.getItem('ap_segment') || 'player'; } catch (e) { return 'player'; } },
    set: function (v) { try { localStorage.setItem('ap_segment', v); } catch (e) {} document.dispatchEvent(new CustomEvent('ap:segment', { detail: v })); }
  };
  document.querySelectorAll('.seg').forEach(function (seg) {
    var cur = window.apSegment.get();
    seg.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.seg === cur);
      b.addEventListener('click', function () {
        seg.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true'); window.apSegment.set(b.dataset.seg); window.apTrack('segment_' + b.dataset.seg);
      });
    });
  });

  // --- hero word flip ---
  var flip = document.querySelector('.flip');
  if (flip && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var words = (flip.getAttribute('data-words') || '').split('|').filter(Boolean), i = 0;
    if (words.length > 1) setInterval(function () { i = (i + 1) % words.length; flip.innerHTML = '<span>' + words[i] + '</span>'; }, 2200);
  }

  // --- autoplaying demo videos only when visible (saves data) ---
  var vids = document.querySelectorAll('video[data-lazy]');
  if ('IntersectionObserver' in window && vids.length) {
    var vo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { var v = e.target; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; v.play().catch(function () {}); } else { v.pause(); } });
    }, { threshold: 0.4 });
    vids.forEach(function (v) { vo.observe(v); });
  }
})();
