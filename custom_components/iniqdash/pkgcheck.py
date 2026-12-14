# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""The design package MANIFEST check (server/StudioPackages.php::manifest, ::compare), without Home Assistant: packages.py uses it,
ha/tests/package_parity.py compares it with the PHP original."""
from __future__ import annotations

import re
from typing import Any

FORMAT = "iniqdash-studio-widgets"
MAX_PACKAGE_WIDGETS = 16
ID = re.compile(r"^[a-z0-9]+(?:[._-][a-z0-9]+)*$", re.ASCII)
VERSION = re.compile(r"^(\d{1,4})\.(\d{1,4})\.(\d{1,4})$", re.ASCII)
KEY = re.compile(r"^[a-z0-9][a-z0-9_-]{0,39}$")
ASSET_NAME = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]{0,79}\.(?:png|jpe?g|webp)$")
ASSET_REF = re.compile(r"^package:assets/([A-Za-z0-9][A-Za-z0-9._-]{0,79}\.(?:png|jpe?g|webp))$")
BAD_TEXT = re.compile(r"[\x00-\x1f<>]")
WS = " \t\n\r\0\x0b"                                  # what PHP's trim() strips


def _txt(v: Any, mx: int) -> bool:
    return isinstance(v, str) and v.strip(WS) != "" and len(v) <= mx and not BAD_TEXT.search(v)


def manifest(m: Any) -> tuple[dict[str, Any] | None, str | None]:
    """StudioPackages::manifest → (checked manifest, None) | (None, why)"""
    if not isinstance(m, dict) or m.get("format") != FORMAT or type(m.get("version")) is not int or m.get("version") != 2 or not isinstance(m.get("package"), dict):
        return None, f"not a Widget Studio design package (format {FORMAT}, version 2)"
    p = m["package"]
    pid = p.get("id")
    if not isinstance(pid, str) or len(pid) > 64 or not ID.match(pid):
        return None, "package.id: lowercase letters, digits and . _ - (up to 64)"
    if not _txt(p.get("name"), 60):
        return None, "package.name: plain text, 1–60 characters"
    if not isinstance(p.get("version"), str) or not VERSION.match(p["version"]):
        return None, "package.version: x.y.z"
    req = p["requires"].get("studioEngine") if isinstance(p.get("requires"), dict) else None
    if not isinstance(req, int) or isinstance(req, bool) or req < 1 or req > 999:
        return None, "package.requires.studioEngine: the Widget Studio engine version it needs (a whole number)"
    for k, mx in (("description", 200), ("author", 60), ("license", 40)):
        if p.get(k) is not None and not _txt(p[k], mx):
            return None, f"package.{k}: plain text, up to {mx} characters"
    col = m.get("collection")
    col = "Studio Design" if col is None else col
    if not _txt(col, 60):
        return None, "collection: a collection name"
    ws = m.get("widgets")
    if not isinstance(ws, list) or not ws or len(ws) > MAX_PACKAGE_WIDGETS:
        return None, f"widgets: 1–{MAX_PACKAGE_WIDGETS} Widget Studio definitions"
    widgets: list[dict[str, Any]] = []
    seen: set[str] = set()
    for w in ws:
        if (not isinstance(w, dict) or not isinstance(w.get("key"), str) or not KEY.match(w["key"]) or w["key"] in seen
                or not isinstance(w.get("definition"), dict) or not isinstance(w["definition"].get("meta"), dict)):
            return None, "widgets[]: { key (unique, a-z 0-9 _ -), definition }"
        seen.add(w["key"])
        widgets.append({"key": w["key"], "definition": w["definition"]})
    opt = lambda k: p[k].strip(WS) if isinstance(p.get(k), str) else None  # noqa: E731
    return {"id": pid, "name": p["name"].strip(WS), "version": p["version"], "description": opt("description"), "author": opt("author"),
            "license": opt("license"), "requires": req, "collection": col.strip(WS), "widgets": widgets}, None


def compare(a: str, b: str) -> int:
    x, y = VERSION.match(a), VERSION.match(b)
    for i in (1, 2, 3):
        d = (int(x.group(i)) if x else 0) - (int(y.group(i)) if y else 0)
        if d:
            return 1 if d > 0 else -1
    return 0


def _refs(v: Any, found: set[str]) -> None:
    if isinstance(v, dict):
        for x in v.values():
            _refs(x, found)
    elif isinstance(v, list):
        for x in v:
            _refs(x, found)
    elif isinstance(v, str):
        mm = ASSET_REF.match(v)
        if mm:
            found.add(mm.group(1))
