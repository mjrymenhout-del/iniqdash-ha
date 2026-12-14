# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""HOSTED ASSETS — ONE address, a folder per type, not in the integration's ZIP (docs/HA-WIDGET-STUDIO-ARCHITECTURE-AUDIT.md §34):
animations/ · img/ (the image library) · widgets/ (the online gallery — read by catalog.py — and the example designs, examples/<name>.json)
· popups/ (ready-made popup designs: index.json + <id>.iniqdash-popup.json) · manifest.json.

The pictures (assets/img/library/…) and animations (assets/animations/…) are served at the same addresses as before
(<static base>/assets/<path>), so widget definitions, popups and design packages are unchanged. For each request:

  1. a file shipped in the integration (frontend/assets/<path>) is sent as it is;
  2. else a copy downloaded earlier (<config>/.cache/iniqdash/assets/<path>) is sent — the dashboard keeps working offline;
  3. else it is downloaded from the asset source (default ASSETS_URL), ONLY when <source>manifest.json lists it, and ONLY kept and sent
     when its size and SHA-256 match that entry.

An example or popup design (.json) the source has changed (its manifest entry differs from the copy kept) is downloaded again.

The LISTS — animations/animations.json, img/library/library.json and popups/index.json — come from the source (at most every
TTL seconds), so an animation or picture added there shows in the pickers the next time they open, without a new integration.
Every entry of a list is checked (its paths must be library / animation paths, its file must be shipped or in the manifest); when the
source cannot be reached, the last list fetched is used, else the list shipped in the integration.

SVG files are sent with a Content-Security-Policy that forbids scripts (an animation is also cleaned again in the browser).

Websocket API (administrators):
  iniqdash/assets/source  { source: str | null }  → { ok, source, custom, default }   (null: back to the default)
"""
from __future__ import annotations

import asyncio
import hashlib
import json
import re
import time
from pathlib import Path
from typing import Any

import aiohttp
import voluptuous as vol
from aiohttp import web

from homeassistant.components import websocket_api
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from .const import DOMAIN

# the public assets repository, pinned to one commit (an address that never changes): ha/tools/stage-assets.sh builds its content
ASSETS_URL = "https://cdn.jsdelivr.net/gh/mjrymenhout-del/iniqdash-assets@78d9f34aa65260a7d96e86d8f2a2b808a2a485ab/"
TTL = 600
MISS_TTL = 20
MAX_LIST, MAX_MANIFEST, MAX_FILE = 2 * 1024 * 1024, 2 * 1024 * 1024, 8 * 1024 * 1024
LISTS = ("animations/animations.json", "img/library/library.json", "popups/index.json")
FILE = re.compile(r"^(?:animations/[a-z0-9-]{1,40}/[a-z0-9-]{1,80}\.svg|img/library/[a-z0-9-]{1,40}/(?:thumbs/)?[a-z0-9-]{1,80}\.(?:webp|png|jpe?g)"
                  r"|img/(?:photos|scenes|cameras)/[a-z0-9-]{1,80}\.(?:webp|png|jpe?g)|fonts/(?:[a-z0-9-]{1,40}/)?[a-z0-9-]{1,80}-latin-ext-[a-z0-9-]{1,40}\.woff2"
                  r"|widgets/examples/[a-z0-9-]{1,80}\.json|popups/[a-z0-9-]{1,80}\.iniqdash-popup\.json)$")
POPUP_FILE = re.compile(r"^[a-z0-9-]{1,80}\.iniqdash-popup\.json$")
ANIM_SRC = re.compile(r"^assets/(animations/[a-z0-9-]{1,40}/[a-z0-9-]{1,80}\.svg)$")
IMG_SRC = re.compile(r"^assets/(img/library/[a-z0-9-]{1,40}/(?:thumbs/)?[a-z0-9-]{1,80}\.(?:webp|png|jpe?g)|img/(?:photos|scenes|cameras)/[a-z0-9-]{1,80}\.(?:webp|png|jpe?g))$")
HEX64 = re.compile(r"^[0-9a-f]{64}$")
TYPES = {".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".json": "application/json", ".woff2": "font/woff2"}
LONG = "public, max-age=2678400"
SVG_CSP = "default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; sandbox"
MAGIC = {".webp": lambda b: b[:4] == b"RIFF" and b[8:12] == b"WEBP", ".png": lambda b: b[:8] == b"\x89PNG\r\n\x1a\n",
         ".jpg": lambda b: b[:3] == b"\xff\xd8\xff", ".jpeg": lambda b: b[:3] == b"\xff\xd8\xff",
         ".svg": lambda b: b"<svg" in b[:4096] and b"<script" not in b.lower(), ".json": lambda b: _is_object(b), ".woff2": lambda b: b[:4] == b"wOF2"}


def _is_object(b: bytes) -> bool:
    try:
        return isinstance(json.loads(b.decode("utf-8")), dict)
    except (UnicodeDecodeError, ValueError):
        return False


def valid_source(u: Any) -> str | None:
    """An http(s) folder address (ending in /) or None."""
    if not isinstance(u, str) or len(u) > 300 or not re.match(r"^https?://[A-Za-z0-9.-]+(?::\d{1,5})?/[A-Za-z0-9._~/%@-]*$", u.strip()):
        return None
    u = u.strip()
    if re.search(r"/\.{1,2}(?:/|$)", u[u.index("//") + 2:]):     # no "." or ".." folders
        return None
    return u if u.endswith("/") else u + "/"


def manifest_files(d: Any) -> dict[str, dict[str, Any]]:
    """manifest.json { format: "iniqdash-assets", version: 1, files: { "<path>": { sha256, size } } } → only well-formed entries."""
    if not isinstance(d, dict) or d.get("format") != "iniqdash-assets" or d.get("version") != 1 or not isinstance(d.get("files"), dict):
        return {}
    out = {}
    for p, e in list(d["files"].items())[:20000]:
        if isinstance(p, str) and FILE.match(p) and isinstance(e, dict) and isinstance(e.get("sha256"), str) and HEX64.match(e["sha256"]) \
                and isinstance(e.get("size"), int) and 0 < e["size"] <= MAX_FILE:
            out[p] = {"sha256": e["sha256"], "size": e["size"]}
    return out


def check_list(name: str, d: Any, have) -> dict[str, Any] | None:
    """A picker list from the source, with only the entries whose files can be served (have(path) → bool); None when unusable."""
    if not isinstance(d, dict) or not isinstance(d.get("items"), list):
        return None
    items = []
    for it in d["items"][:5000]:
        if not isinstance(it, dict) or not isinstance(it.get("id"), str) or not isinstance(it.get("name"), str):
            continue
        if name == LISTS[2]:
            f = str(it.get("file", ""))
            if not POPUP_FILE.match(f) or not have("popups/" + f):
                continue
        elif name == LISTS[0]:
            m = ANIM_SRC.match(str(it.get("src", "")))
            if not m or not have(m.group(1)):
                continue
        else:
            m, t = IMG_SRC.match(str(it.get("src", ""))), IMG_SRC.match(str(it.get("thumb", it.get("src", ""))))
            if not m or not t or not have(m.group(1)) or not have(t.group(1)):
                continue
        items.append(it)
    out = {k: v for k, v in d.items() if k in ("version", "sets", "categories", "format") and isinstance(v, (int, list, str))}
    out["items"] = items
    return out


class Hosted:
    def __init__(self, hass: HomeAssistant, frontend: Path) -> None:
        self._hass = hass
        self._shipped = frontend / "assets"
        self._cache = Path(hass.config.cache_path(DOMAIN, "assets"))
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.assets", private=True, atomic_writes=True)
        self._custom: str | None = None
        self._manifest: tuple[float, str, dict[str, dict[str, Any]]] | None = None
        self._lists: dict[str, tuple[float, str, bytes]] = {}
        self._locks: dict[str, asyncio.Lock] = {}

    async def async_load(self) -> None:
        d = await self._store.async_load() or {}
        self._custom = valid_source(d.get("source"))

    def source(self) -> dict[str, Any]:
        return {"source": self._custom or ASSETS_URL, "custom": self._custom is not None, "default": ASSETS_URL}

    async def set_source(self, u: Any) -> dict[str, Any]:
        if u is not None and valid_source(u) is None:
            return {"ok": False, "error": "invalid", "detail": "an http(s) folder address, e.g. " + ASSETS_URL}
        self._custom = valid_source(u) if u is not None else None
        self._manifest, self._lists = None, {}
        await self._store.async_save({"source": self._custom})
        return {"ok": True, **self.source()}

    async def _fetch(self, url: str, mx: int) -> bytes | None:
        try:
            async with async_get_clientsession(self._hass).get(url, timeout=aiohttp.ClientTimeout(total=20), max_redirects=3,
                                                               headers={"User-Agent": "IniqDash"}) as r:
                if r.status != 200:
                    return None
                buf = bytearray()
                async for chunk in r.content.iter_chunked(65536):
                    buf += chunk
                    if len(buf) > mx:
                        return None
                return bytes(buf)
        except (aiohttp.ClientError, asyncio.TimeoutError, ValueError):
            return None

    def _read(self, p: Path) -> bytes | None:
        try:
            return p.read_bytes() if p.is_file() else None
        except OSError:
            return None

    def _write(self, p: Path, b: bytes) -> None:
        p.parent.mkdir(parents=True, exist_ok=True)
        tmp = p.with_name(p.name + ".part")
        tmp.write_bytes(b)
        tmp.replace(p)

    async def manifest(self, fresh: bool = False) -> dict[str, dict[str, Any]]:
        """the source's manifest (kept TTL seconds; fresh: fetched again when the copy kept is over MISS_TTL seconds old)"""
        src = self.source()["source"]
        m = self._manifest
        if m is not None and m[1] == src and time.time() - m[0] < (MISS_TTL if fresh else TTL):
            return m[2]
        raw = await self._fetch(src + "manifest.json", MAX_MANIFEST)
        files: dict[str, dict[str, Any]] = {}
        if raw is not None:
            try:
                files = manifest_files(json.loads(raw.decode("utf-8")))
            except (UnicodeDecodeError, ValueError):
                files = {}
        if files:
            await self._hass.async_add_executor_job(self._write, self._cache / "manifest.json", raw)
        else:   # unreachable or unusable: the manifest fetched before (files already downloaded stay usable either way)
            old = await self._hass.async_add_executor_job(self._read, self._cache / "manifest.json")
            try:
                files = manifest_files(json.loads(old.decode("utf-8"))) if old else {}
            except (UnicodeDecodeError, ValueError):
                files = {}
        self._manifest = (time.time(), src, files)
        return files

    async def _stale(self, p: Path, path: str) -> bool:
        """a downloaded example design / popup design the source has changed since (its manifest entry differs): fetched again"""
        if not str(p).startswith(str(self._cache)):
            return False
        e = (await self.manifest()).get(path)
        b = await self._hass.async_add_executor_job(self._read, p)
        return e is not None and b is not None and hashlib.sha256(b).hexdigest() != e["sha256"]

    def _local(self, path: str) -> Path | None:
        for root in (self._shipped, self._cache):
            p = root / path
            try:   # never outside its folder (a link, an encoded "..")
                if p.is_file() and p.resolve().is_relative_to(root.resolve()):
                    return p
            except OSError:
                continue
        return None

    async def list_bytes(self, name: str) -> bytes | None:
        src = self.source()["source"]
        c = self._lists.get(name)
        if c is not None and c[1] == src and time.time() - c[0] < TTL:
            return c[2]
        files = await self.manifest()
        have = lambda p: p in files or (self._shipped / p).is_file() or (self._cache / p).is_file()  # noqa: E731
        out: bytes | None = None
        raw = await self._fetch(src + name, MAX_LIST)
        if raw is not None:
            try:
                d = await self._hass.async_add_executor_job(check_list, name, json.loads(raw.decode("utf-8")), have)
            except (UnicodeDecodeError, ValueError):
                d = None
            if d is not None and d["items"]:
                out = json.dumps(d, ensure_ascii=False).encode("utf-8")
                await self._hass.async_add_executor_job(self._write, self._cache / name, out)
        if out is None:   # the last list fetched, else the one shipped
            out = await self._hass.async_add_executor_job(self._read, self._cache / name) \
                or await self._hass.async_add_executor_job(self._read, self._shipped / name)
        if out is not None:
            self._lists[name] = (time.time(), src, out)
        return out

    async def file(self, path: str) -> Path | None:
        """The local file for an asset path, downloading and checking it first when needed."""
        p = await self._hass.async_add_executor_job(self._local, path)
        if not FILE.match(path):
            return p
        if p is not None and not (path.endswith(".json") and await self._stale(p, path)):
            return p
        lock = self._locks.setdefault(path, asyncio.Lock())
        async with lock:
            p = await self._hass.async_add_executor_job(self._local, path)
            if p is not None and not (path.endswith(".json") and await self._stale(p, path)):
                return p
            e = (await self.manifest()).get(path)
            if e is None:   # not in the manifest kept: perhaps uploaded since — the manifest is fetched again (at most every MISS_TTL s)
                e = (await self.manifest(fresh=True)).get(path)
            if e is None:
                return p
            b = await self._fetch(self.source()["source"] + path, MAX_FILE)
            ext = Path(path).suffix
            if b is None or len(b) != e["size"] or hashlib.sha256(b).hexdigest() != e["sha256"] or not MAGIC[ext](b):
                return p   # the copy kept before (if any) stays in use
            target = self._cache / path
            await self._hass.async_add_executor_job(self._write, target, b)
        self._locks.pop(path, None)
        return target


    async def prefetch(self, value: Any) -> dict[str, int]:
        """OFFLINE: every hosted picture and animation a value (a design's definition) names is downloaded now — a design installed from
        the gallery then draws without the asset source (a file shipped or downloaded before is not fetched again)."""
        want: set[str] = set()

        def walk(v: Any, depth: int) -> None:
            if depth > 40 or len(want) > 400:
                return
            if isinstance(v, str):
                m = ANIM_SRC.match(v) or IMG_SRC.match(v)
                if m:
                    want.add(m.group(1))
            elif isinstance(v, dict):
                for x in v.values():
                    walk(x, depth + 1)
            elif isinstance(v, list):
                for x in v:
                    walk(x, depth + 1)
        walk(value, 0)
        have = missing = 0
        for path in sorted(want):
            if await self.file(path) is not None:
                have += 1
            else:
                missing += 1
        return {"files": have, "missing": missing}


class AssetsView(HomeAssistantView):
    """<static base>/assets/<path>: shipped, downloaded or fetched now (more specific than the static folder, so it answers first)."""
    requires_auth = False
    name = "iniqdash:assets"

    def __init__(self, base: str, hosted: Hosted) -> None:
        self.url = f"{base}/assets/{{path:.+}}"
        self._h = hosted

    async def get(self, request: web.Request, path: str) -> web.StreamResponse:
        if ".." in path or path.startswith("/") or "\\" in path:
            return web.Response(status=404)
        if path in LISTS:
            b = await self._h.list_bytes(path)
            if b is None:
                return web.Response(status=404)
            return web.Response(body=b, content_type="application/json", headers={"Cache-Control": "no-cache"})
        p = await self._h.file(path) if FILE.match(path) else await self._h._hass.async_add_executor_job(self._h._local, path)
        if p is None:
            return web.Response(status=404)
        headers = {"Cache-Control": "no-cache" if path.endswith(".json") else LONG, "X-Content-Type-Options": "nosniff"}
        ext = p.suffix.lower()
        if ext == ".svg":
            headers["Content-Security-Policy"] = SVG_CSP
        if ext in TYPES:
            headers["Content-Type"] = TYPES[ext]
        return web.FileResponse(p, headers=headers)


def _hosted(hass: HomeAssistant) -> Hosted:
    return hass.data[DOMAIN]["hosted"]


def keep_offline(hass: HomeAssistant, value: Any) -> None:
    """OFFLINE: the hosted pictures a saved widget or popup names are downloaded in the background (the save does not wait), so a
    dashboard that shows it keeps working without internet. Pictures shipped or downloaded before are not fetched again."""
    h = hass.data.get(DOMAIN, {}).get("hosted")
    if h is None:
        return

    async def run() -> None:
        try:
            await asyncio.wait_for(h.prefetch(value), 120)
        except Exception:  # noqa: BLE001 — offline, a slow source: what was downloaded stays, the rest is fetched when shown
            pass
    hass.async_create_background_task(run(), "iniqdash keep offline")


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): "iniqdash/assets/source", vol.Required("source"): vol.Any(str, None)})
@websocket_api.async_response
async def ws_source(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _hosted(hass).set_source(msg["source"]))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/assets/online"})
@websocket_api.async_response
async def ws_online(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Whether Home Assistant reaches the asset source now (designing needs it: the pictures, animations, gallery and designs live
    there). A dashboard never asks: what it shows is shipped or kept locally."""
    h = _hosted(hass)
    try:
        b = await asyncio.wait_for(h._fetch(h.source()["source"] + "manifest.json", MAX_LIST), 8)
    except asyncio.TimeoutError:
        b = None
    connection.send_result(msg["id"], {"online": b is not None and _is_object(b)})


COMMANDS = (ws_source, ws_online)
