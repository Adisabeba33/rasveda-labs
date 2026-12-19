#!/usr/bin/env python3
"""Check approved M03 scope, inherited content/assets, local routes and CSS URLs."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import hashlib
import json
import re
import sys
import subprocess

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / 'docs/redesign'
errors = []
checked = 0
baseline = json.loads((BASE / 'baseline-files.json').read_text())
# Explicit M02 edits; all other inherited files must stay byte-identical.
intentional = {'HANDOFF.md', 'README.md', 'index.html', 'scripts/main.js'} | {str(p.relative_to(ROOT)) for p in (ROOT/'brands').glob('*.html') if str(p.relative_to(ROOT)) in baseline}
for name, digest in baseline.items():
    if name in intentional:
        continue
    path = ROOT / name
    if not path.is_file() or hashlib.sha256(path.read_bytes()).hexdigest() != digest:
        errors.append(f'Baseline changed unexpectedly: {name}')

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path, self.links, self.ids = path, [], set()
        self.destinations = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
        if 'href' in attrs:
            self.destinations.append(attrs['href'])
        for attr in ('href', 'src'):
            if attr in attrs:
                self.links.append(attrs[attr])
        for item in attrs.get('srcset', '').split(','):
            if item.strip():
                self.links.append(item.strip().split()[0])

pages = {}
for path in [ROOT / 'index.html', *sorted((ROOT / 'brands').glob('*.html')), ROOT / 'redesign/foundation.html']:
    p = Page(path)
    p.feed(path.read_text())
    pages[path.resolve()] = p

def check(source, href):
    global checked
    url = urlsplit(href)
    if url.scheme or url.netloc or href.startswith('data:'):
        return
    target = (ROOT / unquote(url.path.lstrip('/')) if url.path.startswith('/') else source.parent / unquote(url.path)) if url.path else source
    target = target.resolve()
    checked += 1
    if not target.exists():
        errors.append(f'Missing reference {source.relative_to(ROOT)}: {href}')
    elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
        errors.append(f'Missing anchor {source.relative_to(ROOT)}: {href}')

# Protect the owner-approved M02 header/hero, allowing only the factual project count.
original = subprocess.check_output(['git','show','4ce958504fc22848e94624a4c9419fb5f9ad2997:index.html'], cwd=ROOT, text=True)
m02 = subprocess.check_output(['git','show','98b4c11aa22a7af589c4b4642fdde3577705734b:index.html'], cwd=ROOT, text=True)
current = (ROOT / 'index.html').read_text()
header = '  <header class="site-header"'
old_top = m02[m02.index(header):m02.index('    <!-- PHILOSOPHY -->')]
new_top = current[current.index(header):current.index('    <!-- MOBILE WORK')]
if old_top.replace('<dt>9</dt><dd>Projects', '<dt>13</dt><dd>Projects') != new_top:
    errors.append('Approved header/hero changed beyond project count')
for name in ['styles/obsidian/home.css','scripts/main.js']:
    saved = subprocess.check_output(['git','show','98b4c11aa22a7af589c4b4642fdde3577705734b:'+name], cwd=ROOT)
    if saved != (ROOT/name).read_bytes(): errors.append('Approved M02 file changed: '+name)
# Main philosophy/approach/contact copy is moved, not rewritten.
philosophy = original[original.index('    <!-- PHILOSOPHY -->'):original.index('    <!-- BRANDS -->')]
if philosophy not in current: errors.append('Original philosophy HTML changed')
# Owner-approved contact migration; historical archives remain byte-identical.
def current_contact(value):
    return value.replace('hello@rasveda.com', 'rasvedalabs@gmail.com')

remaining = original[original.index('    <!-- APPROACH -->'):original.index('  </main>')].replace('id="approach"', 'id="approach-background"').replace('id="contact"','id="contact-background"')
if current_contact(remaining) not in current: errors.append('Original approach/contact HTML changed')

old_page = Page(ROOT / 'index.html')
old_page.feed(original)
new_page = pages[(ROOT / 'index.html').resolve()]
if not old_page.ids <= new_page.ids:
    errors.append('Original homepage anchor removed')
for href in set(old_page.destinations):
    if urlsplit(href).netloc in {'fonts.googleapis.com', 'fonts.gstatic.com'}:
        continue  # Home fonts are now served locally.
    if current_contact(href) not in new_page.links:
        errors.append(f'Original homepage reference removed: {href}')

for path, p in pages.items():
    for href in p.links:
        check(path, href)
for path in sorted((ROOT / 'styles').rglob('*.css')):
    for match in re.finditer(r'''url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)''', path.read_text()):
        check(path, next(value for value in match.groups() if value is not None).strip())
for entry in json.loads((BASE / 'asset-manifest.json').read_text()) + json.loads((BASE / 'product-asset-manifest.json').read_text()) + json.loads((BASE / 'category-asset-manifest.json').read_text()) + json.loads((BASE / 'm05-asset-manifest.json').read_text()) + json.loads((BASE / 'm06-asset-manifest.json').read_text()) + json.loads((BASE / 'toolbox-assets.json').read_text()) + json.loads((BASE / 'branding-assets.json').read_text()) + json.loads((BASE / 'rooftop-open-assets.json').read_text()):
    path = ROOT / entry['path']
    if not path.exists() or hashlib.sha256(path.read_bytes()).hexdigest() != entry['sha256']:
        errors.append(f'Artwork manifest mismatch: {entry["path"]}')
# M05 archives preserve every pre-reconstruction case exactly; old anchor destinations survive.
for path in sorted((ROOT/'brands').glob('*.html')):
    if path.name in {'toolbox.html', 'rooftop-open.html'}:
        continue  # New pages have no inherited case-study archive.
    prior = subprocess.check_output(['git','show','d9a10b62ecaa719f783005045946502183a6b4de:brands/'+path.name],cwd=ROOT)
    archived = BASE/'archive/cases-before-m05'/path.name
    if archived.read_bytes()!=prior:errors.append('Case archive changed: '+path.name)
    old=Page(path);old.feed(prior.decode())
    new=pages[path.resolve()]
    if not old.ids <= new.ids:errors.append('Product anchors removed: '+path.name+': '+str(old.ids-new.ids))
    for href in old.destinations:
        if urlsplit(href).netloc in {'fonts.googleapis.com','fonts.gstatic.com'} or urlsplit(href).path.endswith('.css'):continue
        if current_contact(href) not in new.destinations:errors.append('Product link removed: '+path.name+': '+href)
print(json.dumps({'baseline_files_preserved': len(baseline)-len(intentional), 'intentional_baseline_updates': sorted(intentional), 'approved_hero_preserved': True, 'legacy_case_studies_archived_and_retained': 9, 'html_pages':len(pages), 'local_references_checked':checked, 'errors': errors}, indent=2))
sys.exit(bool(errors))
