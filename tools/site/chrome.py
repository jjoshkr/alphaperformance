#!/usr/bin/env python3
"""Regenerate the shared header, phone menu drawer and footer on every page in site/.
Run after editing the templates below:  python3 tools/site/chrome.py
Each page keeps its own CTA (data-cta) and legal line is unified."""
import re, os, sys
ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'site')
PAGES = {  # path: (base prefix, current nav key, header CTA href)
    'index.html': ('./', 'home', 'programs/#pricing'),
    'programs/index.html': ('../', 'program', '#pricing'),
    'shop/index.html': ('../', 'gear', '../programs/#pricing'),
    'shop/item/index.html': ('../../', 'gear', '../../programs/#pricing'),
    'lab/index.html': ('../', 'lab', '../programs/#pricing'),
    'about/index.html': ('../', 'coach', '../programs/#pricing'),
    'ui/index.html': ('../', 'ui', '../programs/#pricing'),
    'guides/index.html': ('../', 'guides', '../programs/#pricing'),
    'guides/item/index.html': ('../../', 'guides', '../../programs/#pricing'),
    'guides/gate0/index.html': ('../../', 'guides', '../../programs/#pricing'),
    'start/index.html': ('../', 'start', '../programs/#pricing'),
}
NAV = [('program', 'programs/', 'Program'), ('gear', 'shop/', 'Gear'), ('guides', 'guides/', 'Guides'), ('lab', 'lab/', 'Lab'), ('coach', 'about/', 'Coach')]

def links(base, cur, cls=''):
    out = []
    for key, href, label in NAV:
        a = ' aria-current="page"' if key == cur else ''
        out.append('<a href="%s%s"%s%s>%s</a>' % (base, href, a, cls, label))
    return out

def header(base, cur, cta):
    return '''<header class="top" id="top">
  <div class="wrap">
    <a class="brand" href="%(b)s"><i></i>Alpha Performance</a>
    <nav id="nav" aria-label="Pages">
      %(links)s
      <span class="lang" data-lang-switch></span>
      <a class="btn" href="%(cta)s">Get the program</a>
    </nav>
    <div class="top-tools">
      <a class="icon-btn" data-ig-dm href="#" target="_blank" rel="noopener" aria-label="DM on Instagram" title="DM on Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.8-.8L3 21l1.9-4.6A8.4 8.4 0 1 1 21 11.5z"/></svg></a>
      <button class="icon-btn kit" type="button" data-drawer="kit" aria-expanded="false" aria-controls="kit" aria-label="My Kit" title="My Kit"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l1 14H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg><span class="pill-n" data-kit-count>0</span></button>
      <button class="menu-btn" data-drawer="menu" aria-expanded="false" aria-controls="menu">Menu</button>
    </div>
  </div>
</header>
<aside class="drawer menu" id="menu" aria-hidden="true" aria-label="Menu">
  <div class="drawer-head"><a class="brand" href="%(b)s"><i></i>Alpha Performance</a><button class="x" data-close aria-label="Close">×</button></div>
  <div class="drawer-body">
    <nav class="menu-nav" aria-label="Pages">
      %(mlinks)s
    </nav>
    <div class="menu-meta">
      <span class="lang" data-lang-switch></span>
      <a data-ig href="#" target="_blank" rel="noopener">Instagram</a>
      <a data-ig-dm href="#" target="_blank" rel="noopener">Send a DM</a>
    </div>
  </div>
  <div class="drawer-foot"><a class="btn" href="%(cta)s">Get the program</a></div>
</aside>''' % dict(b=base, cta=cta, links='\n      '.join(links(base, cur)), mlinks='\n      '.join(links(base, cur)))

def footer(base):
    return '''<footer>
  <div class="wrap">
    <div class="bigbrand">Alpha Performance</div>
    <div class="cols">
      <div><h4>Coach Wonwoo</h4><p>Football speed, strength and return-to-play training. Dortmund, Germany.</p><span class="lang" data-lang-switch></span></div>
      <div><h4>Train</h4><p><a href="%(b)sprograms/">6-Week Speed Program</a></p><p><a href="%(b)sguides/">Return-to-Sprint guides</a></p><p><a href="%(b)sguides/gate0/">Gate 0 Test Sheet (free)</a></p><p><a href="%(b)slab/">The Lab</a></p></div>
      <div><h4>Pages</h4><p><a href="%(b)sshop/">Gear</a></p><p><a href="%(b)sabout/">Coach</a></p><p><a href="%(b)sprograms/#faq">FAQ</a></p></div>
      <div><h4>Contact</h4><p><a data-ig href="#" target="_blank" rel="noopener">Instagram</a></p><p><a data-ig-dm href="#" target="_blank" rel="noopener">Send a DM</a></p><p><a data-mail href="#">Email</a></p></div>
    </div>
    <p class="legal">Training education, not medical advice. If you are injured, get assessed by a physio or doctor first. Digital products are delivered instantly; all sales are final. Gear links go to a partner store that handles payment, shipping and returns, and may earn a commission. © 2026 Alpha Performance</p>
  </div>
</footer>''' % dict(b=base)

if __name__ == '__main__':
    for p, (base, cur, cta) in PAGES.items():
        f = os.path.join(ROOT, p)
        if not os.path.exists(f): continue
        s = open(f, encoding='utf-8').read()
        s2 = re.sub(r'<header class="top"[^>]*>(?:.*?</header>)?(\s*<aside class="drawer menu".*?</aside>)?', lambda m: header(base, cur, cta), s, count=1, flags=re.S)
        s2 = re.sub(r'<footer>.*?</footer>', lambda m: footer(base), s2, count=1, flags=re.S)
        if s2 != s: open(f, 'w', encoding='utf-8').write(s2); print('updated', p)
