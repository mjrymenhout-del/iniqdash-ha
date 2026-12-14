# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""IniqDash Widget Studio for Home Assistant (private alpha).

  * the Widget Studio panel in the sidebar (administrators only; in its own iframe: the standalone Studio runs unchanged there)
  * the IniqDash Widget card on every dashboard (loaded as an extra frontend module — no resource to add by hand)
  * the widget library: a Store + a websocket API with Home Assistant's own authentication (library.py)
  * design packages (v2 ZIP, as the standalone edition): install, update, export, remove (packages.py)
  * the online gallery: browse, install and update ready-made designs (catalog.py)
  * popups: reusable objects with a permanent id, referred to by id from cards and taps (popups.py)
  * hosted assets: the image library and the animations are downloaded when first used, their lists kept fresh (hosted.py)
"""
from __future__ import annotations

import gzip
import hashlib
from pathlib import Path

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import DOMAIN, PANEL_ELEMENT, PANEL_URL, STATIC_URL, VERSION
from .library import COMMANDS, Library
from .catalog import COMMANDS as CATALOG_COMMANDS, Catalog
from .hosted import COMMANDS as HOSTED_COMMANDS, AssetsView, Hosted
from .packages import COMMANDS as PACKAGE_COMMANDS, Packages
from .popups import COMMANDS as POPUP_COMMANDS, Popups

FRONTEND = Path(__file__).parent / "frontend"


def _build_tag() -> str:
    """8 hex characters of a SHA-256 over the bundles: the three entries and the chunks they share (they include every shared component)."""
    h = hashlib.sha256()
    for p in sorted(FRONTEND.glob("iniqdash-*.js")):
        h.update(p.name.encode())
        h.update(p.read_bytes())
    return h.hexdigest()[:8]


# the text files worth compressing (pictures and fonts are compressed already)
_PACK = {".js", ".css", ".json", ".svg", ".html", ".txt"}


def _precompress() -> int:
    """A .gz copy beside every text file of the frontend (written once; again only when the file is newer than its copy).

    Home Assistant's static files are served by aiohttp, which sends a precompressed sibling to a browser that accepts gzip: the
    bundles travel about four times smaller. A folder that cannot be written (read-only install) simply keeps sending the plain files."""
    n = 0
    for p in FRONTEND.rglob("*"):
        if p.suffix not in _PACK or not p.is_file() or p.stat().st_size < 1024:
            continue
        gz = p.with_name(p.name + ".gz")
        try:
            if gz.is_file() and gz.stat().st_mtime >= p.stat().st_mtime:
                continue
            tmp = gz.with_name(gz.name + ".tmp")
            tmp.write_bytes(gzip.compress(p.read_bytes(), 9, mtime=0))
            tmp.replace(gz)
            n += 1
        except OSError:
            return n
    return n


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    data = hass.data.setdefault(DOMAIN, {})
    if "library" not in data:
        lib = Library(hass)
        await lib.async_load()
        data["library"] = lib
        pk = Packages(hass, lib)
        await pk.async_load()
        data["packages"] = pk
        hosted = Hosted(hass, FRONTEND)
        await hosted.async_load()
        data["hosted"] = hosted
        cat = Catalog(hass, pk, lambda: hosted.source()["source"])   # the gallery: the widgets/ folder of the asset source
        await cat.async_load()
        data["catalog"] = cat
        pop = Popups(hass)   # popups: reusable objects with a permanent id (popups.py)
        await pop.async_load()
        data["popups"] = pop
        for cmd in (*COMMANDS, *PACKAGE_COMMANDS, *CATALOG_COMMANDS, *HOSTED_COMMANDS, *POPUP_COMMANDS):
            websocket_api.async_register_command(hass, cmd)
        # the URL carries the version AND a hash of the bundles: a new build (even under the same version) is never served from a
        # browser's cache — the files are sent with long cache headers
        data["base"] = f"{STATIC_URL}/{VERSION}-{await hass.async_add_executor_job(_build_tag)}"
        await hass.async_add_executor_job(_precompress)
        await hass.http.async_register_static_paths([StaticPathConfig(data["base"], str(FRONTEND), True)])
        # the pictures and animations: shipped, downloaded before, or fetched from the asset source now (hosted.py)
        hass.http.register_view(AssetsView(data["base"], hosted))
    base = data["base"]
    data["cards_url"] = f"{base}/iniqdash-cards.js"
    frontend.add_extra_js_url(hass, data["cards_url"])
    await panel_custom.async_register_panel(
        hass, frontend_url_path=PANEL_URL, webcomponent_name=PANEL_ELEMENT, sidebar_title="IniqDash Studio", sidebar_icon="mdi:palette-swatch-variant",
        module_url=f"{base}/iniqdash-studio.js", embed_iframe=True, require_admin=True, config={"version": VERSION})
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    data = hass.data.get(DOMAIN, {})
    frontend.async_remove_panel(hass, PANEL_URL, warn_if_unknown=False)
    if "cards_url" in data:
        frontend.remove_extra_js_url(hass, data.pop("cards_url"))
    return True
