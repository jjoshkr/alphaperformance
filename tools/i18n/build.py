#!/usr/bin/env python3
"""Build site/assets/i18n/<lang>.js from <lang>.strings.json and report untranslated strings.

Usage: python3 tools/i18n/build.py            # build all languages
       python3 tools/i18n/build.py --check ko # list English strings in the HTML/JSON with no ko entry
"""
import json, re, sys, glob, os, html
ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'site')
I18N = os.path.join(ROOT, 'assets', 'i18n')
PAGES = ['index.html', 'programs/index.html', 'shop/index.html', 'shop/item/index.html', 'lab/index.html', 'about/index.html', 'guides/index.html', 'guides/item/index.html', 'guides/gate0/index.html', 'start/index.html']
INLINE = 'b|strong|em|i|a|span|small|br|code|u|q'

def build():
    for f in glob.glob(os.path.join(I18N, '*.strings.json')):
        lang = os.path.basename(f).split('.')[0]
        d = json.load(open(f, encoding='utf-8'))
        js = ('/* %s dictionary. Generated from %s.strings.json by tools/i18n/build.py; edit the JSON, not this file. */\n'
              'window.AP_I18N=window.AP_I18N||{};window.AP_I18N.%s=%s;\n') % (lang, lang, lang, json.dumps(d, ensure_ascii=False, separators=(',', ':')))
        open(os.path.join(I18N, lang + '.js'), 'w', encoding='utf-8').write(js)
        print('built', lang, len(d), 'strings')

def strings():
    out = set()
    for p in PAGES:
        s = open(os.path.join(ROOT, p), encoding='utf-8').read()
        s = re.sub(r'<script.*?</script>', '', s, flags=re.S); s = re.sub(r'<style.*?</style>', '', s, flags=re.S)
        for m in re.finditer(r'(?:title|alt|placeholder|aria-label|content)="([^"]{3,})"', s):
            if re.search('[A-Za-z]{3}', m.group(1)) and not m.group(1).startswith('http') and m.group(1) not in ('website',): out.add(m.group(1))
        body = html.unescape(re.sub(r"<[^>]+>", "\n", s))
        for t in body.split('\n'):
            t = re.sub(r'\s+', ' ', t).strip()
            if t and re.search('[A-Za-z]', t): out.add(t)
    def walk(o):
        if isinstance(o, dict):
            for k, v in o.items():
                if k.startswith('_') or k in ('id', 'image', 'video', 'buy_url', 'image_credit_url', 'coach_note_en', 'cover', 'date', 'tag', 'href', 'kind', 'status', 'buy', 'page', 'page', 'pick', 'also', 'items', 'segment', 'category', 'price', 'icon'): continue
                walk(v)
        elif isinstance(o, list):
            for x in o: walk(x)
        elif isinstance(o, str) and re.search('[A-Za-z]{3}', o): out.add(o)
    for jf in ('products.json', 'guides.json', 'latest.json'):
        d = json.load(open(os.path.join(ROOT, 'assets', jf), encoding='utf-8'))
        walk({k: v for k, v in d.items() if not k.startswith('_')})
    return out

if __name__ == '__main__':
    if '--check' in sys.argv:
        lang = sys.argv[sys.argv.index('--check') + 1]
        d = json.load(open(os.path.join(I18N, lang + '.strings.json'), encoding='utf-8'))
        covered = ' || '.join(re.sub(r'<[^>]+>', ' ', k) for k in d)
        miss = [s for s in strings() if s not in d and s not in covered]
        for s in sorted(miss, key=len): print(repr(s))
        print(len(miss), 'missing for', lang)
    else:
        build()
