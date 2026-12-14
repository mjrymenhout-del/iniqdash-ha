# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""THE ONLINE GALLERY in Home Assistant — the standalone edition's server/StudioCatalog.php: Home Assistant fetches the catalog
(index.json, the pictures, the ZIPs), checks every index entry (catalogcheck.py — parity: ha/tests/catalog_parity.py), and installs a
package ONLY after its SHA-256 matches the index; then the ZIP is read with the same entry rules as ha/frontend/src/packages.js and
installed through packages.py (the same version check, so an update is an ordinary package update).

Websocket API (administrators):
  iniqdash/catalog/list     { refresh? }          → { ok, source, custom, default, packages: [{ …, preview: bool, installed, update, incompatible, requires }], updates, skipped }
                                                     | { ok: false, error: unreachable | not_found | invalid, detail? }
  iniqdash/catalog/preview  { package_id }        → { ok, data: "data:image/…;base64,…" } | { ok: false, error: not_found }
  iniqdash/catalog/install  { package_id, reinstall? } → as iniqdash/packages/install (+ unreachable · checksum · not_a_package)
  iniqdash/catalog/source   { source: str | null } → { ok, source, custom, default }
"""
from __future__ import annotations

import asyncio
import base64
import hashlib
import io
import json
import re
import time
import zipfile
from typing import Any

import aiohttp
import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store

from . import catalogcheck
from .catalogcheck import MAX_ZIP
from .const import DOMAIN, ENGINE_VERSION
from .pkgcheck import ID, compare

DEFAULT_SOURCE = "https://raw.githubusercontent.com/mjrymenhout-del/iniqdash-dashboard/main/catalog/"   # StudioCatalog::DEFAULT_SOURCE
MAX_INDEX = 512 * 1024
MAX_PREVIEW = 1024 * 1024
TTL = 600
# the ZIP's entries — as ha/frontend/src/packages.js (readPackage) and StudioPackages::install
MAX_ENTRIES, MAX_UNPACKED, MAX_FILE, MAX_MANIFEST = 64, 32 * 1024 * 1024, 5 * 1024 * 1024, 2 * 1024 * 1024
ENTRY = re.compile(r"^(?:iniqdash-design\.json|README\.md|LICENSE|LICENSE\.txt|assets/[A-Za-z0-9][A-Za-z0-9._-]{0,79}\.(?:png|jpe?g|webp))$")
MANIFEST = "iniqdash-design.json"


def mime(b: bytes) -> str | None:
    if b.startswith(b"\xff\xd8\xff"):
        return "image/jpeg"
    if b.startswith(b"\x89PNG\r\n\x1a\n"):
        return "image/png"
    if len(b) > 12 and b.startswith(b"RIFF") and b[8:12] == b"WEBP":
        return "image/webp"
    return None


def read_zip(data: bytes) -> dict[str, Any]:
    """→ { ok, manifest, assets } | { ok: false, error: not_a_package | too_large | invalid, detail? } (runs in an executor)"""
    bad = lambda d=None: {"ok": False, "error": "not_a_package", **({"detail": d} if d else {})}  # noqa: E731
    try:
        z = zipfile.ZipFile(io.BytesIO(data))
        infos = z.infolist()
    except (zipfile.BadZipFile, ValueError, OSError):
        return bad()
    if not 1 <= len(infos) <= MAX_ENTRIES:
        return bad("entries")
    total, names = 0, {}
    for i in infos:
        if i.filename in ("assets/", ""):
            continue
        if not ENTRY.match(i.filename):
            return bad("unexpected file: " + re.sub(r"[^\x20-\x7e]", "?", i.filename)[:80])
        total += i.file_size
        if i.file_size > MAX_FILE or total > MAX_UNPACKED:
            return {"ok": False, "error": "too_large"}
        names[i.filename] = i
    m = names.get(MANIFEST)
    if m is None:
        return bad(f"no {MANIFEST}")
    if m.file_size > MAX_MANIFEST:
        return {"ok": False, "error": "too_large"}
    try:
        raw = z.read(m)
    except (zipfile.BadZipFile, NotImplementedError, OSError, RuntimeError):
        return bad("compression")
    if len(raw) > MAX_MANIFEST:
        return {"ok": False, "error": "too_large"}
    try:
        man = json.loads(raw.decode("utf-8"))
    except (UnicodeDecodeError, ValueError):
        return {"ok": False, "error": "invalid", "detail": f"{MANIFEST} is not JSON"}
    return {"ok": True, "manifest": man, "assets": [n[7:] for n in names if n.startswith("assets/")]}


class Catalog:
    def __init__(self, hass: HomeAssistant, packages: Any, hosted_source: Any = None) -> None:
        self._hass = hass
        self._hosted = hosted_source   # () → the asset source: the gallery is its widgets/ folder (one hosted place)
        self._pk = packages
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.catalog", private=True, atomic_writes=True)
        self._source: str | None = None
        self._cache: dict[str, Any] | None = None
        self._previews: dict[str, tuple[str, bytes]] = {}
        self._lock = asyncio.Lock()

    async def async_load(self) -> None:
        data = await self._store.async_load() or {}
        self._source = catalogcheck.source(data.get("source"))

    def default(self) -> str:
        return self._hosted() + "widgets/" if self._hosted else DEFAULT_SOURCE

    def source(self) -> dict[str, Any]:
        return {"source": self._source or self.default(), "custom": self._source is not None, "default": self.default()}

    async def set_source(self, u: Any) -> dict[str, Any]:
        if u is None or u == "":
            self._source = None
        else:
            s = catalogcheck.source(u)
            if s is None:
                return {"ok": False, "error": "invalid", "detail": "an http(s) address, e.g. " + self.default()}
            self._source = s
        await self._store.async_save({"source": self._source} if self._source else {})
        self._cache = None
        return {"ok": True, **self.source()}

    async def _fetch(self, url: str, mx: int, timeout: int = 20) -> tuple[bytes | None, str | None]:
        try:
            async with async_get_clientsession(self._hass).get(url, timeout=aiohttp.ClientTimeout(total=timeout), max_redirects=3,
                                                               headers={"User-Agent": "IniqDash"}) as r:
                if r.status != 200:
                    return None, "not_found" if r.status == 404 else "unreachable"
                buf = bytearray()
                async for chunk in r.content.iter_chunked(65536):
                    buf += chunk
                    if len(buf) > mx:
                        return None, "too_large"
                return bytes(buf), None
        except (aiohttp.ClientError, asyncio.TimeoutError, ValueError):
            return None, "unreachable"

    async def _load(self, refresh: bool) -> dict[str, Any]:
        src = self.source()["source"]
        c = self._cache
        if not refresh and c is not None and c["asked"] == src and time.time() - c["fetched"] < TTL:
            return {"ok": True, **{k: v for k, v in c.items() if k != "asked"}}
        asked = src
        raw, err = await self._fetch(src + "index.json", MAX_INDEX)
        if raw is None and err == "not_found" and not src.endswith("/widgets/"):
            # the address of the hosted folder itself (…/assets/): its gallery is the widgets/ folder in it
            raw, err2 = await self._fetch(src + "widgets/index.json", MAX_INDEX)
            if raw is not None:
                src = src + "widgets/"
            else:
                err = err2 if err2 != "not_found" else err
        if raw is None:
            return {"ok": False, "error": "not_found" if err == "not_found" else "unreachable", "source": src}
        try:
            parsed = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, ValueError):
            parsed = None
        idx, why = catalogcheck.index(parsed)
        if idx is None:
            return {"ok": False, "error": "invalid", "detail": why, "source": src}
        self._cache = {"source": src, "asked": asked, "fetched": int(time.time()), **idx}
        return {"ok": True, **{k: v for k, v in self._cache.items() if k != "asked"}}

    async def list(self, refresh: bool) -> dict[str, Any]:
        r = await self._load(refresh)
        if not r["ok"]:
            return {**r, **self.source()}
        have = {p["id"]: p["version"] for p in self._pk.list()}
        out = []
        for e in r["packages"]:
            inst = have.get(e["id"])
            x = {k: v for k, v in e.items() if k not in ("zip", "sha256")}
            bad = e.get("requires") is not None and e["requires"] > ENGINE_VERSION
            x.update(preview=e["preview"] is not None, installed=inst, incompatible=bad, update=not bad and inst is not None and compare(e["version"], inst) > 0)
            out.append(x)
        return {"ok": True, **{k: v for k, v in r.items() if k not in ("ok", "packages")}, "packages": out,
                "updates": sum(1 for x in out if x["update"]), **self.source()}

    async def _find(self, pid: Any) -> dict[str, Any] | None:
        if not isinstance(pid, str) or not ID.match(pid):
            return None
        r = await self._load(False)
        for e in r["packages"] if r["ok"] else []:
            if e["id"] == pid:
                return {**e, "source": r["source"]}
        return None

    async def preview(self, pid: Any) -> dict[str, Any]:
        e = await self._find(pid)
        if e is None or e["preview"] is None:
            return {"ok": False, "error": "not_found"}
        key = hashlib.sha256(f"{e['source']}{e['preview']}@{e['version']}".encode()).hexdigest()
        hit = self._previews.get(key)
        if hit is None:
            b, _ = await self._fetch(e["source"] + e["preview"], MAX_PREVIEW)
            m = mime(b) if b else None
            if m is None:
                return {"ok": False, "error": "not_found"}
            if len(self._previews) > 200:
                self._previews.clear()
            hit = self._previews[key] = (m, b)
        return {"ok": True, "data": f"data:{hit[0]};base64,{base64.b64encode(hit[1]).decode('ascii')}"}

    async def install(self, pid: Any, reinstall: bool) -> dict[str, Any]:
        e = await self._find(pid)
        if e is None:
            return {"ok": False, "error": "not_found"}
        if e.get("requires") is not None and e["requires"] > ENGINE_VERSION:
            return {"ok": False, "error": "engine_too_old", "required": e["requires"], "current": ENGINE_VERSION}
        async with self._lock:
            b, err = await self._fetch(e["source"] + e["zip"], MAX_ZIP, 60)
            if b is None:
                return {"ok": False, "error": "too_large" if err == "too_large" else "unreachable"}
            if len(b) != e["size"] or hashlib.sha256(b).hexdigest() != e["sha256"]:
                return {"ok": False, "error": "checksum"}
            z = await self._hass.async_add_executor_job(read_zip, b)
            if not z["ok"]:
                return z
            m = z["manifest"]
            if not isinstance(m, dict) or not isinstance(m.get("package"), dict) or m["package"].get("id") != e["id"]:
                return {"ok": False, "error": "invalid", "detail": "the package is not " + e["id"]}
            return await self._pk.install(m, z["assets"], reinstall)


def _cat(hass: HomeAssistant) -> Catalog:
    return hass.data[DOMAIN]["catalog"]


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/catalog/list", vol.Optional("refresh", default=False): bool})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_list(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _cat(hass).list(msg["refresh"]))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/catalog/preview", vol.Required("package_id"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_preview(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _cat(hass).preview(msg["package_id"]))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/catalog/install", vol.Required("package_id"): str,
                                  vol.Optional("reinstall", default=False): bool})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_install(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _cat(hass).install(msg["package_id"], msg["reinstall"]))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/catalog/source", vol.Required("source"): vol.Any(str, None)})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_source(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _cat(hass).set_source(msg["source"]))


COMMANDS = (ws_list, ws_preview, ws_install, ws_source)
