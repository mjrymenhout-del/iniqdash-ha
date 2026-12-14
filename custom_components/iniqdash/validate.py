# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
# Copyright © 2026 Marcel Rymenhout and IniqDash contributors
"""Server-side check of a Widget Studio definition before it is stored.

A complete port of server/StudioWidgets.php::check() and its helpers (checkStyle, checkWhen, checkBinding, walk): the same rules,
limits and messages, rule for rule. ha/tests/validate_parity.py compares the verdict and the message with PHP on every fixture and
on hostile variants. Patterns use re.fullmatch: PHP's `$` also accepts a trailing newline, so Python is, if anything, stricter.

Only administrators can save (websocket require_admin); the shared runtime still treats every stored value as untrusted.
"""
from __future__ import annotations

import json
import math
import re
from typing import Any

MAX_BYTES = 256 * 1024
MAX_WIDGETS = 200
MAX_COLLECTIONS = 100
DEPTH = 12
ID = re.compile(r"^w[0-9a-f]{16}$")
COLLECTION_ID = re.compile(r"^c[0-9a-f]{12}$")
CATEGORIES = ["controls", "climate", "security", "media", "sensors", "energy", "appliances", "people", "time", "navigation"]
_ENTITY = re.compile(r"^[a-z0-9_]+\.[a-z0-9_]+$")
_SLOT = re.compile(r"^s[0-9a-f]{8}$")
_FAMILY = re.compile(r"^[a-z][a-z_]{1,29}$")
_CREDENTIAL = re.compile(r"token|password|passwd|secret|api_?key|authorization|bearer|credential", re.I)
_MARKUP_START = re.compile(r"^\s*<")
_MARKUP_TAG = re.compile(r"<\s*(script|svg|img|iframe|object|embed|link|style)\b", re.I)
_EXEC = re.compile(r"^\s*(javascript|vbscript|data\s*:\s*text/html)\s*:?", re.I)
_CTRL = re.compile(r"[\x00-\x1f\x7f]")


def clean_name(name: Any, maximum: int = 60) -> str | None:
    """Dashboards::cleanName: plain text, whitespace collapsed, 1..maximum characters, no control characters."""
    if not isinstance(name, str):
        return None
    n = re.sub(r"\s+", " ", name).strip()
    if not n or len(n) > maximum or _CTRL.search(n):
        return None
    return n


def _walk(v: Any, depth: int) -> str | None:
    if depth > DEPTH:
        return "nested too deeply"
    if isinstance(v, str):
        if len(v.encode()) > 4000 or _MARKUP_START.search(v) or _MARKUP_TAG.search(v) or _EXEC.search(v):
            return "markup or executable text is not allowed"
        return None
    if isinstance(v, dict):
        for k, x in v.items():
            if k in ("__proto__", "constructor", "prototype") or _CREDENTIAL.search(str(k)):
                return f'reserved or credential-like key "{re.sub(r"[^A-Za-z0-9_]", "?", str(k))[:30]}"'
            why = _walk(x, depth + 1)
            if why:
                return why
        return None
    if isinstance(v, list):
        if len(v) > 200:
            return "unexpected list"
        for x in v:
            why = _walk(x, depth + 1)
            if why:
                return why
        return None
    if isinstance(v, float) and not math.isfinite(v):
        return "not a finite number"
    if v is None or isinstance(v, (bool, int, float)):
        return None
    return "unexpected value"


def _int(v: Any) -> bool:
    return isinstance(v, int) and not isinstance(v, bool)


def _num(v: Any, lo: float, hi: float) -> bool:
    return isinstance(v, (int, float)) and not isinstance(v, bool) and lo <= v <= hi


def _m(pattern: str, v: Any) -> bool:
    return isinstance(v, str) and re.fullmatch(pattern, v) is not None


def _keys_ok(o: dict, allowed: set[str]) -> bool:
    return not (set(o) - allowed)


ACTIONS = ["toggle", "turn_on", "turn_off", "trigger", "open", "close", "stop", "lock", "unlock", "play", "pause", "play_pause", "next",
           "previous", "power", "start", "dock", "cancel", "finish", "brightness", "position", "volume", "set_value", "set_temperature",
           "percentage", "select_option", "set_hvac_mode", "set_preset_mode", "set_fan_mode", "source", "arm_home", "arm_away", "arm_night", "disarm"]
BLENDS = ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light",
          "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
_PROP = r"p[0-9a-f]{8}"
_SLOT_P = r"s[0-9a-f]{8}"
_ENTITY_P = r"[a-z0-9_]+\.[a-z0-9_]+"
_ATTR = r"[A-Za-z0-9_]{1,64}"
_NAME = r"[A-Za-z][A-Za-z0-9_]{0,39}"
_INSTANCE = r"[a-z][a-z0-9-]{0,40}-[0-9]{1,4}"
_KEY = r"[A-Za-z][A-Za-z0-9]{0,40}"


def _label(v: Any, most: int = 40) -> bool:
    """cleanName + at most `most` characters + no < or > (slots, properties, modes, settings)"""
    return clean_name(v) is not None and len(v) <= most and not re.search(r"[<>]", v)


def _scalar_set(st: Any) -> bool:
    if not isinstance(st, dict) or not 1 <= len(st) <= 8:
        return False
    for k, v in st.items():
        if not _m(_KEY, str(k)):
            return False
        if not (isinstance(v, (bool, int, float)) or (isinstance(v, str) and len(v.encode()) <= 400 and not re.search(r"[<>]", v))):
            return False
    return True


def _check_style(s: Any) -> bool:
    if not isinstance(s, dict):
        return False

    def colour(v: Any) -> bool:
        return _m(r"#[0-9a-fA-F]{6}", v) or _m(r"[a-z][a-z0-9-]{1,40}", v)

    def shadow(sh: Any) -> bool:
        return (isinstance(sh, dict) and _keys_ok(sh, {"x", "y", "blur", "spread", "color", "opacity", "inset"})
                and ("color" not in sh or colour(sh["color"]))
                and all(f not in sh or _num(sh[f], -200, 200) for f in ("x", "y", "blur", "spread", "opacity")))

    for k, v in s.items():
        if k == "opacity":
            ok = _num(v, 0, 100)
        elif k == "blend":
            ok = isinstance(v, str) and v in BLENDS
        elif k == "blur":
            ok = _num(v, 0, 40)
        elif k == "clip":
            ok = isinstance(v, bool)
        elif k == "clipTo":
            ok = _m(_INSTANCE, v)
        elif k in ("radius", "radiusTL", "radiusTR", "radiusBR", "radiusBL"):
            ok = _num(v, 0, 400)
        elif k == "shadows":
            ok = isinstance(v, list) and len(v) <= 6 and all(shadow(sh) for sh in v)
        else:
            ok = False
        if not ok:
            return False
    return True


def _check_when(w: Any, prop_ids: set[str], mode_ids: set[str]) -> bool:
    if not isinstance(w, list) or not 1 <= len(w) <= 8:
        return False
    for r in w:
        if isinstance(r, dict) and "mode" in r:
            if not _keys_ok(r, {"mode", "set"}) or not isinstance(r["mode"], str) or r["mode"] not in mode_ids or not _scalar_set(r.get("set")):
                return False
            continue
        if not isinstance(r, dict) or not _keys_ok(r, {"property", "test", "value", "set"}):
            return False
        val = r.get("value")
        if (not isinstance(r.get("property"), str) or r["property"] not in prop_ids
                or r.get("test") not in ("is", "not", "above", "below", "in", "has")
                or not ((isinstance(val, str) and len(val) <= 60 and not re.search(r"[<>]", val)) or (isinstance(val, (int, float)) and not isinstance(val, bool)))
                or not _scalar_set(r.get("set"))):
            return False
    return True


def _check_binding(b: Any, at: str) -> str | None:
    if not isinstance(b, dict) or not _keys_ok(b, {"source", "slot", "shared", "property", "unit", "unitText", "inputs", "action"}):
        return f"{at}: binding: source, property, slot, shared, inputs, action"
    if "property" in b:
        a = b.get("action")
        if (not _m(_PROP, b["property"]) or b.get("source") != "ha" or not _keys_ok(b, {"source", "property", "unit", "unitText", "action"})
                or ("unit" in b and b["unit"] not in ("hide", "override"))
                or ("unitText" in b and (not isinstance(b["unitText"], str) or len(b["unitText"]) > 12 or re.search(r"[<>\x00-\x1f]", b["unitText"])))
                or ("action" in b and (not isinstance(a, dict) or not _keys_ok(a, {"action"}) or a.get("action") not in ACTIONS))):
            return f"{at}: binding: {{ source: ha, property, unit?, unitText?, action? }}"
        return None
    slot = "slot" in b
    if slot and not _m(_SLOT_P, b["slot"]):
        return f"{at}: binding.slot: an entity slot id"
    if "shared" in b and (b["shared"] is not True or not slot):
        return f"{at}: binding.shared: true, with a slot"
    src = b.get("source")
    if (src if src is not None else "preview") not in ("preview", "ha"):
        return f"{at}: binding.source: preview or ha"
    ins = b.get("inputs")
    ins = {} if ins is None else ins
    if not isinstance(ins, dict) or len(ins) > 12:
        return f"{at}: binding.inputs must be an object"
    for role, x in ins.items():
        w = f'{at}: input "{re.sub(r"[^A-Za-z0-9_]", "?", str(role))[:24]}"'
        if not _m(r"[a-z][A-Za-z0-9]{0,23}", str(role)) or not isinstance(x, dict) or not _keys_ok(x, {"entity", "read", "attribute", "unit", "unitText"}):
            return f"{w}: entity, read, attribute, unit, unitText"
        if ("entity" in x) if slot else (not isinstance(x.get("entity"), str) or len(x["entity"]) > 120 or not _m(_ENTITY_P, x["entity"])):
            return f"{w}: a slot binding names no entity (each placed copy assigns it)" if slot else f"{w}: a Home Assistant entity is required"
        read = x.get("read")
        read = "state" if read is None else read
        if read not in ("state", "attribute", "derived"):
            return f"{w}: read: state, attribute or derived"
        if read != "state" and not _m(_ATTR, x.get("attribute")):
            return f"{w}: an attribute is required"
        if "unit" in x and x["unit"] not in ("entity", "hide", "override"):
            return f"{w}: unit: entity, hide or override"
        if "unitText" in x and (not isinstance(x["unitText"], str) or len(x["unitText"]) > 12 or re.search(r"[<>\x00-\x1f]", x["unitText"])):
            return f"{w}: unit text: up to 12 characters"
    if b.get("action") is not None:
        a = b["action"]
        if (not isinstance(a, dict) or not _keys_ok(a, {"entity", "action"}) or a.get("action") not in ACTIONS
                or ("entity" in a and (slot or not isinstance(a["entity"], str) or len(a["entity"]) > 120 or not _m(_ENTITY_P, a["entity"])))):
            return f"{at}: binding.action: one of {', '.join(ACTIONS)} (and an entity)"
    return None


def check(d: Any, allowed_collections: set[str]) -> str | None:
    """None when the definition may be stored; else the reason (the PHP wording). allowed_collections: as StudioWidgets::save."""
    why = _check(d)
    if why:
        return why
    col = d["meta"].get("collection")
    if not isinstance(col, str) or col not in allowed_collections:
        return "meta.collection: choose an existing collection (or create one)"
    if len(json.dumps(d, ensure_ascii=False, separators=(",", ":")).encode()) > MAX_BYTES:
        return "too large"
    return None


def _check(d: Any) -> str | None:
    """StudioWidgets::check"""
    if not isinstance(d, dict):
        return "not a widget definition (expected an object)"
    if set(d) - {"schema", "meta", "canvas", "slots", "properties", "modes", "settings", "components"}:
        return "unknown key in the definition"
    if "schema" in d and not (_int(d["schema"]) and d["schema"] == 2):
        return "schema: 2"
    props_only = _int(d.get("schema")) and d.get("schema") == 2
    m = d.get("meta")
    if not isinstance(m, dict) or set(m) - {"name", "collection", "category", "description", "icon"}:
        return "meta: name, collection, category, description, icon"
    if clean_name(m.get("name")) is None:
        return "meta.name: plain text, 1–60 characters"
    if "collection" in m and not _m(r"[a-z][a-z0-9-]{0,39}", m["collection"]):
        return "meta.collection: a collection id"
    if not isinstance(m.get("category"), str) or m["category"] not in CATEGORIES:
        return "meta.category: one of " + ", ".join(CATEGORIES)
    desc = m.get("description")
    desc = "" if desc is None else desc
    if not isinstance(desc, str) or len(desc) > 200 or re.search(r"[\x00-\x09\x0b-\x1f\x7f<>]", desc):
        return "meta.description: plain text, up to 200 characters"
    if not _m(r"(?:mdi|bi):[a-z0-9-]{1,64}", m.get("icon")):
        return "meta.icon: a Material Design Icon (mdi:…)"
    c = d.get("canvas")
    if (not isinstance(c, dict) or not _int(c.get("w")) or not _int(c.get("h")) or not 40 <= c["w"] <= 2000 or not 40 <= c["h"] <= 2000
            or set(c) - {"w", "h", "fit", "minScale"} or ("fit" in c and c["fit"] not in ("fit", "fill"))
            or ("minScale" in c and (not _int(c["minScale"]) or not 20 <= c["minScale"] <= 100))):
        return "canvas: { w, h } in logical px (fit: fit | fill; minScale: 20–100 %)"

    slots = d.get("slots")
    slots = [] if slots is None else slots
    if not isinstance(slots, list) or len(slots) > 24:
        return "slots: a list of at most 24"
    slot_ids: set[str] = set()
    for sl in slots:
        if (not isinstance(sl, dict) or set(sl) - {"id", "label", "family", "preview", "optional"} or not _m(_SLOT_P, sl.get("id"))
                or ("optional" in sl and sl["optional"] is not True)
                or ("family" in sl and not _m(r"[a-z][a-z_]{1,29}", sl["family"]))
                or sl["id"] in slot_ids or not _label(sl.get("label"))
                or ("preview" in sl and (not isinstance(sl["preview"], str) or len(sl["preview"]) > 120 or not _m(_ENTITY_P, sl["preview"])))):
            return "slots: { id, label (1–40), family?, preview? (an entity id), optional? (true) }"
        slot_ids.add(sl["id"])

    props = d.get("properties")
    props = [] if props is None else props
    if not isinstance(props, list) or len(props) > 48:
        return "properties: a list of at most 48"
    prop_ids: set[str] = set()
    prop_names: set[str] = set()
    for p in props:
        read = (p.get("read") if p.get("read") is not None else "state") if isinstance(p, dict) else None
        if (not isinstance(p, dict) or set(p) - {"id", "name", "group", "read", "attribute"} or not _m(_PROP, p.get("id"))
                or p["id"] in prop_ids or not _label(p.get("name")) or p["name"].strip().lower() in prop_names
                or not isinstance(p.get("group"), str) or p["group"] not in slot_ids
                or read not in ("state", "attribute", "derived") or (read != "state" and not _m(_ATTR, p.get("attribute")))
                or (read == "state" and "attribute" in p)):
            return "properties: { id, name (1–40, unique), group (a source group), read, attribute? }"
        prop_ids.add(p["id"])
        prop_names.add(p["name"].strip().lower())

    modes = d.get("modes")
    modes = [] if modes is None else modes
    if not isinstance(modes, list) or len(modes) > 16:
        return "modes: a list of at most 16"
    mode_ids: set[str] = set()
    for md in modes:
        if (not isinstance(md, dict) or set(md) - {"id", "name", "property", "words"} or not _m(r"m[0-9a-f]{8}", md.get("id"))
                or md["id"] in mode_ids or not _label(md.get("name"))
                or not isinstance(md.get("property"), str) or md["property"] not in prop_ids
                or ("words" in md and (not isinstance(md["words"], str) or len(md["words"]) > 120 or re.search(r"[<>]", md["words"])))):
            return "modes: { id, name (1–40), property (one of the widget's properties), words? (≤ 120) }"
        mode_ids.add(md["id"])

    lst = d.get("components")
    if not isinstance(lst, list) or len(lst) > 40:
        return "components: a list of at most 40"
    ids: set[str] = set()
    names: set[str] = set()
    for i, x in enumerate(lst):
        at = f"component {i + 1}"
        if not isinstance(x, dict) or set(x) - {"id", "name", "type", "x", "y", "w", "h", "config", "data", "binding", "locked", "hidden", "group",
                                                 "showWhen", "when", "rotate", "style", "pin", "tap"}:
            return f"{at}: unknown key"
        for k in ("locked", "hidden"):
            if k in x and x[k] is not True:
                return f"{at}: {k} must be true when present"
        if "group" in x and not _m(r"g[0-9]{1,4}", x["group"]):
            return f"{at}: group: a Studio group id"
        if not _m(r"[a-z][a-z0-9-]{1,40}", x.get("type")):
            return f"{at}: a component type is required"
        if not _m(_INSTANCE, x.get("id")) or x["id"] in ids:
            return f"{at}: a unique instance id is required"
        ids.add(x["id"])
        if "name" in x and (not _m(_NAME, x["name"]) or x["name"].lower() in names):
            return f"{at}: name: a unique name (letters, digits, _; starting with a letter)"
        if "name" in x:
            names.add(x["name"].lower())
        if "rotate" in x and not _num(x["rotate"], -360, 360):
            return f"{at}: rotate: degrees, -360 to 360"
        pin = x.get("pin")
        if "pin" in x and (not isinstance(pin, dict) or set(pin) - {"h", "v"}
                           or ("h" in pin and pin["h"] not in ("left", "right", "stretch", "center", "scale"))
                           or ("v" in pin and pin["v"] not in ("top", "bottom", "stretch", "center", "scale"))):
            return f"{at}: pin: {{ h: left | right | stretch | center | scale, v: top | bottom | stretch | center | scale }}"
        tap = x.get("tap")
        # on tap: { page: a page id } · { open: "details" | "popup" } (the widget's entity details · the popup its host assigned)
        tap_ok = isinstance(tap, dict) and ((list(tap) == ["page"] and _m(r"[A-Za-z0-9_-]{1,60}", tap["page"]))
                                            or (list(tap) == ["open"] and isinstance(tap["open"], str) and tap["open"] in ("details", "popup")))
        if "tap" in x and not tap_ok:
            return f"{at}: tap: {{ page: a page id }} or {{ open: details | popup }}"
        if "style" in x and not _check_style(x["style"]):
            return f"{at}: style: opacity 0-100, blend (a CSS blend mode), blur 0-40, shadows (up to 6), clip, radius / corner radii 0-400"
        for k in ("x", "y", "w", "h"):
            if not _num(x.get(k), 0, 2000) or not _int(x.get(k)):
                return f"{at}: {k} must be a whole number of logical px"
        for k in ("config", "data"):
            if k in x and not isinstance(x[k], dict):
                return f"{at}: {k} must be an object"
        b = x.get("binding")
        if "binding" in x:
            why = _check_binding(b, at)
            if why:
                return why
        if props_only and "binding" in x and "property" not in b:
            return f"{at}: binding: a widget property (schema 2 has no other binding)"
        if isinstance(b, dict) and "property" in b and b["property"] not in prop_ids:
            return f"{at}: binding.property: one of the widget's properties"
        if isinstance(b, dict) and "slot" in b and b["slot"] not in slot_ids:
            return f"{at}: binding.slot: one of the definition's entity slots"
        if "when" in x and not _check_when(x["when"], prop_ids, mode_ids):
            return (f"{at}: when: up to 8 rules {{ property (one of the widget's), test (is | in | has | not | above | below), value, "
                    "set: { configuration key: value } }")
        sw = x.get("showWhen")
        if "showWhen" in x:
            control_form = isinstance(sw, dict) and list(sw) == ["control", "is"] and _m(_INSTANCE, sw["control"]) and _m(r"[A-Za-z0-9_-]{1,60}", sw["is"])
            prop_form = isinstance(sw, dict) and list(sw) == ["property"] and isinstance(sw["property"], str) and sw["property"] in prop_ids
            if not control_form and not prop_form:
                return f"{at}: showWhen: {{ property: one of the widget's properties }}"

    settings = d.get("settings")
    settings = [] if settings is None else settings
    if not isinstance(settings, list) or len(settings) > 24:
        return "settings: a list of at most 24"
    set_ids: set[str] = set()
    for st in settings:
        if (not isinstance(st, dict) or set(st) - {"id", "label", "component", "key"} or not _m(r"k[0-9a-f]{8}", st.get("id"))
                or st["id"] in set_ids or not _label(st.get("label"))
                or not isinstance(st.get("component"), str) or st["component"] not in ids or not _m(_KEY, st.get("key"))):
            return "settings: { id, label (1–40), component (one of its components), key (a configuration key) }"
        set_ids.add(st["id"])
    return _walk(d, 0)
