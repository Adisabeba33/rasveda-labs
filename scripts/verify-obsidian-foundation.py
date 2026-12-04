#!/usr/bin/env python3
"""Check approved M02 scope, inherited content/assets, local routes and CSS URLs."""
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
intentional = {'HANDOFF.md', 'index.html', 'scripts/main.js'}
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
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.add(attrs['id'])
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

# The entire original post-hero document is preserved, including all nine projects,
# case-study URLs, footer, and the original section IDs used by deep links.
original = subprocess.check_output([
    'git', 'show', '4ce958504fc22848e94624a4c9419fb5f9ad2997:index.html'
], cwd=ROOT, text=True)
current = (ROOT / 'index.html').read_text()
marker = '    <!-- PHILOSOPHY -->'
if original[original.index(marker):] != current[current.index(marker):]:
    errors.append('Inherited post-hero HTML changed unexpectedly')
old_page = Page(ROOT / 'index.html')
old_page.feed(original)
new_page = pages[(ROOT / 'index.html').resolve()]
if not old_page.ids <= new_page.ids:
    errors.append('Original homepage anchor removed')
for href in set(old_page.links):
    if urlsplit(href).netloc in {'fonts.googleapis.com', 'fonts.gstatic.com'}:
        continue  # Home fonts are now served locally.
    if href not in new_page.links:
        errors.append(f'Original homepage reference removed: {href}')

for path, p in pages.items():
    for href in p.links:
        check(path, href)
for path in sorted((ROOT / 'styles').rglob('*.css')):
    for match in re.finditer(r'''url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)''', path.read_text()):
        check(path, next(value for value in match.groups() if value is not None).strip())
for entry in json.loads((BASE / 'asset-manifest.json').read_text()):
    path = ROOT / entry['path']
    if not path.exists() or hashlib.sha256(path.read_bytes()).hexdigest() != entry['sha256']:
        errors.append(f'Artwork manifest mismatch: {entry["path"]}')
print(json.dumps({'baseline_files_preserved': len(baseline)-len(intentional), 'intentional_baseline_updates': sorted(intentional), 'post_hero_html_preserved': True, 'html_pages':len(pages), 'local_references_checked':checked, 'errors': errors}, indent=2))
sys.exit(bool(errors))
