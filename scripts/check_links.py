"""Contrôle du rendu Hugo et des médias servis depuis le dépôt."""
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from urllib.request import build_opener, HTTPRedirectHandler, Request
from urllib.error import HTTPError
import ipaddress
import socket
import os
import sys

ROOT = Path("public")
SITE = "https://www.f4egm.ovh/"
RAW = "https://raw.githubusercontent.com/Telectroboy/F4EGM/master/"
links = defaultdict(set)
anchors = {}
errors = set()


class Page(HTMLParser):
    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        if fields.get('id'):
            anchors[self.path].add(fields['id'])
        key = {'a': 'href', 'img': 'src', 'iframe': 'src', 'script': 'src', 'source': 'src'}.get(tag)
        if key and fields.get(key):
            url = urljoin(self.base, fields[key])
            if url.startswith(('https://', 'http://')):
                links[url].add(self.path)


for page in ROOT.rglob('*.html'):
    parser = Page()
    parser.path = page
    anchors[page] = set()
    parser.base = SITE + page.relative_to(ROOT).as_posix().removesuffix('index.html')
    parser.feed(page.read_text())
    parser.close()

external = defaultdict(set)
for url, pages in links.items():
    u = urlsplit(url)
    if url.startswith(RAW):
        path = Path(unquote(url[len(RAW):].split('#')[0].split('?')[0]))
    elif u.hostname in ('www.f4egm.ovh', 'f4egm.ovh'):
        path = ROOT / unquote(u.path.lstrip('/'))
        if path.is_dir():
            path /= 'index.html'
    else:
        external[url.split('#')[0]].update(pages)
        continue
    if not path.is_file() or (u.fragment and path in anchors and unquote(u.fragment) not in anchors[path]):
        errors.add(f'{min(pages)} → {url}')

print(f'{len(anchors)} pages, {len(links)} destinations, {len(errors)} erreurs locales')
for error in sorted(errors):
    print(error)
if '--external' not in sys.argv:
    sys.exit(bool(errors))


def check_target(url):
    u = urlsplit(url)
    if u.scheme not in ('http','https') or u.username or u.password or u.port not in (None, 80, 443):
        raise ValueError()
    for entry in socket.getaddrinfo(u.hostname, u.port or 443):
        if not ipaddress.ip_address(entry[4][0]).is_global:
            raise ValueError()


class Redirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        check_target(newurl)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def probe(url):
    try:
        check_target(url)
        req = Request(url, headers={'User-Agent':'F4EGM-link-check/1.0 (+https://www.f4egm.ovh/)'})
        with build_opener(Redirect()).open(req, timeout=9) as response:
            response.read(32)
        return
    except HTTPError as exc:
        return exc.code
    except (OSError, ValueError, UnicodeError):
        return 'à vérifier'


report = []
with ThreadPoolExecutor(5) as pool:
    for url, status in zip(external, pool.map(probe, external)):
        if not status:
            continue
        target = url.split('?')[0]
        line = f'{status} · {min(external[url])} → {target}'
        print(line)
        report.append(line)
        if status in (404, 410):
            errors.add(line)
if os.getenv('GITHUB_STEP_SUMMARY'):
    with open(os.environ['GITHUB_STEP_SUMMARY'], 'a') as summary:
        print('### Liens externes à examiner\nLes réponses 403 ou 429 peuvent signaler un filtrage automatique.\n', file=summary)
        for line in report:
            print('    '+line, file=summary)
sys.exit(bool(errors))
