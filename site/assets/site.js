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
  // --- Korean seller information (shown only when the registration number exists) ---
  var B = C.BIZ || {};
  if (B.REG_NO) {
    var legal = document.querySelector('footer .legal');
    if (legal && !document.getElementById('biz')) {
      var parts = [['상호 · Business name', B.NAME], ['대표 · Owner', B.OWNER], ['사업자등록번호 · Business registration no.', B.REG_NO], ['통신판매업신고 · E-commerce registration', B.ECOM_NO], ['주소 · Address', B.ADDRESS], ['이메일 · Email', C.CONTACT_EMAIL], ['전화 · Phone', B.PHONE]]
        .filter(function (p) { return p[1]; }).map(function (p) { return '<span class="biz-i"><b>' + p[0] + '</b> ' + p[1] + '</span>'; });
      var el = document.createElement('p'); el.className = 'legal biz'; el.id = 'biz'; el.innerHTML = parts.join('');
      legal.parentNode.insertBefore(el, legal.nextSibling);
    }
  }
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
  var apStory = window.apStory = {
    /* Optional gate chart. r.gates = {"0":{t10,t30,hl,hr}, "21":{...}, "42":{...}} (seconds / metres, numbers only).
       Lower is better for t10/t30, higher for hops. Renders nothing unless at least two gates have the same test. */
    chart: function (r) {
      var g=r.gates; if(!g) return '';
      var TESTS=[['t10',T('First 3 Steps · 10 m'),'s',true],['t30','30 m','s',true],['hl',T('Hop · left'),'m',false],['hr',T('Hop · right'),'m',false]];
      var keys=Object.keys(g).sort(function(a,b){return a-b;}), out='';
      TESTS.forEach(function(t){
        var vals=keys.map(function(k){ var v=g[k]&&g[k][t[0]]; return typeof v==='number'?v:null; }); if(vals.filter(function(v){return v!=null;}).length<2) return;
        var nums=vals.filter(function(v){return v!=null;}), best=t[3]?Math.min.apply(null,nums):Math.max.apply(null,nums), max=Math.max.apply(null,nums);
        out+='<div><h4>'+esc(t[1])+'</h4><div class="bars">'+keys.map(function(k,i){ var v=vals[i]; if(v==null) return ''; var pct=t[3]?best/v*100:v/max*100; return '<div class="bar'+(v===best&&i>0?' on':'')+'" style="--v:'+pct.toFixed(0)+'%"><i></i><b>'+v.toFixed(2)+' '+t[2]+'</b><span>Gate '+esc(k)+'</span></div>'; }).join('')+'</div></div>';
      });
      return out?'<div class="gates">'+out+'</div>':'';
    },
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
      el.innerHTML=who+ppr+apStory.chart(r)+q+src; return el;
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
    if (on) { UI.closeDrawers(); var tt = document.querySelector('.toast.show'); if (tt) { tt.classList.remove('show'); tt.style.pointerEvents = ''; } }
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
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('show'); toastEl.style.pointerEvents = ''; }, ms || 2600);   // hidden toast must not swallow taps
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
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !document.querySelector('dialog[open]')) UI.closeDrawers(); });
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

/* ===== v4.4 Gear flow: Ask-the-coach modal, My Kit drawer (mounted on every page) ===== */
(function () {
  var T = function (k, v) { return window.apT ? window.apT(k, v) : k; };
  var base = (function () { var s = document.querySelector('script[src$="i18n.js"]'); return (s && s.getAttribute('data-base')) || './'; })();
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dm() { var C = window.AP || {}; return C.INSTAGRAM ? 'https://ig.me/m/' + String(C.INSTAGRAM).replace(/^@/, '') : '#'; }
  var productsP = null;
  function products() { return productsP || (productsP = fetch(base + 'assets/products.json').then(function (r) { return r.json(); }).then(function (d) { return window.apI18n ? window.apI18n.data(d) : d; })); }
  function buyUrl(p) { if (!p.buy_url || p.buy_url.indexOf('REPLACE') !== -1) return null; var u = new URL(p.buy_url); if (!u.searchParams.has('utm_source')) { u.searchParams.set('utm_source', 'alphaperformance'); u.searchParams.set('utm_medium', 'kit'); u.searchParams.set('utm_campaign', p.id); } return u.toString(); }
  function fix(u) { return (u || '').replace(/^\.\.\//, base); }

  // Ask the coach: apUI.ask({about, text}) -> temp dialog with a copyable DM template
  window.apUI = window.apUI || {};
  window.apUI.ask = function (o) {
    o = o || {};
    var seg = window.apSegment ? window.apSegment.get() : 'player';
    var txt = o.text || T('Hi Coach, about the {name}: I am a {who}. What I want to fix: ___ . Where I am stuck: ___ .', { name: o.about || T('gear'), who: seg === 'pro' ? T('coach') : T('player') });
    var d = document.createElement('dialog'); d.className = 'modal'; d.dataset.temp = '1';
    d.innerHTML = '<div class="modal-head"><h3>' + T('Ask the coach') + '</h3><button class="x" data-close aria-label="' + T('Close') + '">×</button></div>'
      + '<div class="modal-body"><p>' + T('Copy the message, open the DM and paste it. Fill the blanks; the more specific, the better the answer.') + '</p>'
      + '<textarea class="ask-text" rows="6" spellcheck="false">' + esc(txt) + '</textarea>'
      + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><button class="btn small" type="button" data-copy>' + T('Copy message') + '</button><a class="btn ghost small" href="' + dm() + '" target="_blank" rel="noopener">' + T('Open Instagram DM') + '</a></div></div>';
    document.body.appendChild(d);
    d.querySelector('[data-copy]').addEventListener('click', function () { var ta = d.querySelector('textarea'); ta.select(); try { navigator.clipboard.writeText(ta.value); } catch (e) { document.execCommand('copy'); } this.textContent = T('Copied'); window.apTrack('ask_copy_' + (o.id || 'kit')); });
    window.apUI.open(d); return d;
  };
  document.addEventListener('click', function (e) { var t = e.target.closest('[data-ask]'); if (t) { e.preventDefault(); window.apUI.ask({ about: t.dataset.ask, id: t.dataset.askId }); } });

  // My Kit drawer
  var KD = window.apKitDrawer = {};
  function mount() {
    if (document.getElementById('kit')) return;
    var a = document.createElement('aside'); a.className = 'drawer'; a.id = 'kit'; a.setAttribute('aria-hidden', 'true'); a.setAttribute('aria-label', 'My Kit');
    a.innerHTML = '<div class="drawer-head"><h3>My Kit <span class="pill-n" data-kit-count>0</span></h3><button class="x" data-close aria-label="' + T('Close') + '">×</button></div>'
      + '<div class="drawer-body" id="kit-body"></div><div class="drawer-foot" id="kit-foot"></div>';
    document.body.appendChild(a);
    render();
  }
  function render() {
    var body = document.getElementById('kit-body'), foot = document.getElementById('kit-foot'); if (!body) return;
    var ids = window.apKit ? window.apKit.list() : [];
    if (!ids.length) {
      body.innerHTML = '<p class="note" style="margin:0"><b>' + T('Nothing in your kit yet.') + '</b> ' + T('Tap “Add to My Kit” on any piece of gear. The list stays on this device; checkout happens at the partner store, one item at a time.') + '</p>';
      foot.innerHTML = '<a class="btn" href="' + base + 'shop/">' + T('See the gear') + '</a>'; return;
    }
    body.innerHTML = '<div class="skel text"></div><div class="skel text short"></div>';
    products().then(function (d) {
      var list = ids.map(function (id) { return d.products.find(function (p) { return p.id === id; }); }).filter(Boolean);
      var cur = null, sum = 0, allNum = true;
      body.innerHTML = '';
      list.forEach(function (p) {
        var job = (d.jobs || []).find(function (j) { return j.pick === p.id || (j.also || []).indexOf(p.id) !== -1; });
        var m = /^([€$£])\s?(\d+(?:[.,]\d+)?)/.exec(p.price || ''); if (m) { cur = m[1]; sum += parseFloat(m[2].replace(',', '.')); } else allNum = false;
        var u = buyUrl(p);
        var row = document.createElement('div'); row.className = 'row';
        row.innerHTML = '<a class="th" href="' + base + 'shop/item/?id=' + p.id + '">' + (p.image ? '<img src="' + fix(p.image) + '" alt="">' : esc(p.name).slice(0, 2)) + '</a>'
          + '<div><h4><a href="' + base + 'shop/item/?id=' + p.id + '" style="color:inherit;text-decoration:none">' + esc(p.name) + '</a></h4><p>' + (job ? esc(job.title) : esc(p.tagline || '')) + '</p>'
          + '<p style="margin-top:6px;display:flex;gap:12px">' + (u ? '<a href="' + u + '" target="_blank" rel="noopener sponsored" style="color:var(--volt)">' + T('Buy at partner store') + ' →</a>' : '<span>' + T('Coming soon') + '</span>') + '<button type="button" class="linkish" data-remove="' + p.id + '">' + T('Remove') + '</button></p></div>'
          + '<div class="pr">' + esc(p.price || '') + '</div>';
        body.appendChild(row);
      });
      if (allNum && list.length > 1) { var tot = document.createElement('p'); tot.className = 'kit-total'; tot.innerHTML = '<span>' + T('About {cur}{sum} for all {n}.', { cur: cur, sum: Math.ceil(sum), n: list.length }).trim() + '</span>'; body.appendChild(tot); }
      var note = document.createElement('p'); note.className = 'note'; note.style.marginTop = '16px';
      note.innerHTML = '<b>' + T('Checkout happens at the partner store.') + '</b> ' + T('Each item opens its own page there; the price is the same for you.');
      body.appendChild(note);
      var txt = T('Hi Coach, this is my kit: {list}. I am a {who}. Anything I should swap or skip?', { list: list.map(function (p) { return p.name; }).join(', '), who: (window.apSegment && window.apSegment.get() === 'pro') ? T('coach') : T('player') });
      foot.innerHTML = '<button class="btn" type="button" id="kit-ask">' + T('Ask the coach about this kit') + '</button><button class="linkish" type="button" id="kit-clear" style="margin:10px auto 0;display:block">' + T('Clear list') + '</button>';
      document.getElementById('kit-ask').addEventListener('click', function () { window.apUI.ask({ text: txt, id: 'kit' }); });
      document.getElementById('kit-clear').addEventListener('click', function () { window.apKit.clear(); });
      body.querySelectorAll('[data-remove]').forEach(function (b) { b.addEventListener('click', function () { window.apKit.remove(b.dataset.remove); }); });
    });
  }
  KD.render = render;
  document.addEventListener('ap:kit', render);
  document.addEventListener('DOMContentLoaded', mount);
})();
