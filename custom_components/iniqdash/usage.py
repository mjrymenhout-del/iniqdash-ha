# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""Which Home Assistant dashboards place a LINKED copy of a library widget (a card `type: custom:iniqdash-widget` with `widget: <id>`,
not detached) — the standalone edition's StudioWidgets::usage. Read-only: every dashboard's configuration is read through Home
Assistant's own Lovelace objects (storage and YAML dashboards); nothing is written. A dashboard that cannot be read counts as using
every widget (a delete is refused rather than risk leaving its cards without a design)."""
from __future__ import annotations

import logging
from typing import Any

from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)
CARD = "custom:iniqdash-widget"


def _walk(v: Any, found: set[str]) -> None:
    if isinstance(v, dict):
        if v.get("type") == CARD and isinstance(v.get("widget"), str) and v.get("detached") is not True:
            found.add(v["widget"])
        for x in v.values():
            _walk(x, found)
    elif isinstance(v, list):
        for x in v:
            _walk(x, found)


async def dashboards_using(hass: HomeAssistant) -> tuple[dict[str, list[dict[str, str]]], list[dict[str, str]]]:
    """→ ({ widget id: [{ id, name }] }, [{ id, name } of dashboards that could not be read])"""
    data = hass.data.get("lovelace")
    dashboards = getattr(data, "dashboards", None) or (data.get("dashboards") if isinstance(data, dict) else None) or {}
    used: dict[str, list[dict[str, str]]] = {}
    unreadable: list[dict[str, str]] = []
    for url_path, dash in list(dashboards.items()):
        meta = getattr(dash, "config", None) or {}
        ref = {"id": url_path or "lovelace", "name": str(meta.get("title") or ("Overview" if url_path is None else url_path))}
        try:
            cfg = await dash.async_load(False)
        except Exception as err:  # noqa: BLE001 — ConfigNotFound (never edited: the auto-generated default) or unreadable
            if type(err).__name__ == "ConfigNotFound":
                continue
            _LOGGER.debug("dashboard %s not readable: %s", ref["id"], err)
            unreadable.append(ref)
            continue
        found: set[str] = set()
        _walk(cfg, found)
        for wid in found:
            used.setdefault(wid, []).append(ref)
    return used, unreadable
