/* Alpha Performance — language layer.
   One HTML per page, strings swapped at load from assets/i18n/<lang>.js (built from <lang>.strings.json).
   Include in <head> after config.js:  <script src="assets/i18n.js" data-base="./"></script>
   Order of preference: ?lang=xx  >  saved choice (localStorage ap:lang)  >  browser language  >  en.
   Exposes window.apI18n { lang, langs, t(key, vars), data(obj), set(lang), apply(root) } and window.apT = apI18n.t. */
(function () {
  var LANGS = [['en', 'English'], ['ko', '한국어'], ['de', 'Deutsch'], ['es', 'Español'], ['ja', '日本語'], ['zh', '中文']];   // to add a language: <lang>.strings.json + build.py, then list it here
  var me = document.currentScript, base = (me && me.getAttribute('data-base')) || './';
  var q = /[?&]lang=([a-z]{2})/.exec(location.search), saved = null;
  try { saved = localStorage.getItem('ap:lang'); } catch (e) {}
  var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  var lang = (q && q[1]) || saved || nav;
  if (!LANGS.some(function (l) { return l[0] === lang; })) lang = 'en';
  if (q && q[1] === lang) { try { localStorage.setItem('ap:lang', lang); } catch (e) {} }
  var root = document.documentElement;
  root.lang = lang;
  if (lang !== 'en') {
    root.className += ' i18n-wait';                              // body hidden until strings are swapped (see site.css)
    document.write('<script src="' + base + 'assets/i18n/' + lang + '.js"><\/script>');
    setTimeout(function () { root.className = root.className.replace(' i18n-wait', ''); }, 1500); // never leave the page blank
  }
  function dict() { return (window.AP_I18N && window.AP_I18N[lang]) || null; }
  function t(key, vars) {
    var d = dict(), s = (d && d[key]) || key;
    if (vars) for (var k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }
  function norm(html) { return html.replace(/\s+/g, ' ').replace(/(\s[a-z-]+)=""/g, '$1').trim(); }
  var ATTRS = ['alt', 'title', 'placeholder', 'aria-label'];
  function apply(scope) {
    var d = dict(); if (!d) return;
    scope = scope || document;
    if (scope === document) {
      if (d[document.title]) document.title = d[document.title];
      var metas = document.querySelectorAll('meta[name="description"],meta[property^="og:"]');
      for (var i = 0; i < metas.length; i++) { var c = metas[i].getAttribute('content'); if (c && d[c]) metas[i].setAttribute('content', d[c]); }
    }
    var el = scope === document ? document.body : scope;
    walk(el, d);
  }
  function walk(el, d) {
    if (!el || el.nodeType !== 1 || /^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName)) return;
    for (var a = 0; a < ATTRS.length; a++) { var v = el.getAttribute(ATTRS[a]); if (v && d[v]) el.setAttribute(ATTRS[a], d[v]); }
    if (el.children.length) {
      var key = norm(el.innerHTML);
      if (d[key]) { el.innerHTML = d[key]; return; }
      for (var c = el.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 1) walk(c, d); else if (c.nodeType === 3) textNode(c, d);
      }
    } else {
      var k2 = norm(el.innerHTML);
      if (d[k2]) { el.innerHTML = d[k2]; return; }
      for (var c2 = el.firstChild; c2; c2 = c2.nextSibling) if (c2.nodeType === 3) textNode(c2, d);
    }
  }
  function textNode(n, d) {
    var raw = n.nodeValue, key = raw.replace(/\s+/g, ' ').trim();
    if (key && d[key]) n.nodeValue = raw.replace(/\S[\s\S]*\S|\S/, function () { return d[key]; });   // keep the surrounding whitespace
  }
  function data(obj) {                                            // translate every string inside a JSON object (products, stories)
    var d = dict(); if (!d) return obj;
    return (function rec(o) {
      if (typeof o === 'string') return d[o] || o;
      if (Array.isArray(o)) return o.map(rec);
      if (o && typeof o === 'object') { var out = {}; for (var k in o) out[k] = rec(o[k]); return out; }
      return o;
    })(obj);
  }
  function set(l) { try { localStorage.setItem('ap:lang', l); } catch (e) {} var u = new URL(location.href); u.searchParams.delete('lang'); location.href = u.toString(); }
  function switcher() {                                           // fills every [data-lang-switch] with the other languages
    var boxes = document.querySelectorAll('[data-lang-switch]');
    for (var i = 0; i < boxes.length; i++) {
      var b = boxes[i]; b.innerHTML = '';
      LANGS.forEach(function (l) {
        var a = document.createElement('button'); a.type = 'button'; a.textContent = l[0].toUpperCase(); a.title = l[1]; a.setAttribute('aria-label', l[1]);
        if (l[0] === lang) { a.className = 'on'; a.setAttribute('aria-current', 'true'); } else a.addEventListener('click', function () { set(l[0]); });
        b.appendChild(a);
      });
    }
  }
  window.apI18n = { lang: lang, langs: LANGS, t: t, data: data, set: set, apply: apply };
  window.apT = t;
  document.addEventListener('DOMContentLoaded', function () {
    apply(document); switcher();
    root.className = root.className.replace(' i18n-wait', '');
  });
})();
