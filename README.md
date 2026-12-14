# IniqDash Widget Studio for Home Assistant

Design your own animated dashboard widgets in **Widget Studio**, use ready-made widgets, and build popups, a bottom bar and a radial menu,
all inside Home Assistant.

> **Beta.** This is a test version. Please report what works and what does not (see *Feedback* below).

## Requirements

- Home Assistant **2026.12.0** or newer
- [HACS](https://hacs.xyz/) for the easy install (or copy the files by hand, see below)
- An administrator account to open Widget Studio. Everyone can use the cards.

## Install with HACS

1. Open **HACS**, then **⋮** (top right) → **Custom repositories**.
2. Paste the address of this repository, choose the type **Integration**, then **Add**.
3. Search HACS for **IniqDash Widget Studio** and open it.
4. **Download**. While IniqDash is in beta, switch on **Show beta versions** in the download dialog (in some HACS versions:
   **⋮** → **Redownload**) and pick the newest version.
5. Restart Home Assistant (**Settings → System → ⏻ → Restart Home Assistant**).
6. **Settings → Devices & services → + Add integration** → **IniqDash Widget Studio** → **Submit**.
7. Refresh the browser tab. **IniqDash Studio** appears in the sidebar.

HACS offers each newer version as an update. Your widgets and popups are kept.

## Install by hand

1. Download the ZIP from the [releases](../../releases) page and unzip it.
2. Copy the folder `custom_components/iniqdash` into your Home Assistant's `config/custom_components/` folder
   (copy the `iniqdash` folder itself, not the whole `custom_components` folder).
3. Restart Home Assistant and add the integration as in steps 6 and 7 above.

The ZIP also holds a step-by-step guide (`INSTALL.md`) for Home Assistant OS with the Samba share app.

## First steps

1. **IniqDash Studio** → **Create a blank widget**, add an element and **Connect to an entity**.
2. **Save**, then **Add to dashboard**.
3. From a dashboard: **Edit dashboard → + Add card → IniqDash Widget** for ready-made widgets, your own designs and popups.
4. **Popups** in the Studio's header makes and manages popups and can keep their buttons on a page of their own.

## Good to know

- No YAML and no resources to add: the cards load by themselves.
- Pictures, animations, example designs and the online gallery are downloaded the first time they are used and then kept, so
  dashboards keep working without internet. Designing needs a connection.
- Design files exported from the IniqDash standalone edition can be imported, and the other way round.
- The integration adds storage files in `config/.storage/` named `iniqdash.*`. Removing the integration leaves your dashboards alone;
  IniqDash cards on them then show a configuration error.

## Feedback

Open an [issue](../../issues) with your Home Assistant version, the browser or app, what you did and what you expected.
Screenshots help. **Never include access tokens, passwords or the contents of `.storage` files.**

## Licence

IniqDash is licensed under the Mozilla Public License 2.0 ([LICENSE](LICENSE)). Copyright © 2026 Marcel Rymenhout and IniqDash
contributors. Fonts and photographs keep their own licences: see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
