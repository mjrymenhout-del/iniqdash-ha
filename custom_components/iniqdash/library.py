# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""The Widget Studio LIBRARY inside Home Assistant: definitions and collections in one Store (.storage/iniqdash.library), the same
entry shape as the standalone edition (server/StudioWidgets.php): { id, revision, created, updated, definition }.

Websocket API (Home Assistant's own authentication; no token, no separate login):
  iniqdash/library                    every signed-in user (cards draw the designs)       → { widgets: [entry…], collections: [{ id, name }] }
  iniqdash/library/subscribe          every signed-in user: { kind: saved | deleted | collections, id?, entry? } per change
  iniqdash/library/save               ADMIN  { widget_id?, revision?, definition }                → { ok, widget } | { ok: false, error, detail?, revision? }
  iniqdash/library/delete             ADMIN  { widget_id, revision }       → { ok } | { ok: false, error: in_use, dashboards } | { ok: false, error, revision? }
  iniqdash/library/usage              ADMIN                                → { usage: { <widget id>: [{ id, name }] }, unreadable: [{ id, name }] }
  iniqdash/library/collection/create  ADMIN  { name }                                      → { ok, collection } | { ok: false, error }
  iniqdash/library/collection/rename  ADMIN  { collection_id, name }                       → { ok, collection } | { ok: false, error }
  iniqdash/library/collection/delete  ADMIN  { collection_id, mode: keep | widgets, to? }  → { ok, deleted, kept, moved, failed }
  iniqdash/library/move               ADMIN  { widget_ids, to }                            → { ok, moved, failed }
  iniqdash/library/delete_many        ADMIN  { widget_ids }                                → { ok, deleted, kept: [{ id, dashboards }], failed }
Collection and widget management follow server/StudioWidgets.php: a widget a dashboard places (linked) is never deleted; the IniqDash
collection cannot be renamed or deleted.
"""
from __future__ import annotations

import asyncio
import copy
import secrets
from datetime import UTC, datetime
from typing import Any, Callable

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store

from . import validate
from .usage import dashboards_using
from .const import DOMAIN, FIRST_PARTY_COLLECTION, STORE_KEY, STORE_VERSION


def _now() -> str:
    return datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ")


class Library:
    """Definitions + collections, persisted; every change announced to the subscribers."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._store: Store[dict[str, Any]] = Store(hass, STORE_VERSION, STORE_KEY, private=True, atomic_writes=True)
        self.widgets: dict[str, dict[str, Any]] = {}
        self.collections: list[dict[str, str]] = []
        self._subs: set[Callable[[dict[str, Any]], None]] = set()
        self._lock = asyncio.Lock()

    async def async_load(self) -> None:
        data = await self._store.async_load() or {}
        self.widgets = {w["id"]: w for w in data.get("widgets", []) if isinstance(w, dict) and validate.ID.match(str(w.get("id", "")))}
        self.collections = [c for c in data.get("collections", []) if isinstance(c, dict) and validate.COLLECTION_ID.match(str(c.get("id", "")))]

    async def _save(self) -> None:
        await self._store.async_save({"widgets": list(self.widgets.values()), "collections": self.collections})

    def all_collections(self) -> list[dict[str, str]]:
        return [dict(FIRST_PARTY_COLLECTION), *[dict(c) for c in self.collections]]

    def snapshot(self) -> dict[str, Any]:
        return {"widgets": copy.deepcopy(list(self.widgets.values())), "collections": self.all_collections()}

    @callback
    def subscribe(self, cb: Callable[[dict[str, Any]], None]) -> Callable[[], None]:
        self._subs.add(cb)
        return lambda: self._subs.discard(cb)

    def _announce(self, event: dict[str, Any]) -> None:
        for cb in list(self._subs):
            cb(event)

    async def save(self, wid: str | None, revision: Any, definition: Any) -> dict[str, Any]:
        async with self._lock:
            why = validate.check(definition, {c["id"] for c in self.all_collections()})
            if why:
                return {"ok": False, "error": "invalid", "detail": why}
            now = _now()
            if wid is None:
                if len(self.widgets) >= validate.MAX_WIDGETS:
                    return {"ok": False, "error": "too_many"}
                wid = "w" + secrets.token_hex(8)
                entry = {"id": wid, "revision": 1, "created": now, "updated": now, "definition": definition}
            else:
                if not isinstance(wid, str) or not validate.ID.match(wid):
                    return {"ok": False, "error": "bad_request"}
                old = self.widgets.get(wid)
                if old is None:
                    return {"ok": False, "error": "not_found"}
                if not isinstance(revision, int) or isinstance(revision, bool) or revision != old["revision"]:
                    return {"ok": False, "error": "conflict", "revision": old["revision"]}
                entry = {"id": wid, "revision": old["revision"] + 1, "created": old["created"], "updated": now, "definition": definition}
            self.widgets[wid] = entry
            await self._save()
        self._announce({"kind": "saved", "id": wid, "entry": copy.deepcopy(entry)})
        return {"ok": True, "widget": copy.deepcopy(entry)}

    async def delete(self, wid: Any, revision: Any, hass: HomeAssistant | None = None) -> dict[str, Any]:
        # a widget placed (linked) on a dashboard is not deleted: its cards would lose their design (the standalone edition's rule)
        if hass is not None and isinstance(wid, str) and wid in self.widgets:
            used, unreadable = await dashboards_using(hass)
            if used.get(wid) or unreadable:
                return {"ok": False, "error": "in_use", "dashboards": used.get(wid, []) + unreadable}
        async with self._lock:
            old = self.widgets.get(wid) if isinstance(wid, str) else None
            if old is None:
                return {"ok": False, "error": "not_found"}
            if not isinstance(revision, int) or revision != old["revision"]:
                return {"ok": False, "error": "conflict", "revision": old["revision"]}
            del self.widgets[wid]
            await self._save()
        self._announce({"kind": "deleted", "id": wid})
        return {"ok": True}

    async def create_collection(self, name: Any) -> dict[str, Any]:
        n = validate.clean_name(name, 40)
        if n is None or "<" in n or ">" in n:
            return {"ok": False, "error": "name_invalid"}
        async with self._lock:
            if any(c["name"].lower() == n.lower() for c in self.all_collections()):
                return {"ok": False, "error": "name_taken"}
            if len(self.collections) >= validate.MAX_COLLECTIONS:
                return {"ok": False, "error": "too_many"}
            col = {"id": "c" + secrets.token_hex(6), "name": n}
            self.collections.append(col)
            await self._save()
        self._announce({"kind": "collections", "collections": self.all_collections()})
        return {"ok": True, "collection": dict(col)}


    # ------------------------------------------------------------------ collection and widget management (StudioWidgets.php)
    def _move_in(self, ids: list[str], to: str, now: str) -> tuple[list[str], list[str], list[dict[str, Any]]]:
        moved: list[str] = []
        failed: list[str] = []
        entries: list[dict[str, Any]] = []
        for wid in dict.fromkeys(x for x in ids if isinstance(x, str)):
            old = self.widgets.get(wid)
            if old is None:
                failed.append(wid)
                continue
            if old["definition"].get("meta", {}).get("collection") == to:
                moved.append(wid)
                continue
            d = copy.deepcopy(old["definition"])
            d["meta"]["collection"] = to
            entry = {**old, "revision": old["revision"] + 1, "updated": now, "definition": d}
            self.widgets[wid] = entry
            entries.append(entry)
            moved.append(wid)
        return moved, failed, entries

    def _name_free(self, n: str, own: str | None = None) -> bool:
        return not any(c["name"].lower() == n.lower() and c["id"] != own for c in self.all_collections())

    async def rename_collection(self, cid: Any, name: Any) -> dict[str, Any]:
        n = validate.clean_name(name, 40)
        if n is None or "<" in n or ">" in n:
            return {"ok": False, "error": "name_invalid"}
        async with self._lock:
            col = next((c for c in self.collections if c["id"] == cid), None)
            if col is None:
                return {"ok": False, "error": "not_found"}
            if not self._name_free(n, cid):
                return {"ok": False, "error": "name_taken"}
            col["name"] = n
            await self._save()
        self._announce({"kind": "collections", "collections": self.all_collections()})
        return {"ok": True, "collection": dict(col)}

    async def move_widgets(self, ids: Any, to: Any) -> dict[str, Any]:
        if not isinstance(ids, list) or len(ids) > validate.MAX_WIDGETS or not isinstance(to, str):
            return {"ok": False, "error": "bad_request"}
        async with self._lock:
            if to not in {c["id"] for c in self.all_collections()}:
                return {"ok": False, "error": "not_found"}
            moved, failed, entries = self._move_in(ids, to, _now())
            if entries:
                await self._save()
        for e in entries:
            self._announce({"kind": "saved", "id": e["id"], "entry": copy.deepcopy(e)})
        return {"ok": True, "moved": moved, "failed": failed}

    async def delete_widgets(self, ids: Any, hass: HomeAssistant) -> dict[str, Any]:
        if not isinstance(ids, list) or len(ids) > validate.MAX_WIDGETS:
            return {"ok": False, "error": "bad_request"}
        used, unreadable = await dashboards_using(hass)
        async with self._lock:
            res = self._delete_in(ids, used, unreadable)
            if res["deleted"]:
                await self._save()
        for wid in res["deleted"]:
            self._announce({"kind": "deleted", "id": wid})
        return {"ok": True, **res}

    def _delete_in(self, ids: list[Any], used: dict[str, list[dict[str, str]]], unreadable: list[dict[str, str]]) -> dict[str, list[Any]]:
        deleted: list[str] = []
        kept: list[dict[str, Any]] = []
        failed: list[Any] = []
        for wid in dict.fromkeys(x for x in ids if isinstance(x, str)):
            if wid not in self.widgets:
                failed.append(wid)
            elif used.get(wid) or unreadable:
                kept.append({"id": wid, "dashboards": used.get(wid, []) + unreadable})
            else:
                del self.widgets[wid]
                deleted.append(wid)
        return {"deleted": deleted, "kept": kept, "failed": failed}

    async def delete_collection(self, cid: Any, mode: Any, to: Any, hass: HomeAssistant) -> dict[str, Any]:
        to = to if isinstance(to, str) and to else FIRST_PARTY_COLLECTION["id"]
        if mode not in ("keep", "widgets") or to == cid:
            return {"ok": False, "error": "bad_request"}
        used, unreadable = await dashboards_using(hass) if mode == "widgets" else ({}, [])
        async with self._lock:
            if not isinstance(cid, str) or cid not in {c["id"] for c in self.collections}:
                return {"ok": False, "error": "not_found"}
            if to not in {c["id"] for c in self.all_collections()}:
                return {"ok": False, "error": "not_found"}
            mine = [w["id"] for w in self.widgets.values() if w["definition"].get("meta", {}).get("collection") == cid]
            res: dict[str, Any] = {"deleted": [], "kept": [], "failed": [], "moved": []}
            if mode == "widgets":
                res.update(self._delete_in(mine, used, unreadable))
                mine = [k["id"] for k in res["kept"]]
            moved, failed, entries = self._move_in(mine, to, _now())
            res["moved"] = moved
            res["failed"] = res["failed"] + failed
            if not res["failed"]:
                self.collections = [c for c in self.collections if c["id"] != cid]
            await self._save()
        for wid in res["deleted"]:
            self._announce({"kind": "deleted", "id": wid})
        for e in entries:
            self._announce({"kind": "saved", "id": e["id"], "entry": copy.deepcopy(e)})
        self._announce({"kind": "collections", "collections": self.all_collections()})
        return {"ok": not res["failed"], **({"error": "write_failed"} if res["failed"] else {"id": cid}), **res}


def _lib(hass: HomeAssistant) -> Library:
    return hass.data[DOMAIN]["library"]


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library"})
@callback
def ws_library(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], _lib(hass).snapshot())


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    @callback
    def forward(event: dict[str, Any]) -> None:
        connection.send_message(websocket_api.event_message(msg["id"], event))

    connection.subscriptions[msg["id"]] = _lib(hass).subscribe(forward)
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library/save", vol.Optional("widget_id"): vol.Any(None, str),
                                  vol.Optional("revision"): vol.Any(None, int), vol.Required("definition"): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    r = await _lib(hass).save(msg.get("widget_id"), msg.get("revision"), msg["definition"])
    if isinstance(r, dict) and r.get("ok"):
        from .hosted import keep_offline   # (here: the module stays importable without Home Assistant, for the parity tests)
        keep_offline(hass, msg["definition"])
    connection.send_result(msg["id"], r)


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library/delete", vol.Required("widget_id"): str, vol.Required("revision"): int})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _lib(hass).delete(msg["widget_id"], msg["revision"], hass))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library/usage"})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_usage(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    used, unreadable = await dashboards_using(hass)
    connection.send_result(msg["id"], {"usage": used, "unreadable": unreadable})


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library/collection/create", vol.Required("name"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_create_collection(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _lib(hass).create_collection(msg["name"]))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library/collection/rename", vol.Required("collection_id"): str, vol.Required("name"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_rename_collection(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _lib(hass).rename_collection(msg["collection_id"], msg["name"]))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library/collection/delete", vol.Required("collection_id"): str,
                                  vol.Required("mode"): vol.In(["keep", "widgets"]), vol.Optional("to"): vol.Any(str, None)})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete_collection(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _lib(hass).delete_collection(msg["collection_id"], msg["mode"], msg.get("to"), hass))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library/move", vol.Required("widget_ids"): [str], vol.Required("to"): str})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_move(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _lib(hass).move_widgets(msg["widget_ids"], msg["to"]))


@websocket_api.websocket_command({vol.Required("type"): "iniqdash/library/delete_many", vol.Required("widget_ids"): [str]})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_delete_many(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _lib(hass).delete_widgets(msg["widget_ids"], hass))


COMMANDS = (ws_library, ws_subscribe, ws_save, ws_delete, ws_usage, ws_create_collection, ws_rename_collection, ws_delete_collection, ws_move, ws_delete_many)
