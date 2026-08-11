#!/usr/bin/env python3
"""Small standard-library checks for the live parity audit."""

from __future__ import annotations

import sys
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).parent))
import audit_live_parity as audit  # noqa: E402


def page(status: int, url: str, title: str, h1: str) -> dict[str, object]:
    return {
        "status": status,
        "final_url": url,
        "title": title,
        "h1": h1,
        "lang": "en",
        "canonical": "",
        "images": 0,
        "forms": 0,
        "jsonld": 0,
        "error": "",
        "elapsed_ms": 1,
    }


class LiveParityAuditTest(unittest.TestCase):
    def test_inventory_parser_preserves_query_and_outcome(self) -> None:
        inventory = """## Taxonomy

| Production URL | Local equivalent | Status | Outcome |
| --- | --- | --- | --- |
| [/](https://ahujaresidences.com/?kind=hotel) | — | Pending | Decide. |
"""
        with TemporaryDirectory() as directory:
            path = Path(directory) / "inventory.md"
            path.write_text(inventory, encoding="utf-8")
            self.assertEqual(
                audit.parse_inventory(path),
                [
                    {
                        "section": "Taxonomy",
                        "production_url": "https://ahujaresidences.com/?kind=hotel",
                        "expected_local_path": "/?kind=hotel",
                        "inventory_status": "Pending",
                        "inventory_outcome": "Decide.",
                    }
                ],
            )

    @patch.object(audit, "fetch_page")
    def test_query_page_matching_home_is_a_soft_fallback(self, fetch_page) -> None:
        production = page(200, "https://ahujaresidences.com/?kind=hotel", "Hotels", "Hotels")
        replica = page(200, f"{audit.REPLICA_ROOT}?kind=hotel", "Home", "Welcome")
        fetch_page.side_effect = [production, replica]
        row = {
            "section": "Any query routes",
            "production_url": production["final_url"],
            "expected_local_path": "/?kind=hotel",
            "inventory_status": "Pending",
            "inventory_outcome": "Decide.",
        }

        home_signature = audit.page_signature(page(200, audit.REPLICA_ROOT, "Home", "Welcome"))
        result = audit.compare(row, home_signature)

        self.assertEqual(result["route_result"], "soft-homepage-fallback")

    @patch.object(audit, "fetch_page")
    def test_expected_local_redirect_is_recognized(self, fetch_page) -> None:
        production = page(200, "https://ahujaresidences.com/old/", "Old", "Old")
        replica = page(200, f"{audit.REPLICA_ROOT}new/", "New", "New")
        fetch_page.side_effect = [production, replica]
        row = {
            "section": "Redirects",
            "production_url": production["final_url"],
            "expected_local_path": "/new/",
            "inventory_status": "Redirect",
            "inventory_outcome": "Permanent redirect.",
        }

        result = audit.compare(row, ("home", "home"))

        self.assertEqual(result["route_result"], "redirect")


if __name__ == "__main__":
    unittest.main()
