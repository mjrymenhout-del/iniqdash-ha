# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""POPUPS — independent, reusable objects with a permanent id (docs/HA-WIDGET-STUDIO-ARCHITECTURE-AUDIT.md §35).

A popup lives HERE, not inside a dashboard card: { id: "p" + 12 hex, revision, created, updated, config: { name, layout, pages, … } }
(the same configuration a popup card has always had — ha/frontend/src/popup-card.js checkPopup). A dashboard refers to it by id:
  · a popup card (its dashboard button):   { type: custom:iniqdash-popup, popup_id: <id> }
  · an IniqDash widget's tap:              popup: { id: <id> }
  · any Home Assistant card's action:      { action: fire-dom-event, iniqdash_popup_id: <id> }
  · an IniqDash action (radial segment, bottom-bar button, widget interaction): { type: popup, popup: <id> } — also inside another popup
so a popup survives renaming, restarts and widget updates. A popup used by a dashboard is not deleted without `force` (the answer
names the dashboards); with force its references show "This popup was removed".

MIGRATION (on request — iniqdash/popups/migrate): every popup card of a storage dashboard that still carries its own configuration
becomes a stored popup and the card is rewritten to { popup_id }; widget taps that named it (popup: { card: <name> }) are rewritten to
its id. Before a dashboard is written its configuration is kept in .storage/iniqdash.popups (backups) and can be restored.

Websocket API:
  iniqdash/popups/list        every signed-in user → { popups: [entry] }
  iniqdash/popups/subscribe   every signed-in user → { kind: saved | deleted, id, entry? } per change
  iniqdash/popups/save        ADMIN { popup_id?, revision?, config } → { ok, popup } | { ok: false, error: invalid | conflict | not_found | too_many | name_taken }
  iniqdash/popups/delete      ADMIN { popup_id, force?, replace_with?, unlink? } → { ok, dashboards } | { ok: false, error: in_use, dashboards }
                              a popup in use: refused unless force (its cards then say "This popup was removed"), replace_with (every
                              reference now names that popup) or unlink (its cards are taken off the dashboards, taps lose it) — the
                              dashboards are written with a backup first
  iniqdash/popups/usage       ADMIN → { usage: { <id>: [{ id, name }] }, unreadable, legacy: [{ id, name, cards }] }
  iniqdash/popups/migrate     ADMIN → { ok, popups: n, dashboards: [{ id, name }], failed: [...] }
"""
from __future__ import annotations

import asyncio
import copy
import json
import logging
import re
import secrets
from collections.abc import Callable
from datetime import UTC, datetime
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_LOGGER = logging.getLogger(__name__)
CARD = "custom:iniqdash-popup"
WIDGET = "custom:iniqdash-widget"
ID = re.compile(r"^p[0-9a-f]{12}$")
MAX_POPUPS = 500
MAX_BYTES = 256 * 1024
LAYOUTS = ("single", "tabs", "pages")
SIZES = ("small", "medium", "large", "full")
COLUMNS = (12, 8, 6, 4, 3)
# the card-level keys that are not part of a popup (Home Assistant's own: layout options, visibility…)
CARD_KEYS = {"type", "popup_id", "grid_options", "layout_options", "visibility", "view_layout"}


def _now() -> str:
    return datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")


LOOK_MAX = 8192     # a background (the shared IniqLook): the tab bar (tabs_look) and a page / tab (look) — popup-card.js LOOK_MAX


def _look_ok(v: Any) -> bool:
    if v is None:
        return True
    if not isinstance(v, dict):
        return False
    try:
        return len(json.dumps(v, separators=(",", ":"), ensure_ascii=False)) <= LOOK_MAX
    except (TypeError, ValueError):
        return False


def check(c: Any) -> str | None:
    """A popup's configuration: the structure popup-card.js checkPopup accepts (the browser checks every field again)."""
    if not isinstance(c, dict):
        return "a popup configuration (an object)"
    try:
        if len(json.dumps(c)) > MAX_BYTES:
            return "too large (over 256 KB)"
    except (TypeError, ValueError):
        return "not JSON"
    name = c.get("name")
    if not isinstance(name, str) or not name.strip() or len(name) > 60:
        return "name: 1 to 60 characters"
    if c.get("layout") is not None and c["layout"] not in LAYOUTS:
        return "layout: single, tabs or pages"
    if c.get("size") is not None and c["size"] not in SIZES:
        return "size: small, medium, large or full"
    for key, lo, hi in (("width", 300, 1600), ("height", 200, 1200)):    # a custom size in pixels (popup-card.js WMIN … HMAX)
        v = c.get(key)
        if v is not None and (not isinstance(v, int) or isinstance(v, bool) or not lo <= v <= hi):
            return f"{key}: {lo} to {hi} (pixels)"
    if c.get("header") is not None and c["header"] != "none":
        return "header: none (or left out)"
    for key, hi, unit in (("dim", 90, "%"), ("blur", 20, "pixels")):    # behind the popup (popup-card.js checkPopup)
        v = c.get(key)
        if v is not None and (not isinstance(v, int) or isinstance(v, bool) or not 0 <= v <= hi):
            return f"{key}: 0 to {hi} ({unit})"
    if "outside_close" in c and c["outside_close"] is not False:
        return "outside_close: false (or left out)"
    if "mobile_position" in c and c["mobile_position"] not in ("top", "center", "full"):
        return "mobile_position: top, center or full (or left out)"
    if not _look_ok(c.get("tabs_look")):
        return f"tabs_look: a background (an object, up to {LOOK_MAX} bytes)"
    pages = c.get("pages")
    if pages is not None:
        if not isinstance(pages, list) or len(pages) > 12:
            return "pages: up to 12"
        for i, p in enumerate(pages):
            if not isinstance(p, dict):
                return f"pages[{i}]: a page"
            if not _look_ok(p.get("look")):
                return f"pages[{i}].look: a background (an object, up to {LOOK_MAX} bytes)"
            cards = p.get("cards", [])
            if not isinstance(cards, list) or len(cards) > 40:
                return f"pages[{i}].cards: up to 40"
            for j, x in enumerate(cards):
                ok = isinstance(x, dict) and ((isinstance(x.get("card"), dict) and isinstance(x["card"].get("type"), str))
                                              or (isinstance(x.get("widget"), dict) and isinstance(x["widget"].get("type"), str)))
                if not ok:
                    return f"pages[{i}].cards[{j}]: {{ card: {{ type, … }} }} or {{ widget: {{ type, … }} }}"
                if x.get("columns") is not None and x["columns"] not in COLUMNS:
                    return f"pages[{i}].cards[{j}].columns: 12, 8, 6, 4 or 3"
                if x.get("rows") is not None and (not isinstance(x["rows"], int) or isinstance(x["rows"], bool) or not 1 <= x["rows"] <= 24):
                    return f"pages[{i}].cards[{j}].rows: 1 to 24"
    return None


def clean(c: dict[str, Any]) -> dict[str, Any]:
    """the popup itself (without the card-level keys)"""
    return {k: copy.deepcopy(v) for k, v in c.items() if k not in CARD_KEYS}


POPUP_ID = re.compile(r"^p[0-9a-f]{12}$")


def refs(v: Any, out: set[str]) -> None:
    """every popup id a dashboard configuration refers to"""
    if isinstance(v, dict):
        if isinstance(v.get("popup_id"), str):
            out.add(v["popup_id"])
        if isinstance(v.get("iniqdash_popup_id"), str):
            out.add(v["iniqdash_popup_id"])
        p = v.get("popup")
        if v.get("type") == WIDGET and isinstance(p, dict) and isinstance(p.get("id"), str):
            out.add(p["id"])
        # an IniqDash action ({ type: popup, popup }: bottom bar, radial) or a simple widget's gesture ({ action: popup, popup })
        if (v.get("type") == "popup" or v.get("action") == "popup") and isinstance(p, str) and POPUP_ID.match(p):
            out.add(p)
        for x in v.values():
            refs(x, out)
    elif isinstance(v, list):
        for x in v:
            refs(x, out)


def _relink_actions(v: Any, old: str, new: str | None) -> bool:
    """IniqDash actions ({ type: popup, popup }), simple widgets' gestures ({ action: popup, popup }) and widget taps (popup: { id }) naming `old` → `new` (None: the action does nothing)"""
    hit = False
    if isinstance(v, dict):
        p = v.get("popup")
        if v.get("type") == "popup" and p == old:
            hit = True
            if new is None:
                v.pop("popup")
                v["type"] = "demo"
            else:
                v["popup"] = new
        elif v.get("action") == "popup" and p == old:
            hit = True
            if new is None:
                v.pop("popup")
                v["action"] = "none"
            else:
                v["popup"] = new
        elif isinstance(p, dict) and p.get("id") == old:
            hit = True
            if new is None:
                v.pop("popup")
            else:
                p["id"] = new
        for x in list(v.values()):
            hit = _relink_actions(x, old, new) or hit
    elif isinstance(v, list):
        for x in v:
            hit = _relink_actions(x, old, new) or hit
    return hit


def legacy_cards(v: Any, out: list[dict[str, Any]]) -> None:
    """popup cards that still carry their own configuration (no popup_id)"""
    if isinstance(v, dict):
        if v.get("type") == CARD and not isinstance(v.get("popup_id"), str):
            out.append(v)
            return
        for x in v.values():
            legacy_cards(x, out)
    elif isinstance(v, list):
        for x in v:
            legacy_cards(x, out)


def _dashboards(hass: HomeAssistant) -> dict[Any, Any]:
    data = hass.data.get("lovelace")
    return getattr(data, "dashboards", None) or (data.get("dashboards") if isinstance(data, dict) else None) or {}


def _ref(url_path: Any, dash: Any) -> dict[str, str]:
    meta = getattr(dash, "config", None) or {}
    return {"id": url_path or "lovelace", "name": str(meta.get("title") or ("Overview" if url_path is None else url_path))}


class Popups:
    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.popups", private=True, atomic_writes=True)
        self.popups: dict[str, dict[str, Any]] = {}
        self.backups: list[dict[str, Any]] = []
        self._subs: set[Callable[[dict[str, Any]], None]] = set()
        self._lock = asyncio.Lock()

    async def async_load(self) -> None:
        d = await self._store.async_load() or {}
        self.popups = {p["id"]: p for p in d.get("popups", []) if isinstance(p, dict) and ID.match(str(p.get("id", ""))) and isinstance(p.get("config"), dict)}
        self.backups = [b for b in d.get("backups", []) if isinstance(b, dict)][-20:]

    async def _save(self) -> None:
        await self._store.async_save({"popups": list(self.popups.values()), "backups": self.backups[-20:]})

    @callback
    def subscribe(self, cb: Callable[[dict[str, Any]], None]) -> Callable[[], None]:
        self._subs.add(cb)
        return lambda: self._subs.discard(cb)

    def _announce(self, e: dict[str, Any]) -> None:
        for cb in list(self._subs):
            cb(e)

    def snapshot(self) -> list[dict[str, Any]]:
        return copy.deepcopy(sorted(self.popups.values(), key=lambda p: str(p["config"].get("name", "")).lower()))

    def taken(self, name: Any, except_id: Any = None) -> bool:
        """another popup already has this name (trimmed, any case): names are unique for the user, whatever the ids do"""
        n = str(name or "").strip().lower()
        return bool(n) and any(p["id"] != except_id and str(p["config"].get("name") or "").strip().lower() == n for p in self.popups.values())

    def free_name(self, base: Any) -> str:
        """base, or "base 2", "base 3"… — the first name no popup has"""
        b = str(base or "").strip()[:56] or "Popup"
        if not self.taken(b):
            return b
        for i in range(2, 1000):
            if not self.taken(f"{b} {i}"):
                return f"{b} {i}"
        return b

    async def save(self, pid: Any, revision: Any, config: Any, announce: bool = True, free_name: bool = False) -> dict[str, Any]:
        why = check(config)
        if why:
            return {"ok": False, "error": "invalid", "detail": why}
        cfg = clean(config)
        async with self._lock:
            now = _now()
            if self.taken(cfg.get("name"), pid if isinstance(pid, str) else None):
                if not free_name:
                    return {"ok": False, "error": "name_taken", "detail": "another popup already has this name"}
                cfg["name"] = self.free_name(cfg["name"])
            if pid is None:
                if len(self.popups) >= MAX_POPUPS:
                    return {"ok": False, "error": "too_many"}
                pid = "p" + secrets.token_hex(6)
                entry = {"id": pid, "revision": 1, "created": now, "updated": now, "config": cfg}
            else:
                old = self.popups.get(pid) if isinstance(pid, str) else None
                if old is None:
                    return {"ok": False, "error": "not_found"}
                if revision is not None and revision != old["revision"]:
                    return {"ok": False, "error": "conflict", "revision": old["revision"]}
                entry = {"id": pid, "revision": old["revision"] + 1, "created": old["created"], "updated": now, "config": cfg}
            self.popups[pid] = entry
            await self._save()
        if announce:
            self._announce({"kind": "saved", "id": pid, "entry": copy.deepcopy(entry)})
        return {"ok": True, "popup": copy.deepcopy(entry)}

    async def usage(self) -> dict[str, Any]:
        used: dict[str, list[dict[str, str]]] = {}
        unreadable: list[dict[str, str]] = []
        legacy: list[dict[str, Any]] = []
        for url_path, dash in list(_dashboards(self._hass).items()):
            ref = _ref(url_path, dash)
            try:
                cfg = await dash.async_load(False)
            except Exception as err:  # noqa: BLE001 — ConfigNotFound (never edited) or unreadable
                if type(err).__name__ != "ConfigNotFound":
                    unreadable.append(ref)
                continue
            found: set[str] = set()
            refs(cfg, found)
            for pid in found:
                used.setdefault(pid, []).append(ref)
            old: list[dict[str, Any]] = []
            legacy_cards(cfg, old)
            if old:
                legacy.append({**ref, "cards": len(old), "names": [str(c.get("name") or "Popup") for c in old][:20],
                               "storage": getattr(dash, "mode", "storage") != "yaml"})
        # a popup opened from inside ANOTHER popup (a radial segment or a widget's action in it)
        for other in list(self.popups.values()):
            found = set()
            refs(other["config"], found)
            for pid in found - {other["id"]}:
                used.setdefault(pid, []).append({"id": f"popup:{other['id']}", "name": f"Popup · {other['config'].get('name') or 'Popup'}"})
        return {"usage": used, "unreadable": unreadable, "legacy": legacy}

    async def relink(self, old: str, new: str | None) -> list[dict[str, str]]:
        """every storage dashboard: references to `old` → `new` (None: the cards that showed it are removed, taps fall back to nothing)"""
        changed = []
        for url_path, dash in list(_dashboards(self._hass).items()):
            if getattr(dash, "mode", "storage") == "yaml":
                continue
            try:
                cfg = await dash.async_load(False)
            except Exception:  # noqa: BLE001
                continue
            hit = [False]

            def walk(v: Any) -> Any:
                if isinstance(v, dict):
                    if v.get("type") == CARD and v.get("popup_id") == old:
                        hit[0] = True
                        if new is None:
                            return None
                        v["popup_id"] = new
                    p = v.get("popup")
                    if v.get("type") == WIDGET and isinstance(p, dict) and p.get("id") == old:
                        hit[0] = True
                        if new is None:
                            v.pop("popup")
                        else:
                            p["id"] = new
                    if v.get("type") == "popup" and v.get("popup") == old:
                        hit[0] = True
                        if new is None:
                            v.pop("popup")
                            v["type"] = "demo"
                        else:
                            v["popup"] = new
                    if v.get("action") == "popup" and v.get("popup") == old:   # a simple widget's gesture
                        hit[0] = True
                        if new is None:
                            v.pop("popup")
                            v["action"] = "none"
                        else:
                            v["popup"] = new
                    if v.get("iniqdash_popup_id") == old:
                        hit[0] = True
                        if new is None:
                            return {"action": "none"} if v.get("action") == "fire-dom-event" else v
                        v["iniqdash_popup_id"] = new
                    for k in list(v):
                        r = walk(v[k])
                        if r is None:
                            del v[k]
                        else:
                            v[k] = r
                    return v
                if isinstance(v, list):
                    return [y for y in (walk(x) for x in v) if y is not None]
                return v
            before = copy.deepcopy(cfg)
            cfg = walk(cfg)
            if not hit[0]:
                continue
            ref = _ref(url_path, dash)
            self.backups.append({"dashboard": ref["id"], "at": _now(), "config": before})
            try:
                await dash.async_save(cfg)
                changed.append(ref)
            except Exception as err:  # noqa: BLE001
                _LOGGER.warning("popup relink: dashboard %s not written: %s", ref["id"], err)
        # links inside the other stored popups (a radial segment or a widget's action in a popup)
        for other in list(self.popups.values()):
            if other["id"] != old and _relink_actions(other["config"], old, new):
                other["revision"] += 1
                other["updated"] = _now()
                changed.append({"id": f"popup:{other['id']}", "name": f"Popup · {other['config'].get('name') or 'Popup'}"})
                self._announce({"kind": "saved", "id": other["id"], "entry": copy.deepcopy(other)})
        if changed:
            await self._save()
        return changed

    async def delete(self, pid: Any, force: bool, replace: Any = None, unlink: bool = False) -> dict[str, Any]:
        if not isinstance(pid, str) or pid not in self.popups:
            return {"ok": False, "error": "not_found"}
        if replace is not None and (replace == pid or replace not in self.popups):
            return {"ok": False, "error": "not_found"}
        if replace is not None or unlink:
            changed = await self.relink(pid, replace)
            force = True
        else:
            changed = []
        if not force:
            u = await self.usage()
            if u["usage"].get(pid):
                return {"ok": False, "error": "in_use", "dashboards": u["usage"][pid]}
        async with self._lock:
            if pid not in self.popups:
                return {"ok": False, "error": "not_found"}
            del self.popups[pid]
            await self._save()
        self._announce({"kind": "deleted", "id": pid})
        return {"ok": True, "dashboards": changed}

    async def migrate(self) -> dict[str, Any]:
        """every storage dashboard: its popup cards with their own configuration → stored popups, linked by id (a backup first)"""
        made, changed, failed = 0, [], []
        for url_path, dash in list(_dashboards(self._hass).items()):
            if getattr(dash, "mode", "storage") == "yaml":
                continue
            ref = _ref(url_path, dash)
            try:
                cfg = await dash.async_load(False)
            except Exception:  # noqa: BLE001
                continue
            old: list[dict[str, Any]] = []
            legacy_cards(cfg, old)
            if not old:
                continue
            before = copy.deepcopy(cfg)
            names: dict[str, str] = {}
            for card in old:
                own = clean(card)
                if not isinstance(own.get("name"), str) or not own["name"].strip():
                    own["name"] = "Popup"
                r = await self.save(None, None, own, free_name=True)
                if not r["ok"]:
                    failed.append({**ref, "name": own.get("name"), "error": r.get("detail") or r.get("error")})
                    continue
                pid = r["popup"]["id"]
                made += 1
                names.setdefault(own["name"].strip().lower(), pid)
                keep = {k: card[k] for k in ("grid_options", "layout_options", "visibility", "view_layout") if k in card}
                card.clear()
                card.update({"type": CARD, "popup_id": pid, **keep})

            def relink(v: Any) -> None:   # widget taps that named a popup card → its id
                if isinstance(v, dict):
                    p = v.get("popup")
                    if v.get("type") == WIDGET and isinstance(p, dict) and isinstance(p.get("card"), str) and p["card"].strip().lower() in names:
                        v["popup"] = {"id": names[p["card"].strip().lower()]}
                    if isinstance(v.get("iniqdash_popup"), str) and v["iniqdash_popup"].strip().lower() in names:
                        v["iniqdash_popup_id"] = names[v.pop("iniqdash_popup").strip().lower()]
                    for x in v.values():
                        relink(x)
                elif isinstance(v, list):
                    for x in v:
                        relink(x)
            relink(cfg)
            self.backups.append({"dashboard": ref["id"], "at": _now(), "config": before})
            try:
                await dash.async_save(cfg)
                changed.append(ref)
            except Exception as err:  # noqa: BLE001 — the popups stay stored; the dashboard keeps its own cards
                _LOGGER.warning("popup migration: dashboard %s not written: %s", ref["id"], err)
                failed.append({**ref, "error": "write_failed"})
            await self._save()
        return {"ok": not failed, "popups": made, "dashboards": changed, "failed": failed}


def _pop(hass: HomeAssistant) -> Popups:
    return hass.data[DOMAIN]["popups"]


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/popups/list"})
@callback
def ws_list(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], {"popups": _pop(hass).snapshot()})


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/popups/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    @callback
    def forward(event: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], event))

    connection.subscriptions[msg["id"]] = _pop(hass).subscribe(forward)
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/popups/save", vol.Optional("popup_id"): vol.Any(None, str),
                                  vol.Optional("revision"): vol.Any(None, int), vol.Required("config"): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    r = await _pop(hass).save(msg.get("popup_id"), msg.get("revision"), msg["config"])
    if isinstance(r, dict) and r.get("ok"):
        from .hosted import keep_offline   # (here: the module stays importable without Home Assistant, for the parity tests)
        keep_offline(hass, msg["config"])
    connection.send_result(msg["id"], r)


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/popups/delete", vol.Required("popup_id"): str, vol.Optional("force", default=False): bool,
                                  vol.Optional("replace_with"): str, vol.Optional("unlink", default=False): bool})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _pop(hass).delete(msg["popup_id"], msg["force"], msg.get("replace_with"), msg["unlink"]))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/popups/usage"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_usage(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _pop(hass).usage())


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/popups/migrate"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_migrate(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _pop(hass).migrate())


COMMANDS = (ws_list, ws_subscribe, ws_save, ws_delete, ws_usage, ws_migrate)
