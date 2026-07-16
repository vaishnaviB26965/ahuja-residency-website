#!/usr/bin/env python3
"""Crawl the public Ahuja Residences sitemaps into reproducible CSV evidence."""

from __future__ import annotations

import argparse
import csv
import json
import time
import xml.etree.ElementTree as ET
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen

ROOT = "https://ahujaresidences.com/"
SITEMAP_INDEX = urljoin(ROOT, "sitemap_index.xml")
XML_NAMESPACE = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
USER_AGENT = "AhujaResidencesResearch/1.0"


def fetch(url: str) -> tuple[int, str, dict[str, str], bytes, int]:
    started = time.monotonic()
    request = Request(url, headers={"User-Agent": USER_AGENT})
    with urlopen(request, timeout=30) as response:
        body = response.read()
        return (
            response.status,
            response.url,
            dict(response.headers.items()),
            body,
            round((time.monotonic() - started) * 1000),
        )


def sitemap_urls() -> list[tuple[str, str]]:
    _, _, _, body, _ = fetch(SITEMAP_INDEX)
    root = ET.fromstring(body)
    rows: list[tuple[str, str]] = []
    for node in root.findall("s:sitemap", XML_NAMESPACE):
        sitemap = node.findtext("s:loc", namespaces=XML_NAMESPACE)
        if not sitemap:
            continue
        _, _, _, sitemap_body, _ = fetch(sitemap)
        document = ET.fromstring(sitemap_body)
        rows.extend(
            (sitemap.rsplit("/", 1)[-1], url.text)
            for url in document.findall("s:url/s:loc", XML_NAMESPACE)
            if url.text
        )
    return rows


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.description = ""
        self.canonical = ""
        self.robots = ""
        self.lang = ""
        self.h1: list[str] = []
        self.images = 0
        self.images_missing_alt = 0
        self.forms = 0
        self.scripts = 0
        self.stylesheets = 0
        self.jsonld = 0
        self.generators: list[str] = []
        self.links: set[str] = set()
        self.media: set[str] = set()
        self._capture: str | None = None
        self._text: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        if tag == "html":
            self.lang = attributes.get("lang", "")
        elif tag == "title":
            self._capture = "title"
            self._text = []
        elif tag == "h1":
            self._capture = "h1"
            self._text = []
        elif tag == "meta":
            name = (attributes.get("name") or "").lower()
            if name == "description":
                self.description = attributes.get("content", "")
            elif name == "robots":
                self.robots = attributes.get("content", "")
            elif name == "generator" and attributes.get("content"):
                self.generators.append(attributes["content"])
        elif tag == "link":
            rel = (attributes.get("rel") or "").lower()
            if "canonical" in rel:
                self.canonical = attributes.get("href", "")
            if "stylesheet" in rel:
                self.stylesheets += 1
        elif tag == "img":
            self.images += 1
            if not (attributes.get("alt") or "").strip():
                self.images_missing_alt += 1
            for name in ("src", "data-src"):
                if attributes.get(name):
                    self.media.add(attributes[name])
            for item in (attributes.get("srcset") or "").split(","):
                if item.strip():
                    self.media.add(item.strip().split()[0])
        elif tag == "form":
            self.forms += 1
        elif tag == "script":
            self.scripts += 1
            if attributes.get("type") == "application/ld+json":
                self.jsonld += 1
        elif tag == "a" and attributes.get("href"):
            self.links.add(attributes["href"])

    def handle_endtag(self, tag: str) -> None:
        if tag == self._capture:
            text = " ".join("".join(self._text).split())
            if tag == "title":
                self.title = text
            elif tag == "h1" and text:
                self.h1.append(text)
            self._capture = None
            self._text = []

    def handle_data(self, data: str) -> None:
        if self._capture:
            self._text.append(data)


def audit(
    row: tuple[str, str],
) -> tuple[dict[str, object], Counter[str], set[str], set[str]]:
    sitemap, url = row
    result: dict[str, object] = {"sitemap": sitemap, "url": url}
    domains: Counter[str] = Counter()
    internal_links: set[str] = set()
    media: set[str] = set()
    try:
        status, final_url, headers, body, elapsed_ms = fetch(url)
        parser = PageParser()
        parser.feed(body.decode("utf-8", errors="replace"))
        for link in parser.links:
            absolute = urljoin(final_url, link)
            domain = urlparse(absolute).netloc.lower()
            if domain == urlparse(ROOT).netloc:
                internal_links.add(absolute.split("#", 1)[0])
            elif domain:
                domains[domain] += 1
        media = {urljoin(final_url, item) for item in parser.media}
        result.update(
            status=status,
            final_url=final_url,
            elapsed_ms=elapsed_ms,
            html_bytes=len(body),
            content_type=headers.get("Content-Type", ""),
            title=parser.title,
            description=parser.description,
            canonical=parser.canonical,
            robots=parser.robots,
            lang=parser.lang,
            h1_count=len(parser.h1),
            h1=" | ".join(parser.h1),
            images=parser.images,
            images_missing_alt=parser.images_missing_alt,
            forms=parser.forms,
            scripts=parser.scripts,
            stylesheets=parser.stylesheets,
            jsonld=parser.jsonld,
            generators=" | ".join(parser.generators),
            error="",
        )
    except Exception as error:
        result.update(status="", final_url="", error=f"{type(error).__name__}: {error}")
    return result, domains, internal_links, media


def write_csv(path: Path, rows: list[dict[str, object]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="", encoding="utf-8") as output:
        writer = csv.DictWriter(output, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=Path("research/public-site"))
    parser.add_argument("--workers", type=int, default=6)
    args = parser.parse_args()

    captured_at = datetime.now(timezone.utc).isoformat()
    sitemap_rows = sitemap_urls()
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        audited = list(pool.map(audit, sitemap_rows))

    pages = [row for row, _, _, _ in audited]
    domains: Counter[str] = Counter()
    for _, counts, _, _ in audited:
        domains.update(counts)

    write_csv(args.output / "pages.csv", pages)
    write_csv(
        args.output / "external-domains.csv",
        [{"domain": domain, "links": count} for domain, count in domains.most_common()],
    )
    write_csv(
        args.output / "internal-links.csv",
        [
            {"source": page["url"], "target": target}
            for page, _, links, _ in audited
            for target in sorted(links)
        ],
    )
    write_csv(
        args.output / "media.csv",
        [
            {"page": page["url"], "url": media_url}
            for page, _, _, media_urls in audited
            for media_url in sorted(media_urls)
        ],
    )
    summary = {
        "captured_at": captured_at,
        "source": SITEMAP_INDEX,
        "urls": len(pages),
        "successful": sum(row.get("status") == 200 for row in pages),
        "errors": sum(bool(row.get("error")) for row in pages),
        "sitemaps": dict(Counter(row["sitemap"] for row in pages)),
    }
    (args.output / "summary.json").write_text(
        json.dumps(summary, indent=2) + "\n", encoding="utf-8"
    )
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
