"""Refresh the GIF pool used by templates/gif-spam.

Scrapes Giphy's public search HTML for a curated set of themed terms, extracts
unique GIF IDs, and writes them to templates/gif-spam/gifs.json. The GIF CDN
URLs (https://media.giphy.com/media/<ID>/giphy.gif) are stable as long as the
GIF exists on Giphy, so the client can use them without an API key.

Run this whenever the gif pool feels stale:

    python scripts/refresh_gifs.py
"""
from __future__ import annotations

import json
import pathlib
import re
import sys
import urllib.request
import urllib.parse

SEARCH_TERMS = [
    "panic",
    "shocked face",
    "facepalm",
    "alarm siren",
    "chaos",
    "scream",
    "oh no",
    "help me",
    "office freakout",
    "explosion",
    "this is fine",
    "running away",
    "headless chicken",
    "spongebob panic",
    "homer simpson disappear",
]

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"

# Extracts Giphy media IDs from search-result HTML.
# Path shape: /media/v1.<cid>/<ID>/giphy.gif  — we want just <ID>.
ID_RE = re.compile(r"media[0-9]?\.giphy\.com/media/v1\.[^/]+/([a-zA-Z0-9]+)/giphy\.gif")


def fetch(term: str) -> set[str]:
    url = f"https://giphy.com/search/{urllib.parse.quote(term)}"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            html = resp.read().decode("utf-8", errors="replace")
    except Exception as e:
        print(f"  ! {term}: {e}", file=sys.stderr)
        return set()
    ids = set(ID_RE.findall(html))
    print(f"  · {term}: {len(ids)} unique ids")
    return ids


def main() -> int:
    out_path = pathlib.Path(__file__).resolve().parent.parent / "templates" / "gif-spam" / "gifs.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)

    all_ids: set[str] = set()
    for term in SEARCH_TERMS:
        all_ids |= fetch(term)

    urls = sorted(f"https://media.giphy.com/media/{gid}/giphy.gif" for gid in all_ids)
    out_path.write_text(json.dumps({"urls": urls}, indent=2) + "\n", encoding="utf-8")
    print(f"\nWrote {len(urls)} gif URLs -> {out_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
