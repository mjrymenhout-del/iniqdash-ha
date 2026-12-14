# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""Constants of the IniqDash integration."""
import json
from pathlib import Path

DOMAIN = "iniqdash"
# the version: ONE source, manifest.json (the frontend bundles the same file; ha/package-alpha.sh names the ZIP after it)
VERSION = json.loads((Path(__file__).parent / "manifest.json").read_text(encoding="utf-8"))["version"]
STATIC_URL = f"/{DOMAIN}_static"
PANEL_URL = "iniqdash-studio"
PANEL_ELEMENT = "iniqdash-studio-panel"
STORE_KEY = f"{DOMAIN}.library"
STORE_VERSION = 1
# the Widget Studio engine version (server/StudioWidgets.php ENGINE_VERSION): what a design package may require
ENGINE_VERSION = 4
FIRST_PARTY_COLLECTION = {"id": "iniqdash", "name": "IniqDash"}
