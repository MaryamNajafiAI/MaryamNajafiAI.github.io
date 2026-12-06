#!/usr/bin/env python3
"""Quick SEO / accessibility audit of the built site (dist/). Prints counts so runs can be compared."""
import os, re, sys, json, html
from html.parser import HTMLParser

DIST = sys.argv[1] if len(sys.argv) > 1 else 'dist'

class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.meta = {}; self.title = ''; self.in_title = False; self.h1 = 0; self.lang = None
        self.links = []; self.ld = 0; self.in_ld = False; self.imgs_no_alt = 0; self.canonical = None; self.robots = ''
    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag == 'html': self.lang = a.get('lang')
        if tag == 'title': self.in_title = True
        if tag == 'h1': self.h1 += 1
        if tag == 'meta':
            k = a.get('name') or a.get('property')
            if k: self.meta[k] = a.get('content', '')
            if a.get('name') == 'robots': self.robots = a.get('content', '')
        if tag == 'link' and a.get('rel') == 'canonical': self.canonical = a.get('href')
        if tag == 'a' and a.get('href'): self.links.append(a['href'])
        if tag == 'script' and a.get('type') == 'application/ld+json': self.ld += 1
        if tag == 'img' and not a.get('alt'): self.imgs_no_alt += 1
    def handle_endtag(self, tag):
        if tag == 'title': self.in_title = False
    def handle_data(self, d):
        if self.in_title: self.title += d

pages = []
for root, _, files in os.walk(DIST):
    for f in files:
        if f.endswith('.html') and not f.startswith('google'):  # skip search-engine verification files
            pages.append(os.path.join(root, f))

issues = {k: [] for k in ['no_description', 'description_too_long(>160)', 'title_too_long(>65)', 'no_og_image_alt', 'h1_not_one', 'no_jsonld', 'img_without_alt', 'broken_internal_link', 'indexable_utility_page']}
for p in sorted(pages):
    rel = '/' + os.path.relpath(p, DIST).replace('index.html', '')
    s = open(p, encoding='utf-8').read()
    if 'http-equiv="refresh"' in s:  # redirect stubs
        continue
    x = P(); x.feed(s)
    d = x.meta.get('description', '')
    if not d: issues['no_description'].append(rel)
    elif len(d) > 160: issues['description_too_long(>160)'].append(f'{rel} ({len(d)})')
    if len(x.title.strip()) > 65: issues['title_too_long(>65)'].append(f'{rel} ({len(x.title.strip())})')
    if 'og:image:alt' not in x.meta: issues['no_og_image_alt'].append(rel)
    if x.h1 != 1: issues['h1_not_one'].append(f'{rel} ({x.h1})')
    if x.ld == 0: issues['no_jsonld'].append(rel)
    if x.imgs_no_alt: issues['img_without_alt'].append(rel)
    if rel in ('/thanks/', '/404.html') and 'noindex' not in x.robots: issues['indexable_utility_page'].append(rel)
    for h in x.links:
        if h.startswith('/') and not h.startswith('//'):
            path = h.split('#')[0].split('?')[0]
            if not path: continue
            target = os.path.join(DIST, path.lstrip('/'))
            if not (os.path.exists(target) or os.path.exists(os.path.join(target, 'index.html'))):
                issues['broken_internal_link'].append(f'{rel} -> {h}')

sm = ''
for f in os.listdir(DIST):
    if f.startswith('sitemap-') and f != 'sitemap-index.xml':
        sm += open(os.path.join(DIST, f)).read()
locs = re.findall(r'<loc>([^<]+)</loc>', sm)
bad_sm = [l for l in locs if re.search(r'/writing/(fa|en)/|/thanks/|/404', l)]

total = sum(len(v) for v in issues.values()) + len(bad_sm)
print(f'pages audited: {len(pages)}  (redirect stubs skipped)')
for k, v in issues.items():
    print(f'{k}: {len(v)}' + (f'  e.g. {v[:3]}' if v else ''))
print(f'sitemap URLs: {len(locs)}, of which redirects/utility: {len(bad_sm)}')
print(f'TOTAL ISSUES: {total}')
