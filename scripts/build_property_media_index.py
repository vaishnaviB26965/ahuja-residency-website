#!/usr/bin/env python3
"""Build a read-only property-to-media index from public property pages."""

from __future__ import annotations

import argparse
import csv
import re
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass, field
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse, urlunparse
from urllib.request import Request, urlopen

USER_AGENT = "AhujaResidencesPropertyMediaResearch/1.0"
PHOTO_EXTENSIONS = {".gif", ".jpeg", ".jpg", ".png", ".webp"}
VOID_ELEMENTS = {
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
}
SIZE_SUFFIX = re.compile(r"-\d+x\d+(?=\.[^.]+$)", re.IGNORECASE)
SCALED_SUFFIX = re.compile(r"-scaled(?=\.[^.]+$)", re.IGNORECASE)
FILE_SIZE = re.compile(r"-(\d+)x(\d+)(?=\.[^.]+$)", re.IGNORECASE)


@dataclass
class ImageObservation:
    urls: list[tuple[str, int]]
    alt: str
    context: str


class PropertyImageParser(HTMLParser):
    def __init__(self, page_url: str) -> None:
        super().__init__(convert_charrefs=True)
        self.page_url = page_url
        self.stack: list[tuple[str, str]] = []
        self.images: list[ImageObservation] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        if tag == "img":
            urls: list[tuple[str, int]] = []
            for name in ("src", "data-src", "data-lazy-src"):
                if attributes.get(name):
                    urls.append((urljoin(self.page_url, attributes[name]), 0))
            for value in (attributes.get("srcset") or "").split(","):
                parts = value.strip().split()
                if not parts:
                    continue
                width = int(parts[1][:-1]) if len(parts) > 1 and parts[1].endswith("w") else 0
                urls.append((urljoin(self.page_url, parts[0]), width))
            if urls:
                own_context = " ".join(
                    filter(None, (attributes.get("id"), attributes.get("class")))
                )
                inherited = " | ".join(value for _, value in self.stack[-8:] if value)
                self.images.append(
                    ImageObservation(
                        urls=urls,
                        alt=(attributes.get("alt") or "").strip(),
                        context=f"{own_context} | {inherited}".lower(),
                    )
                )
        if tag not in VOID_ELEMENTS:
            context = " ".join(filter(None, (attributes.get("id"), attributes.get("class"))))
            self.stack.append((tag, context))

    def handle_startendtag(
        self, tag: str, attrs: list[tuple[str, str | None]]
    ) -> None:
        self.handle_starttag(tag, attrs)
        if tag not in VOID_ELEMENTS:
            self.handle_endtag(tag)

    def handle_endtag(self, tag: str) -> None:
        for index in range(len(self.stack) - 1, -1, -1):
            if self.stack[index][0] == tag:
                del self.stack[index:]
                return


@dataclass
class MediaFamily:
    property_name: str
    property_type: str
    city: str
    page_url: str
    family_key: str
    urls: dict[str, int] = field(default_factory=dict)
    roles: set[str] = field(default_factory=set)
    alt_texts: set[str] = field(default_factory=set)


def clean_url(url: str) -> str:
    parsed = urlparse(url)
    return urlunparse((parsed.scheme, parsed.netloc.lower(), parsed.path, "", "", ""))


def family_key(url: str) -> str:
    cleaned = clean_url(url)
    parsed = urlparse(cleaned)
    path = SCALED_SUFFIX.sub("", SIZE_SUFFIX.sub("", parsed.path))
    return urlunparse((parsed.scheme, parsed.netloc, path.lower(), "", "", ""))


def candidate_score(url: str, declared_width: int) -> int:
    match = FILE_SIZE.search(urlparse(url).path)
    filename_width = int(match.group(1)) if match else 0
    scaled_bonus = 4000 if "-scaled." in urlparse(url).path.lower() else 0
    return max(declared_width, filename_width, scaled_bonus)


def role_hint(context: str) -> str:
    if "custom_desktop_banner" in context:
        return "hero_desktop"
    if "custom_mobile_banner" in context:
        return "hero_mobile"
    if "ap-slideshow" in context or "gallery" in context:
        return "gallery"
    if "ap-single-field-content" in context:
        return "structured_field_media"
    if "related" in context or "interested" in context:
        return "related_property"
    if "templaza-logo" in context or "header" in context or "footer" in context:
        return "site_chrome"
    if "elementor" in context:
        return "editorial_body"
    return "unclassified_content"


def is_photo(url: str) -> bool:
    path = urlparse(url).path.lower()
    extension = Path(path).suffix
    filename = Path(path).name
    return extension in PHOTO_EXTENSIONS and not any(
        token in filename for token in ("logo", "icon", "avatar", "flag")
    )


def fetch_property(row: dict[str, str]) -> tuple[dict[str, str], list[ImageObservation]]:
    request = Request(row["public_url"], headers={"User-Agent": USER_AGENT})
    with urlopen(request, timeout=45) as response:
        parser = PropertyImageParser(response.url)
        parser.feed(response.read().decode("utf-8", errors="replace"))
    return row, parser.images


def load_properties(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8") as source:
        return list(csv.DictReader(source))


def build_rows(properties: list[dict[str, str]], workers: int) -> list[dict[str, object]]:
    families: dict[tuple[str, str], MediaFamily] = {}
    with ThreadPoolExecutor(max_workers=workers) as pool:
        fetched = list(pool.map(fetch_property, properties))

    for property_row, observations in fetched:
        for observation in observations:
            role = role_hint(observation.context)
            for raw_url, width in observation.urls:
                url = clean_url(raw_url)
                if not is_photo(url):
                    continue
                key = family_key(url)
                identity = (property_row["public_url"], key)
                family = families.setdefault(
                    identity,
                    MediaFamily(
                        property_name=property_row["property_name"],
                        property_type=property_row["property_type"],
                        city=property_row["city"],
                        page_url=property_row["public_url"],
                        family_key=key,
                    ),
                )
                family.urls[url] = max(family.urls.get(url, 0), candidate_score(url, width))
                family.roles.add(role)
                if observation.alt:
                    family.alt_texts.add(observation.alt)

    property_coverage: defaultdict[str, set[str]] = defaultdict(set)
    for family in families.values():
        property_coverage[family.family_key].add(family.page_url)

    output: list[dict[str, object]] = []
    for family in families.values():
        non_chrome_roles = family.roles - {"site_chrome"}
        if not non_chrome_roles:
            continue
        retrieval_url = max(family.urls, key=lambda url: (family.urls[url], len(url)))
        parsed = urlparse(retrieval_url)
        local_upload = parsed.netloc == "ahujaresidences.com" and "/wp-content/uploads/" in parsed.path
        relative_path = parsed.path.split("/wp-content/uploads/", 1)[-1] if local_upload else ""
        path_parts = relative_path.split("/") if relative_path else []
        year = path_parts[0] if path_parts and path_parts[0].isdigit() else ""
        month = path_parts[1] if len(path_parts) > 1 and path_parts[1].isdigit() else ""
        shared_count = len(property_coverage[family.family_key])
        if shared_count == 1:
            relationship = "page_specific_candidate"
        elif shared_count <= 5:
            relationship = "shared_candidate"
        else:
            relationship = "template_or_related_candidate"
        output.append(
            {
                "property_name": family.property_name,
                "property_type": family.property_type,
                "city": family.city,
                "page_url": family.page_url,
                "role_hint": "|".join(sorted(non_chrome_roles)),
                "relationship_hint": relationship,
                "shared_property_pages": shared_count,
                "retrieval_url": retrieval_url,
                "host": parsed.netloc,
                "source_kind": "wordpress_upload" if local_upload else "external_asset",
                "ftp_path": f"/wp-content/uploads/{relative_path}" if local_upload else "",
                "upload_year": year,
                "upload_month": month,
                "alt_text": " | ".join(sorted(family.alt_texts)),
                "observed_variants": len(family.urls),
                "family_key": family.family_key,
            }
        )
    return sorted(
        output,
        key=lambda row: (
            str(row["property_type"]),
            str(row["city"]),
            str(row["property_name"]),
            str(row["role_hint"]),
            str(row["retrieval_url"]),
        ),
    )


def write_csv(path: Path, rows: list[dict[str, object]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="", encoding="utf-8") as output:
        writer = csv.DictWriter(output, fieldnames=list(rows[0]), lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--properties",
        type=Path,
        default=Path("research/wordpress-property-index-2026-07-31.csv"),
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=Path("research/wordpress-property-media-index-2026-07-31.csv"),
    )
    parser.add_argument("--workers", type=int, default=6)
    args = parser.parse_args()

    rows = build_rows(load_properties(args.properties), args.workers)
    if not rows:
        raise RuntimeError("No property media found")
    write_csv(args.output, rows)
    print(f"Wrote {len(rows)} property-media relationships to {args.output}")


if __name__ == "__main__":
    main()
