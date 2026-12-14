# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""IniqDash Widget Studio: one confirmation step, no options (single instance: the manifest)."""
from __future__ import annotations

from typing import Any

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import DOMAIN


class IniqDashConfigFlow(ConfigFlow, domain=DOMAIN):
    """Set up IniqDash Widget Studio."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(title="IniqDash Widget Studio", data={})
        return self.async_show_form(step_id="user")
