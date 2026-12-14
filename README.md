<p align="center">
  <img src="images/hero.jpg" alt="IniqDash Widget Studio for Home Assistant" width="100%">
</p>

<p align="center">
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=mjrymenhout-del&repository=iniqdash-ha&category=integration"><img src="images/add-button.png" alt="Add to my Home Assistant" height="56"></a>
  <a href="../../releases"><img src="images/btn-releases.png" alt="Releases" height="56"></a>
</p>

<p align="center">
  <b>Design your own dashboard widgets and room popups, right inside Home Assistant.</b><br>
  A visual designer, 45+ ready-made widgets, popups and a bottom bar. No YAML, no CSS.
</p>

> **Beta.** IniqDash Widget Studio is in public beta. Please try it and [tell us what you find](../../issues).

---

## Design it in the Studio

**IniqDash Studio** sits in your sidebar. Drop elements on a canvas (values, gauges, sliders, buttons, pictures, charts and
animations), connect them to your devices in a few clicks, and save. Your widget is now a card you can put on any dashboard.

<p align="center"><img src="images/studio.jpg" alt="Adding elements in Widget Studio" width="100%"></p>
<p align="center"><img src="images/studio-connect.jpg" alt="Connecting an element to a sensor" width="100%"></p>

## Popups for every room

A popup is a window of widgets and cards that any widget opens with a tap: a room, the security overview, the media corner.
A picture header with the room's temperature, tabs with live badges, and your devices right underneath.

<table>
  <tr>
    <td width="50%"><img src="images/room-popup.jpg" alt="A room popup with the devices that are on"></td>
    <td width="50%"><img src="images/room-lights.jpg" alt="The Lights tab of a room popup"></td>
  </tr>
</table>

Build popups in a full-screen editor: drag cards, resize them, add tabs or swipe pages, and preview them on a desktop, tablet or
phone. Start from a ready-made popup design with your own devices filled in, or from scratch.

<p align="center"><img src="images/popup-editor.jpg" alt="The popup editor" width="100%"></p>
<p align="center"><img src="images/popup-designs.jpg" alt="Ready-made popup designs" width="100%"></p>

## Everything in one card

Add **IniqDash Widget** from the card picker and choose: your own **animated widgets**, **simple widgets** (light, thermostat,
media, energy, security, weather…), a **popup** or a **bottom bar**. Every setting sits in one tidy editor.

<p align="center"><img src="images/start.jpg" alt="The IniqDash Widget card's start page" width="100%"></p>

<table>
  <tr>
    <td width="50%"><img src="images/bottom-bar.jpg" alt="A floating bottom bar"></td>
    <td width="50%"><img src="images/image-library.jpg" alt="The built-in image library"></td>
  </tr>
  <tr>
    <td>A <b>bottom bar</b> that floats over your dashboard: open a popup, go to a page or switch a device.</td>
    <td>A built-in <b>image library</b> of rooms, devices and appliances for picture tiles and popup headers.</td>
  </tr>
</table>

## Highlights

- **Visual designer.** Widgets with values, gauges, sliders, charts, pictures and animations, connected to any entity.
- **45+ ready-made widgets.** Lights, climate, covers, media, locks, energy, solar, batteries, weather, calendar, cameras, robots and more.
- **Popups.** One page, tabs or swipe pages, opened from any widget. A **Popups page** keeps them all in one place.
- **Bottom bar and radial menu.** Navigation that floats over your dashboard.
- **Fits Home Assistant.** Every card follows Home Assistant's grid and sections; dashboards keep working without internet.
- **Share designs.** Export widgets and popups as files; import designs from the IniqDash standalone edition and back.

## Install

You need **Home Assistant 2026.12** or newer and an administrator account to design. Everyone can use the cards.

### From the Marketplace

1. Click **Add to my Home Assistant** above, or open **Settings → Marketplace**, choose **Add from link**, paste
   `https://github.com/mjrymenhout-del/iniqdash-ha` and pick the type **Integration**.
   Adding a repository from a link asks you to connect GitHub once.
2. Open **IniqDash Widget Studio**. While it is in beta: **⋮ → Include pre-releases → Include**.
3. **Install**, then restart Home Assistant.
4. **Settings → Devices & services → + Add integration → IniqDash Widget Studio → Submit.**
5. Refresh the browser tab. **IniqDash Studio** appears in the sidebar.

New versions show up under **Settings → Updates**. Your widgets and popups are kept.

### By hand

1. Download the ZIP from the [releases](../../releases) page and unzip it.
2. Copy the folder `custom_components/iniqdash` into your `config/custom_components/` folder (the `iniqdash` folder itself, not the
   whole `custom_components` folder).
3. Restart Home Assistant and continue with step 4 above.

The ZIP also holds a step-by-step guide (`INSTALL.md`) for Home Assistant OS with the Samba share app.

## First steps

1. **IniqDash Studio → Create a blank widget.** Add an element and **Connect to an entity**.
2. **Save**, then **Add to dashboard**.
3. On any dashboard: **Edit dashboard → + Add card → IniqDash Widget**.
4. **Popups** in the Studio's header makes your first popup and offers a Popups page to keep them on.

## Good to know

- No YAML and no resources to add: the cards load by themselves.
- Pictures, animations and example designs are downloaded the first time they are used and kept, so dashboards keep working
  offline. Designing needs a connection.
- IniqDash adds storage files named `iniqdash.*` in `config/.storage/`. Uninstalling leaves your dashboards alone; IniqDash cards
  on them then show a configuration error until you remove them.

## Feedback

Open an [issue](../../issues) with your Home Assistant version, the browser or app, what you did and what you expected.
Screenshots help. **Never include access tokens, passwords or the contents of `.storage` files.**

## The IniqDash family

<table>
  <tr>
    <td width="33%" align="center"><a href="https://github.com/mjrymenhout-del/iniqdash-ha"><img src="images/family-widget-studio.jpg" alt="IniqDash Widget Studio"></a><br><b>IniqDash Widget Studio</b><br>For Home Assistant (this repository)</td>
    <td width="33%" align="center"><a href="https://github.com/mjrymenhout-del/iniqdash-dashboard"><img src="images/family-dashboard.jpg" alt="IniqDash Dashboard"></a><br><b>IniqDash Dashboard</b><br>The standalone dashboard, with a live demo</td>
    <td width="33%" align="center"><a href="https://github.com/mjrymenhout-del/iniqdash-assets"><img src="images/family-assets.jpg" alt="IniqDash Assets"></a><br><b>IniqDash Assets</b><br>Pictures, animations and designs</td>
  </tr>
</table>

## Licence

IniqDash is licensed under the Mozilla Public License 2.0 ([LICENSE](LICENSE)). Copyright © 2026 Marcel Rymenhout and IniqDash
contributors. Fonts and photographs keep their own licences: see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
