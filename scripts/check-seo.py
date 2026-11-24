#!/usr/bin/env python3
"""Read-only SEO checks against a running build. Usage: python3 scripts/check-seo.py [base-url]."""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from xml.etree import ElementTree

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3000").rstrip("/")
ROOT = Path(__file__).resolve().parents[1]
config = (ROOT / "clinic.config.ts").read_text()
ORIGIN = re.search(r'canonicalUrl: "([^"]+)"', config).group(1).rstrip("/")


def fetch(path, method="GET"):
    req = Request(BASE + path, method=method, headers={"User-Agent": "SEO-Local-Validation/1.0"})
    try:
        with urlopen(req, timeout=30) as response:
            return response.status, response.headers, response.read().decode("utf-8", errors="replace")
    except HTTPError as error:
        return error.code, error.headers, error.read().decode("utf-8", errors="replace")


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.meta = {}
        self.meta_values = {}
        self.canonicals = []
        self.links = []
        self.images = []
        self.schemas = []
        self.title = ""
        self.h1 = 0
        self.in_title = False
        self.schema = None
        self.feed(html)

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if tag == "title":
            self.in_title = True
        if tag == "h1":
            self.h1 += 1
        if tag == "meta":
            key = attrs.get("name", attrs.get("property"))
            self.meta[key] = attrs.get("content", "")
            self.meta_values.setdefault(key, []).append(attrs.get("content", ""))
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs.get("href"))
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "img":
            assert "alt" in attrs, "Image without an alt attribute"
            self.images.append(attrs.get("src", ""))
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.schema = ""

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "script" and self.schema is not None:
            self.schemas.append(json.loads(self.schema))
            self.schema = None

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.schema is not None:
            self.schema += data


def check_page(path, canonical_path=None):
    status, headers, html = fetch(path)
    assert status == 200, (path, status)
    page = Page(html)
    expected = ORIGIN + (canonical_path or path)
    normalize = lambda url: url.rstrip("/") if url in [ORIGIN, ORIGIN + "/"] else url
    assert [normalize(url) for url in page.canonicals] == [normalize(expected)], (path, page.canonicals, expected)
    assert page.title and page.meta.get("description"), f"Missing metadata: {path}"
    assert page.title.count("Satyabhama Dental Clinic") == 1, f"Repeated brand: {path}"
    assert page.h1 == 1, f"Expected one server-rendered h1: {path} ({page.h1})"
    for name in ["robots", "googlebot"]:
        assert all("noindex" not in value for value in page.meta_values.get(name, [])), f"Blocked public page: {path}"
    assert "noindex" not in headers.get("X-Robots-Tag", "")
    assert normalize(page.meta.get("og:url", "")) == normalize(expected), f"Wrong OG URL: {path}"
    for prefix in ["og", "twitter"]:
        assert page.meta.get(f"{prefix}:title") == page.title, f"Wrong social title: {path}"
        assert page.meta.get(f"{prefix}:description") == page.meta["description"]
        assert page.meta.get(f"{prefix}:image", "").startswith(ORIGIN + "/")
    assert page.schemas, f"Missing structured data: {path}"
    graph = next(schema["@graph"] for schema in page.schemas if "@graph" in schema)
    dentist = next(node for node in graph if node["@type"] == "Dentist")
    assert "/branding/" in dentist["logo"]
    assert len(dentist["openingHoursSpecification"]) == 10
    if path.startswith(("/treatments/", "/education/")):
        breadcrumb = next(schema for schema in page.schemas if schema.get("@type") == "BreadcrumbList")
        assert breadcrumb["itemListElement"][-1]["item"] == expected
        kind = "Article" if path.startswith("/education/") else "Service"
        entity = next(schema for schema in page.schemas if schema.get("@type") == kind)
        assert entity["url"] == expected
    return page


status, _, xml = fetch("/sitemap.xml")
assert status == 200
ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9", "i": "http://www.google.com/schemas/sitemap-image/1.1"}
root = ElementTree.fromstring(xml)
urls = [node.text for node in root.findall("s:url/s:loc", ns)]
assert len(urls) == len(set(urls)), "Duplicate sitemap URLs"
expected_paths = set()
for path in (ROOT / "src/app").rglob("page.tsx"):
    route = "/" + str(path.parent.relative_to(ROOT / "src/app"))
    if "[" not in route and route != "/admin":
        expected_paths.add("/" if route == "/." else route)
for section, prefix, next_section in [("services", "treatments", "facilities"), ("educationArticles", "education", "certificates")]:
    block = config.split(f"  {section}: [", 1)[1].split(f"  {next_section}: [", 1)[0]
    expected_paths.update(f"/{prefix}/{slug}" for slug in re.findall(r'slug: "([^"]+)"', block))
assert set(urls) == {ORIGIN + path for path in expected_paths}, "Sitemap does not match public routes"
assert not root.findall("s:url/s:lastmod", ns), "Unmaintained lastmod values"
status, _, robots = fetch("/robots.txt")
assert status == 200 and f"Sitemap: {ORIGIN}/sitemap.xml" in robots
assert "Disallow: /api/" in robots
assert "Disallow: /admin" not in robots, "Admin noindex must be crawlable"

titles, descriptions, links, images = set(), set(), set(), set()
for url in urls:
    path = urlsplit(url).path
    page = check_page(path)
    assert page.title not in titles, f"Duplicate title: {path}"
    assert page.meta["description"] not in descriptions, f"Duplicate description: {path}"
    titles.add(page.title)
    descriptions.add(page.meta["description"])
    links.update(urljoin(url, link) for link in page.links)
    images.update(page.images)
    print(f"PASS {path}")

for link in links:
    url = urlsplit(link)
    if url.netloc == urlsplit(ORIGIN).netloc:
        assert url.path in expected_paths or url.path == "/admin", f"Broken internal route: {link}"
for image in root.findall("s:url/i:image/i:loc", ns):
    assert (ROOT / "public" / urlsplit(image.text).path.lstrip("/")).is_file(), image.text

check_page("/book-appointment?service=Root%20Canal%20Treatment", "/book-appointment")
status, headers, html = fetch("/admin")
assert status == 200
admin = Page(html)
assert "noindex" in admin.meta["robots"] and "noindex" in admin.meta["googlebot"]
assert "noindex" in headers.get("X-Robots-Tag", "")
# Use a nonexistent reference and HEAD; do not retrieve patient data.
_, headers, _ = fetch("/api/appointments/seo-check-nonexistent", "HEAD")
assert "noindex" in headers.get("X-Robots-Tag", "")
for path in ["/treatments/seo-check-missing", "/education/seo-check-missing", "/seo-check-missing"]:
    status, _, html = fetch(path)
    assert status == 404, (path, status)
    assert any("noindex" in value for value in Page(html).meta_values.get("robots", [])), path

optimized = next((image for image in images if image.startswith("/_next/image?")), None)
assert optimized, "Responsive image optimization is disabled"
req = Request(BASE + optimized, headers={"Accept": "image/webp"})
with urlopen(req, timeout=30) as response:
    assert response.status == 200 and response.headers.get("Content-Type") == "image/webp"
print(f"PASS: {len(urls)} public routes, unique metadata, canonical/social URLs, schemas, internal links, sitemap images, booking query, admin/API noindex, 404s and WebP optimization.")
