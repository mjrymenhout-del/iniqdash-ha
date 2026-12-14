# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""WIDGET STUDIO DESIGN PACKAGES in Home Assistant — the standalone edition's server/StudioPackages.php (format
"iniqdash-studio-widgets", version 2), with the same install / update / reinstall / downgrade / remove rules and the same registry
shape. The browser reads the ZIP (ha/frontend/src/packages.js: entry names, sizes and limits as StudioPackages.php) and sends its
manifest and the names of its pictures; this module checks the manifest exactly as StudioPackages::manifest and writes through the
library (every definition validated by validate.py, as any save).

Own pictures (assets/*.png|jpg|webp used as "package:assets/<name>") cannot be stored in this edition yet: a package whose definitions
use one is refused with error "pictures_unsupported" before anything is written. Packages without own pictures (and every definition
using the built-in image library) install fully.

Websocket API (administrators):
  iniqdash/packages/list     → { packages: [{ id, name, version, description, author, license, collection, widgets: [{ key, id }], requires, installed, updated }] }
  iniqdash/packages/install  { manifest, assets: [names in the ZIP], reinstall? }  → as StudioPackages::install
  iniqdash/packages/remove   { package_id }                                        → as StudioPackages::remove
Registry: .storage/iniqdash.packages { packages: { <id>: { name, version, …, collection, widgets: { key: widget id }, installed, updated } } }
"""
from __future__ import annotations

import asyncio
import copy
from datetime import UTC, datetime
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from . import validate
from .const import DOMAIN, ENGINE_VERSION
from .pkgcheck import ASSET_NAME, ID, _refs, compare, manifest
from .usage import dashboards_using



def _now() -> str:
    return datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")


class Packages:
    """The installed packages (registry) — every widget write goes through the library."""

    def __init__(self, hass: HomeAssistant, library: Any) -> None:
        self._hass = hass
        self._lib = library
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.packages", private=True, atomic_writes=True)
        self.reg: dict[str, dict[str, Any]] = {}
        self._lock = asyncio.Lock()

    async def async_load(self) -> None:
        data = await self._store.async_load() or {}
        out: dict[str, dict[str, Any]] = {}
        for pid, p in (data.get("packages") or {}).items():
            if isinstance(pid, str) and ID.match(pid) and isinstance(p, dict) and isinstance(p.get("widgets"), dict) and isinstance(p.get("version"), str) and isinstance(p.get("name"), str):
                p["widgets"] = {k: w for k, w in p["widgets"].items() if isinstance(k, str) and isinstance(w, str) and validate.ID.match(w)}
                out[pid] = p
        self.reg = out

    async def _write(self) -> None:
        await self._store.async_save({"packages": self.reg})

    def list(self) -> list[dict[str, Any]]:
        keys = ("name", "version", "description", "author", "license", "collection", "installed", "updated")
        out = [{"id": pid, **{k: p.get(k) for k in keys}, "widgets": [{"key": k, "id": w} for k, w in p["widgets"].items()], "requires": p.get("requires")}
               for pid, p in self.reg.items()]
        return sorted(out, key=lambda x: str(x["name"]).lower())

    async def install(self, raw: Any, assets: Any, reinstall: bool) -> dict[str, Any]:
        man, why = manifest(raw)
        if man is None:
            return {"ok": False, "error": "invalid", "detail": why}
        if man["requires"] > ENGINE_VERSION:
            return {"ok": False, "error": "engine_too_old", "required": man["requires"], "current": ENGINE_VERSION}
        async with self._lock:
            prev = self.reg.get(man["id"])
            action = "installed"
            if prev is not None:
                c = compare(man["version"], str(prev["version"]))
                if c < 0:
                    return {"ok": False, "error": "downgrade", "installed": prev["version"], "version": man["version"]}
                if c == 0 and not reinstall:
                    return {"ok": False, "error": "already_installed", "installed": prev["version"]}
                action = "reinstalled" if c == 0 else "updated"
            # the pictures the definitions use must be in the package — and this edition cannot store own pictures yet
            used: set[str] = set()
            for w in man["widgets"]:
                _refs(w["definition"], used)
            names = {a for a in assets if isinstance(a, str) and ASSET_NAME.match(a)} if isinstance(assets, list) else set()
            for f in sorted(used):
                if f not in names:
                    return {"ok": False, "error": "invalid", "detail": f"a definition uses assets/{f}, which the package does not contain"}
            if used:
                return {"ok": False, "error": "pictures_unsupported", "detail": ", ".join(sorted(used))}
            # the collection (by name), every definition checked BEFORE anything is written
            col = next((c["id"] for c in self._lib.all_collections() if c["name"].lower() == man["collection"].lower()), None)
            known = {c["id"] for c in self._lib.all_collections()} | {"c000000000000"}
            for w in man["widgets"]:
                d = copy.deepcopy(w["definition"])
                d["meta"]["collection"] = col or "c000000000000"
                why = validate.check(d, known)
                if why:
                    return {"ok": False, "error": "invalid", "detail": f"{w['key']}: {why}"}
            new = sum(1 for w in man["widgets"] if not (prev and w["key"] in prev["widgets"]))
            if len(self._lib.widgets) + new > validate.MAX_WIDGETS:
                return {"ok": False, "error": "too_many"}
            if col is None:
                r = await self._lib.create_collection(man["collection"])
                if not r.get("ok"):
                    return {"ok": False, "error": "invalid", "detail": f"collection: {r.get('error', '')}"}
                col = r["collection"]["id"]
            mp: dict[str, str] = {}
            done: list[dict[str, str]] = []
            for w in man["widgets"]:
                d = copy.deepcopy(w["definition"])
                d["meta"]["collection"] = col
                wid = (prev or {}).get("widgets", {}).get(w["key"])
                e = self._lib.widgets.get(wid) if wid else None
                r = await (self._lib.save(e["id"], e["revision"], d) if e else self._lib.save(None, None, d))
                if not r.get("ok"):
                    if prev is None:                      # nothing half-done for a NEW install
                        for id0 in mp.values():
                            x = self._lib.widgets.get(id0)
                            if x:
                                await self._lib.delete(x["id"], x["revision"])
                    return {"ok": False, "error": r.get("error", "write_failed"), "detail": f"{w['key']}: {r.get('detail') or ''}"}
                mp[w["key"]] = r["widget"]["id"]
                done.append({"key": w["key"], "id": r["widget"]["id"], "name": str(d["meta"].get("name", ""))})
            kept: list[dict[str, Any]] = []
            if prev is not None:
                used_by, unreadable = await dashboards_using(self._hass)
                for k, wid in prev["widgets"].items():
                    if k in mp or wid not in self._lib.widgets:
                        continue
                    if used_by.get(wid) or unreadable:
                        kept.append({"key": k, "id": wid, "dashboards": used_by.get(wid, []) + unreadable})
                        mp[k] = wid
                    else:
                        await self._lib.delete(wid, self._lib.widgets[wid]["revision"])
            now = _now()
            self.reg[man["id"]] = {"name": man["name"], "version": man["version"], "description": man["description"], "author": man["author"],
                                   "license": man["license"], "requires": {"studioEngine": man["requires"]}, "collection": col, "widgets": mp,
                                   "installed": (prev or {}).get("installed", now), "updated": now}
            await self._write()
        # OFFLINE: the hosted pictures and animations its designs name are downloaded now (a failure never undoes the install:
        # the next time one is drawn it is fetched again)
        offline: dict[str, int] = {"files": 0, "missing": 0}
        hosted = self._hass.data.get(DOMAIN, {}).get("hosted")
        if hosted is not None:
            try:
                offline = await asyncio.wait_for(hosted.prefetch([w["definition"] for w in man["widgets"]]), 120)
            except (TimeoutError, asyncio.TimeoutError):
                offline = {"files": 0, "missing": -1}
        return {"ok": True, "action": action, "package": {"id": man["id"], "name": man["name"], "version": man["version"]},
                "from": (prev or {}).get("version"), "widgets": done, "kept": kept, "offline": offline}

    async def remove(self, pid: Any) -> dict[str, Any]:
        if not isinstance(pid, str) or not ID.match(pid) or pid not in self.reg:
            return {"ok": False, "error": "not_found"}
        async with self._lock:
            p = self.reg[pid]
            used_by, unreadable = await dashboards_using(self._hass)
            in_use = [{"key": k, "id": w, "dashboards": used_by.get(w, []) + unreadable}
                      for k, w in p["widgets"].items() if w in self._lib.widgets and (used_by.get(w) or unreadable)]
            if in_use:
                return {"ok": False, "error": "in_use", "widgets": in_use}
            deleted = []
            for w in p["widgets"].values():
                e = self._lib.widgets.get(w)
                if e and (await self._lib.delete(e["id"], e["revision"])).get("ok"):
                    deleted.append(e["id"])
            del self.reg[pid]
            await self._write()
        return {"ok": True, "package": {"id": pid, "name": p["name"], "version": p["version"]}, "deleted": deleted, "assets": []}


def _pk(hass: HomeAssistant) -> Packages:
    return hass.data[DOMAIN]["packages"]


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/packages/list"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_list(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], {"packages": _pk(hass).list(), "engine": ENGINE_VERSION})


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/packages/install", vol.Required("manifest"): dict,
                                  vol.Optional("assets", default=[]): [str], vol.Optional("reinstall", default=False): bool})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_install(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _pk(hass).install(msg["manifest"], msg["assets"], msg["reinstall"]))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/packages/remove", vol.Required("package_id"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_remove(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _pk(hass).remove(msg["package_id"]))


COMMANDS = (ws_list, ws_install, ws_remove)
