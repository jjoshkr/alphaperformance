/* Shared behaviour: nav, scroll reveal, analytics, segment memory, config-driven links. */
(function () {
  if (window.apI18n) window.apI18n.apply(document);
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
    if (C.FOLLOWERS) document.querySelectorAll('[data-followers]').forEach(function (n) { n.textContent = C.FOLLOWERS; if (C.FOLLOWERS_CHECKED) n.title = (window.apT?window.apT('Instagram followers, checked '):'Instagram followers, checked ') + C.FOLLOWERS_CHECKED; });
  }
  if (C.SUBSCRIBE_URL) document.querySelectorAll('[data-subscribe]').forEach(function (a) { a.href = C.SUBSCRIBE_URL; });
  if (C.PAYHIP_URL && C.PAYHIP_URL.indexOf('REPLACE') === -1) document.querySelectorAll('[data-buy-program]').forEach(function (a) { a.href = C.PAYHIP_URL; });
  if (C.CONTACT_EMAIL) document.querySelectorAll('[data-mail]').forEach(function (a) { a.href = 'mailto:' + C.CONTACT_EMAIL; if (!a.closest('footer')) a.textContent = C.CONTACT_EMAIL; });

  // --- mobile nav ---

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

// Story format (period · process · result). Real stories only; empty state explains the format.
(function(){
  function esc(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function dm(){ var C=window.AP||{}; return 'https://ig.me/m/'+(C.INSTAGRAM||''); }
  var T = function (k, v) { return window.apT ? window.apT(k, v) : k; };
  window.apStory = {
    card: function (r) {
      var el=document.createElement('article'); el.className='story';
      var who='<div class="who"><b>'+esc(r.name||'')+'</b>'+(r.role?'<span>'+esc(r.role)+'</span>':'')+(r.place?'<span>'+esc(r.place)+'</span>':'')+'</div>';
      var proc=Array.isArray(r.process)?'<ul>'+r.process.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>':'<p>'+esc(r.process||'')+'</p>';
      var ppr='<div class="ppr">'
        +'<div><h4>'+T('How long')+'</h4><p class="num">'+esc(r.period||'')+'</p>'+(r.start?'<p style="margin-top:6px">'+esc(r.start)+'</p>':'')+'</div>'
        +'<div><h4>'+T('What they did')+'</h4>'+proc+'</div>'
        +'<div><h4>'+T('What changed')+'</h4><p class="num">'+esc(r.result||'')+'</p></div></div>';
      var q=r.quote?'<q>'+esc(r.quote)+'</q>':'';
      var src='<div class="src">'+esc(r.source||T('Shared with permission'))+'</div>';
      el.innerHTML=who+ppr+q+src; return el;
    },
    empty: function (kind) {
      var el=document.createElement('div'); el.className='story-empty';
      var none = kind==='program' ? T('No Case Files yet.') : T('No reviews yet.');
      var ask = kind==='program'
        ? [T('How long did you run it, and your Gate 0 numbers (10 m, 30 m, hop)?'),T('What did the six weeks actually look like: sessions kept, skipped, repeated?'),T('Your Gate 42 numbers, and the one thing you noticed on the pitch.')]
        : [T('How long have you used it, and in which drills?'),T('What did you actually do with it, week to week?'),T('What changed: a number, a pain level, a habit?')];
      el.innerHTML='<p style="margin:0"><b style="color:var(--text)">'+none+'</b>'+T(' I only post real ones, and all of them read the same way: how long, what you did, what changed. No stars, no before/after photos.')+'</p>'
        +'<div class="fmt"><div><h4>'+T('How long')+'</h4><p>'+T('Weeks, dates, how often.')+'</p></div><div><h4>'+T('What they did')+'</h4><p>'+T('Sessions kept, skipped, repeated. The honest version.')+'</p></div><div><h4>'+T('What changed')+'</h4><p>'+T('A number where there is one. A sentence where there is not.')+'</p></div></div>'
        +'<div><p style="margin:0 0 6px;font-weight:600;color:var(--text)">'+T('Send yours: answer these three in a DM')+'</p><ol>'+ask.map(function(a){return '<li>'+esc(a)+'</li>';}).join('')+'</ol></div>'
        +'<div class="ask"><a class="btn small" href="'+dm()+'" target="_blank" rel="noopener">'+T('DM my three answers')+'</a><span style="font-size:13px;color:var(--mute)">'+T('Posted with your first name and city, only after you say yes.')+'</span></div>';
      return el;
    }
  };
})();

/* ===== v4.0 shared behaviour: tabs, modal, drawer, video modal, checklist memory, toast =====
   Markup contracts are documented next to each CSS block in site.css and in docs/playbooks/design-system.md. */
(function () {
  var UI = window.apUI = {};
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  var scrim;
  function getScrim() { if (!scrim) { scrim = document.createElement('div'); scrim.className = 'scrim'; document.body.appendChild(scrim); scrim.addEventListener('click', UI.closeDrawers); } return scrim; }

  // Tabs ----------------------------------------------------------------------------------
  UI.tabs = function (root) {
    $$('[role="tablist"]', root).forEach(function (list) {
      if (list.__ap) return; list.__ap = true;
      var tabs = $$('[role="tab"]', list);
      function show(tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab, p = document.getElementById(t.getAttribute('aria-controls'));
          t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (p) p.hidden = !on;
        });
        if (focus) tab.focus();
        if (tab.id && history.replaceState) history.replaceState(null, '', '#' + tab.id.replace(/^tab-/, ''));
      }
      tabs.forEach(function (t, i) {
        t.addEventListener('click', function () { show(t); });
        t.addEventListener('keydown', function (e) {
          var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
          if (j === null) return; e.preventDefault(); show(tabs[(j + tabs.length) % tabs.length], true);
        });
      });
      var want = location.hash && $('#tab-' + location.hash.slice(1), list);
      show(want || tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0]);
    });
  };
  UI.openTab = function (id) { var t = document.getElementById('tab-' + id); if (t) { t.click(); t.scrollIntoView({ block: 'nearest' }); } };

  // Modal (native <dialog>) ------------------------------------------------------------------
  UI.open = function (id) { var d = typeof id === 'string' ? document.getElementById(id) : id; if (!d) return; if (d.showModal) { if (!d.open) d.showModal(); } else d.setAttribute('open', ''); return d; };
  UI.close = function (d) { if (!d) return; if (d.close) d.close(); else d.removeAttribute('open'); var v = $('video', d); if (v) v.pause(); if (d.dataset.temp) d.remove(); };
  UI.video = function (src, title, wide) {
    var d = document.createElement('dialog'); d.className = 'modal video' + (wide ? ' wide' : ''); d.dataset.temp = '1';
    var yt = /youtu\.?be/.test(src) ? src.replace(/.*(?:v=|youtu\.be\/|shorts\/)([\w-]{6,})[^\s]*/, 'https://www.youtube.com/embed/$1?autoplay=1') : null;
    var ig = /instagram\.com\/(reel|p)\//.test(src);
    var body = yt ? '<iframe src="' + yt + '" allow="autoplay; fullscreen" allowfullscreen></iframe>'
      : ig ? '<div style="padding:40px 24px;text-align:center"><p style="color:var(--text-2)">' + (window.apT ? apT('This clip lives on Instagram.') : 'This clip lives on Instagram.') + '</p><a class="btn" target="_blank" rel="noopener" href="' + src + '">Instagram →</a></div>'
      : '<video src="' + src + '" controls autoplay playsinline></video>';
    d.innerHTML = '<div class="modal-head"><h3>' + (title || '') + '</h3><button class="x" data-close aria-label="Close">×</button></div><div class="modal-body">' + body + '</div>';
    document.body.appendChild(d); UI.open(d); return d;
  };

  // Drawer --------------------------------------------------------------------------------
  UI.drawer = function (id, open) {
    var d = typeof id === 'string' ? document.getElementById(id) : id; if (!d) return;
    var on = open === undefined ? !d.classList.contains('open') : open;
    if (on) UI.closeDrawers();
    d.classList.toggle('open', on); d.setAttribute('aria-hidden', !on);
    getScrim().classList.toggle('show', on); document.body.classList.toggle('locked', on);
    $$('[data-drawer="' + d.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', on); });
    if (on) { var f = $('[data-close]', d); if (f) f.focus(); }
    return d;
  };
  UI.closeDrawers = function () { $$('.drawer.open').forEach(function (d) { UI.drawer(d, false); }); };

  // Toast ---------------------------------------------------------------------------------
  var toastEl, toastT;
  UI.toast = function (html, ms) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.innerHTML = html; toastEl.style.pointerEvents = 'auto';
    requestAnimationFrame(function () { toastEl.classList.add('show'); });
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); }, ms || 2600);
  };

  // Checklist memory ----------------------------------------------------------------------
  UI.checklists = function (root) {
    $$('.check[data-check]', root).forEach(function (ul) {
      if (ul.__ap) return; ul.__ap = true;
      var key = 'ap:check:' + ul.dataset.check, saved = {};
      try { saved = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
      $$('input[type="checkbox"]', ul).forEach(function (c, i) {
        var id = c.value || i; c.checked = !!saved[id]; c.closest('li').classList.toggle('done', c.checked);
        c.addEventListener('change', function () {
          saved[id] = c.checked; c.closest('li').classList.toggle('done', c.checked);
          try { localStorage.setItem(key, JSON.stringify(saved)); } catch (e) {}
          ul.dispatchEvent(new CustomEvent('ap:check', { bubbles: true, detail: saved }));
        });
      });
    });
  };

  // Delegated openers / closers -----------------------------------------------------------
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-modal],[data-drawer],[data-video],[data-close],[data-tab]'); if (!t) return;
    if (t.hasAttribute('data-close')) { e.preventDefault(); var dlg = t.closest('dialog'); if (dlg) UI.close(dlg); else UI.closeDrawers(); return; }
    if (t.dataset.modal) { e.preventDefault(); UI.open(t.dataset.modal); }
    else if (t.dataset.drawer) { e.preventDefault(); UI.drawer(t.dataset.drawer); }
    else if (t.dataset.video) { e.preventDefault(); UI.video(t.dataset.video, t.dataset.title || t.getAttribute('aria-label') || '', t.dataset.wide != null); }
    else if (t.dataset.tab) { e.preventDefault(); UI.openTab(t.dataset.tab); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') UI.closeDrawers(); });
  // click on a dialog's backdrop closes it
  document.addEventListener('click', function (e) { if (e.target.tagName === 'DIALOG' && e.target.classList.contains('modal')) UI.close(e.target); });
  document.addEventListener('close', function (e) { if (e.target.tagName === 'DIALOG' && e.target.dataset.temp) e.target.remove(); }, true);

  UI.init = function (root) { UI.tabs(root); UI.checklists(root); };
  document.addEventListener('DOMContentLoaded', function () { UI.init(document); });
})();
(function () {
  var top = document.getElementById('top') || document.querySelector('.top'); if (!top) return;
  var last = -1;
  function onScroll() { var c = scrollY > 40; if (c !== last) { top.classList.toggle('compact', c); last = c; } }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();

/* ===== v4.3 My Kit: ids kept in localStorage; the drawer UI lives on the shop pages (apKitDrawer) ===== */
(function () {
  var KEY = 'ap:kit', ids = [];
  try { ids = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) {} document.dispatchEvent(new CustomEvent('ap:kit', { detail: ids.slice() })); paint(); }
  function paint() { document.querySelectorAll('[data-kit-count]').forEach(function (n) { n.textContent = ids.length; n.setAttribute('data-n', ids.length); }); }
  window.apKit = {
    list: function () { return ids.slice(); }, count: function () { return ids.length; },
    has: function (id) { return ids.indexOf(id) !== -1; },
    add: function (id) { if (ids.indexOf(id) === -1) { ids.push(id); save(); } return true; },
    remove: function (id) { var i = ids.indexOf(id); if (i !== -1) { ids.splice(i, 1); save(); } return false; },
    toggle: function (id) { return ids.indexOf(id) === -1 ? this.add(id) : this.remove(id); },
    clear: function () { ids = []; save(); }
  };
  document.addEventListener('DOMContentLoaded', paint);
})();
