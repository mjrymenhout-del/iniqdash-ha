# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""The ONLINE GALLERY's index check (server/StudioCatalog.php::index, ::source), without Home Assistant: catalog.py uses it,
ha/tests/catalog_parity.py compares it with the PHP original.

index.json = { format: "iniqdash-catalog", version: 1, packages: [{ id, name, version, description?, category?, widgets, zip, sha256,
size, preview?, requires?: { studioEngine: n } }] } — zip / preview are paths under the catalog's own address (packages/<file>.zip · previews/<file>.jpg|png|webp).
An entry that breaks a rule is left out (counted in "skipped"); a duplicate id keeps the first."""
from __future__ import annotations

import re
from typing import Any

try:
    from .pkgcheck import ID, VERSION, _txt
except ImportError:                                # ha/tests/catalog_parity.py imports it on its own
    from pkgcheck import ID, VERSION, _txt  # type: ignore[no-redef]

FORMAT = "iniqdash-catalog"
MAX_ENTRIES = 500
MAX_ZIP = 8 * 1024 * 1024                         # StudioPackages::MAX_ZIP
ZIP = re.compile(r"^packages/[A-Za-z0-9][A-Za-z0-9._-]{0,119}\.zip\Z", re.ASCII)
PREVIEW = re.compile(r"^previews/[A-Za-z0-9][A-Za-z0-9._-]{0,119}\.(?:jpe?g|png|webp)\Z", re.ASCII)
SHA = re.compile(r"^[0-9a-f]{64}\Z", re.ASCII)
CATEGORY = re.compile(r"^[a-z][a-z0-9-]{0,29}\Z", re.ASCII)
SOURCE = re.compile(r"^https?://[A-Za-z0-9.-]{1,253}(?::\d{1,5})?(?:/[A-Za-z0-9._~%@-]+)*/?\Z", re.ASCII)


def source(u: Any) -> str | None:
    """the catalog's address: http(s), a host, a path of plain segments; always ends with / (None: not acceptable)"""
    if not isinstance(u, str) or len(u) > 300 or not SOURCE.match(u) or ".." in u:
        return None
    return u if u.endswith("/") else u + "/"


def _int(v: Any, lo: int, hi: int) -> bool:
    return isinstance(v, int) and not isinstance(v, bool) and lo <= v <= hi


def entry(p: Any) -> dict[str, Any] | None:
    if not isinstance(p, dict):
        return None
    if not isinstance(p.get("id"), str) or len(p["id"]) > 64 or not ID.match(p["id"]):
        return None
    if not _txt(p.get("name"), 60) or not isinstance(p.get("version"), str) or not VERSION.match(p["version"]):
        return None
    if p.get("description") is not None and not _txt(p["description"], 200):
        return None
    if p.get("category") is not None and (not isinstance(p["category"], str) or not CATEGORY.match(p["category"])):
        return None
    if not _int(p.get("widgets"), 1, 16) or not _int(p.get("size"), 22, MAX_ZIP):
        return None
    if not isinstance(p.get("zip"), str) or not ZIP.match(p["zip"]) or not isinstance(p.get("sha256"), str) or not SHA.match(p["sha256"]):
        return None
    if p.get("preview") is not None and (not isinstance(p["preview"], str) or not PREVIEW.match(p["preview"])):
        return None
    # requires: { studioEngine: n } — the Widget Studio engine it needs (an older IniqDash shows it as "Incompatible")
    req = None
    if p.get("requires") is not None:
        if not isinstance(p["requires"], dict) or not _int(p["requires"].get("studioEngine"), 1, 999):
            return None
        req = p["requires"]["studioEngine"]
    out = {k: p[k] for k in ("id", "name", "version", "widgets", "zip", "sha256", "size")}
    out["name"] = out["name"].strip(" \t\n\r\0\x0b")
    out["description"] = p["description"].strip(" \t\n\r\0\x0b") if isinstance(p.get("description"), str) else None
    out["category"] = p.get("category")
    out["preview"] = p.get("preview")
    out["requires"] = req
    return out


def index(raw: Any) -> tuple[dict[str, Any] | None, str | None]:
    """→ ({ packages: [entries], skipped: n }, None) | (None, why)"""
    if not isinstance(raw, dict) or raw.get("format") != FORMAT or type(raw.get("version")) is not int or raw.get("version") != 1:
        return None, f"not an IniqDash gallery (format {FORMAT}, version 1)"
    ps = raw.get("packages")
    if not isinstance(ps, list) or len(ps) > MAX_ENTRIES:
        return None, f"packages: a list of at most {MAX_ENTRIES}"
    out: list[dict[str, Any]] = []
    seen: set[str] = set()
    skipped = 0
    for p in ps:
        e = entry(p)
        if e is None or e["id"] in seen:
            skipped += 1
            continue
        seen.add(e["id"])
        out.append(e)
    return {"packages": out, "skipped": skipped}, None
