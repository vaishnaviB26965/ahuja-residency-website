#!/usr/bin/env python3
"""Compare the canonical production URL map with the deployed Vercel replica."""

from __future__ import annotations

import argparse
import csv
import html
import json
import re
import time
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from functools import partial
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import unquote, urljoin, urlparse
from urllib.request import Request, urlopen

from audit_public_site import PageParser

PRODUCTION_ROOT = "https://ahujaresidences.com/"
REPLICA_ROOT = "https://ahuja-residences-website.vercel.app/"
USER_AGENT = "AhujaResidencesParityAudit/1.0"
MARKDOWN_LINK = re.compile(r"\[.*?\]\((https://ahujaresidences\.com/[^)]*)\)")
LOCAL_PATH = re.compile(r"`([^`]+)`")


def normalize_text(value: str) -> str:
    value = html.unescape(value).casefold()
    return " ".join(re.findall(r"[\w]+", value, flags=re.UNICODE))


def page_signature(page: dict[str, object]) -> tuple[str, str]:
    return normalize_text(str(page["title"])), normalize_text(str(page["h1"]))


def normalized_path(url: str) -> str:
    parsed = urlparse(url)
    path = unquote(parsed.path).rstrip("/") or "/"
    return f"{path}?{parsed.query}" if parsed.query else path


def fetch_page(url: str) -> dict[str, object]:
    started = time.monotonic()
    error: Exception | None = None
    for attempt in range(3):
        request = Request(url, headers={"User-Agent": USER_AGENT})
        try:
            try:
                response = urlopen(request, timeout=45)
            except HTTPError as http_error:
                response = http_error
            with response:
                body = response.read()
            parser = PageParser()
            parser.feed(body.decode("utf-8", errors="replace"))
            return {
                "status": response.status,
                "final_url": response.url,
                "elapsed_ms": round((time.monotonic() - started) * 1000),
                "title": parser.title,
                "h1": " | ".join(parser.h1),
                "lang": parser.lang,
                "canonical": parser.canonical,
                "images": parser.images,
                "forms": parser.forms,
                "jsonld": parser.jsonld,
                "error": "",
            }
        except Exception as request_error:
            error = request_error
            if attempt < 2:
                time.sleep(0.5 * (attempt + 1))
    return {
        "status": "",
        "final_url": "",
        "elapsed_ms": round((time.monotonic() - started) * 1000),
        "title": "",
        "h1": "",
        "lang": "",
        "canonical": "",
        "images": "",
        "forms": "",
        "jsonld": "",
        "error": f"{type(error).__name__}: {error}",
    }


def parse_inventory(path: Path) -> list[dict[str, str]]:
    section = ""
    rows: list[dict[str, str]] = []
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("### "):
            section = line.removeprefix("### ").rsplit(" (", 1)[0]
        elif line.startswith("## "):
            section = line.removeprefix("## ")
        if not line.startswith("| [/"):
            continue
        cells = [cell.strip() for cell in line.strip().strip("|").split("|", 3)]
        if len(cells) < 4:
            continue
        production_match = MARKDOWN_LINK.search(cells[0])
        if not production_match:
            continue
        production_url = production_match.group(1)
        local_match = LOCAL_PATH.search(cells[1])
        local_path = local_match.group(1) if local_match else urlparse(production_url).path
        if urlparse(production_url).query and not urlparse(local_path).query:
            local_path = f"{local_path}?{urlparse(production_url).query}"
        rows.append(
            {
                "section": section,
                "production_url": production_url,
                "expected_local_path": local_path,
                "inventory_status": cells[2],
                "inventory_outcome": cells[3],
            }
        )
    return rows


def compare(
    row: dict[str, str], replica_home_signature: tuple[str, str]
) -> dict[str, object]:
    production = fetch_page(row["production_url"])
    production_parts = urlparse(row["production_url"])
    replica_source = production_parts.path
    if production_parts.query:
        replica_source = f"{replica_source}?{production_parts.query}"
    replica_url = urljoin(REPLICA_ROOT, replica_source.lstrip("/"))
    replica = fetch_page(replica_url)
    production_ok = isinstance(production["status"], int) and 200 <= production["status"] < 400
    replica_ok = isinstance(replica["status"], int) and 200 <= replica["status"] < 400

    if replica["status"] == 404:
        route_result = "missing"
    elif not replica_ok:
        route_result = "replica-error"
    elif urlparse(str(replica["final_url"])).netloc != urlparse(REPLICA_ROOT).netloc:
        route_result = "external-handoff"
    elif normalized_path(str(replica["final_url"])) != normalized_path(replica_url):
        expected_url = urljoin(REPLICA_ROOT, row["expected_local_path"].lstrip("/"))
        route_result = (
            "redirect"
            if normalized_path(str(replica["final_url"])) == normalized_path(expected_url)
            else "unexpected-redirect"
        )
    else:
        route_result = "live"

    title_match = normalize_text(str(production["title"])) == normalize_text(str(replica["title"]))
    h1_match = normalize_text(str(production["h1"])) == normalize_text(str(replica["h1"]))
    if not production_ok or not replica_ok:
        semantic_result = "not-comparable"
    elif title_match and h1_match:
        semantic_result = "title-and-h1-match"
    elif title_match or h1_match:
        semantic_result = "partial-heading-match"
    else:
        semantic_result = "heading-mismatch"

    # ponytail: title/H1 signatures cover the current query soft-fallbacks; store a
    # body fingerprint only if a future route can legitimately share both headings.
    if urlparse(replica_url).query and page_signature(replica) == replica_home_signature:
        route_result = "soft-homepage-fallback"

    result: dict[str, object] = dict(row)
    result.update(
        replica_url=replica_url,
        route_result=route_result,
        semantic_result=semantic_result,
        title_match=title_match,
        h1_match=h1_match,
    )
    for prefix, page in (("production", production), ("replica", replica)):
        for key, value in page.items():
            result[f"{prefix}_{key}"] = value
    return result


def write_csv(path: Path, rows: list[dict[str, object]]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="", encoding="utf-8") as output:
        writer = csv.DictWriter(output, fieldnames=list(rows[0]), lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--inventory", type=Path, default=Path("URL_MIGRATION.md"))
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--workers", type=int, default=12)
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    if args.output.suffix.lower() != ".csv":
        parser.error("--output must end in .csv")
    if args.workers < 1:
        parser.error("--workers must be positive")
    summary_path = args.output.with_suffix(".json")
    if not args.force and (args.output.exists() or summary_path.exists()):
        parser.error("output already exists; choose a new dated path or pass --force")

    captured_at = datetime.now(timezone.utc).isoformat()
    inventory = parse_inventory(args.inventory)
    if not inventory:
        parser.error(f"no route rows found in {args.inventory}")
    replica_home = fetch_page(REPLICA_ROOT)
    if replica_home["status"] != 200:
        parser.error("replica homepage is unavailable; soft-fallback checks would be unsafe")
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        rows = list(
            pool.map(
                partial(compare, replica_home_signature=page_signature(replica_home)),
                inventory,
            )
        )
    write_csv(args.output, rows)

    summary = {
        "captured_at": captured_at,
        "production_root": PRODUCTION_ROOT,
        "replica_root": REPLICA_ROOT,
        "inventory_rows": len(rows),
        "inventory_status": dict(Counter(str(row["inventory_status"]) for row in rows)),
        "route_results": dict(Counter(str(row["route_result"]) for row in rows)),
        "semantic_results": dict(Counter(str(row["semantic_result"]) for row in rows)),
        "by_section": {
            section: {
                "rows": len(section_rows),
                "route_results": dict(Counter(str(row["route_result"]) for row in section_rows)),
            }
            for section in sorted({str(row["section"]) for row in rows})
            if (section_rows := [row for row in rows if row["section"] == section])
        },
    }
    summary_path.write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
