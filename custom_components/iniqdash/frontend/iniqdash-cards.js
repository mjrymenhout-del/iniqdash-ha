import{a as Ei,b as ae,c as Ci,d as Xt,e as Re,f as ct,g as ht,h as Kt,i as _e,j as je}from"./iniqdash-shared-TBBQVHR4.js";var fo=Ei(Ci());var Fe={button:[{key:"label",type:"text",maxLength:24,label:"Label",group:"look",optional:!0},{key:"showLabel",type:"boolean",label:"Show label",group:"look"},{key:"labelSize",type:"range",min:8,max:72,step:1,label:"Label size",group:"look",unit:"px"},{key:"labelGap",type:"range",min:0,max:40,step:1,label:"Icon–label gap",group:"look",unit:"px"},{key:"icon",type:"mdi",label:"Icon",group:"icon",optional:!0},{key:"style",type:"select",label:"Style",group:"look",options:[{value:"filled",label:"Filled"},{value:"soft",label:"Soft"},{value:"outline",label:"Outline"},{value:"bare",label:"Bare"}]},{key:"shape",type:"select",label:"Shape",group:"look",options:[{value:"circle",label:"Circle"},{value:"rounded",label:"Rounded"},{value:"pill",label:"Pill"}]},{key:"size",type:"range",min:28,max:240,step:1,label:"Button size",group:"look",unit:"px"},{key:"color",type:"color",label:"Button colour",group:"look",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]},{key:"stateLook",type:"select",label:"State appearance",group:"look",options:[{value:"auto",label:"Automatic — on in colour, off restrained"},{value:"fixed",label:"Fixed — the same colours; on ringed, off dimmed"}]},{key:"iconSize",type:"range",min:12,max:120,step:1,label:"Icon size",group:"icon",unit:"px"},{key:"iconColor",type:"color",label:"Icon colour",group:"icon",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]}],toggle:[{key:"label",type:"text",maxLength:24,label:"Label",group:"look",optional:!0},{key:"style",type:"select",label:"Style",group:"look",options:[{value:"filled",label:"Filled"},{value:"soft",label:"Soft"},{value:"outline",label:"Outline"},{value:"bare",label:"Bare"},{value:"switch",label:"Switch"}]},{key:"size",type:"range",min:28,max:240,step:1,label:"Button size",group:"look",unit:"px"},{key:"color",type:"color",label:"Button colour",group:"look",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]},{key:"stateLook",type:"select",label:"State appearance",group:"look",options:[{value:"auto",label:"Automatic — on in colour, off restrained"},{value:"fixed",label:"Fixed — the same colours; on ringed, off dimmed"}]},{key:"icon",type:"mdi",label:"Icon",group:"icon",optional:!0},{key:"iconSize",type:"range",min:12,max:120,step:1,label:"Icon size",group:"icon",unit:"px"},{key:"iconColor",type:"color",label:"Icon colour",group:"icon",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]}],segmented:[{key:"label",type:"text",maxLength:24,label:"Name",group:"content",optional:!0},{key:"options",type:"collection",max:6,label:"Options",group:"content"},{key:"textSize",type:"range",min:8,max:48,step:1,label:"Text size",group:"look",unit:"px"},{key:"iconSize",type:"range",min:12,max:56,step:1,label:"Icon size",group:"look",unit:"px"},{key:"gap",type:"range",min:0,max:24,step:1,label:"Option gap",group:"look",unit:"px"},{key:"padX",type:"range",min:0,max:40,step:1,label:"Horizontal padding",group:"look",unit:"px"},{key:"style",type:"select",label:"Selected option",group:"look",options:[{value:"soft",label:"Soft"},{value:"filled",label:"Filled"},{value:"outline",label:"Outline"},{value:"minimal",label:"Minimal"}]},{key:"shape",type:"select",label:"Shape",group:"look",options:[{value:"pill",label:"Pill"},{value:"rounded",label:"Rounded"}]},{key:"inactive",type:"select",label:"Other options",group:"look",options:[{value:"surface",label:"Surface"},{value:"soft",label:"Soft"},{value:"minimal",label:"Minimal"}]},{key:"color",type:"color",label:"Active colour",group:"look",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]}],information:[{key:"showLabel",type:"boolean",label:"Show label",group:"content"},{key:"label",type:"text",maxLength:24,label:"Label",group:"content",optional:!0},{key:"icon",type:"mdi",label:"Icon",group:"content",optional:!0},{key:"style",type:"select",label:"Style",group:"presentation",options:[{value:"card",label:"Card"},{value:"emphasis",label:"Emphasis"},{value:"minimal",label:"Minimal"}]},{key:"align",type:"select",label:"Text alignment",group:"presentation",options:[{value:"start",label:"Left"},{value:"center",label:"Centre"},{value:"end",label:"Right"}]},{key:"valueSize",type:"range",min:10,max:120,step:1,label:"Value size",group:"presentation",unit:"px"},{key:"labelSize",type:"range",min:8,max:48,step:1,label:"Label size",group:"presentation",unit:"px"},{key:"labelPos",type:"select",label:"Label place",group:"presentation",options:[{value:"below",label:"Below the value"},{value:"above",label:"Above the value"}]},{key:"iconSize",type:"range",min:12,max:120,step:1,label:"Icon size",group:"icon",unit:"px"},{key:"iconPos",type:"select",label:"Icon placement",group:"icon",options:[{value:"start",label:"Beside the value"},{value:"top",label:"Above the value"}]},{key:"iconBg",type:"select",label:"Icon background",group:"icon",options:[{value:"none",label:"None"},{value:"subtle",label:"Subtle"},{value:"accent",label:"Accent"}]},{key:"color",type:"color",label:"Icon colour",group:"icon",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]},{key:"valueColor",type:"select",label:"Value colour",group:"icon",options:[{value:"default",label:"Default"},{value:"icon",label:"Same as the icon"}]},{key:"animation",type:"select",label:"Icon animation",group:"icon",options:[{value:"none",label:"None"},{value:"rotate",label:"Rotate"},{value:"pulse",label:"Pulse"},{value:"breathe",label:"Breathe"},{value:"shake",label:"Shake"},{value:"bounce",label:"Bounce"},{value:"swing",label:"Swing"},{value:"flash",label:"Flash"}]},{key:"animateWhen",type:"select",label:"Animate when",group:"icon",options:[{value:"active",label:"Entity active"},{value:"always",label:"Always"}]}],text:[{key:"mode",type:"select",label:"Mode",group:"ha",options:[{value:"static",label:"Static text"},{value:"value",label:"Home Assistant property"},{value:"clock",label:"Clock (the current date / time)"}]},{key:"text",type:"text",maxLength:120,label:"Text",group:"content",optional:!0},{key:"prefix",type:"text",maxLength:24,label:"Prefix",group:"content",optional:!0},{key:"suffix",type:"text",maxLength:24,label:"Suffix",group:"content",optional:!0},{key:"decimals",type:"select",label:"Decimals",group:"content",options:[{value:"",label:"As reported"},{value:"0",label:"0"},{value:"1",label:"1"},{value:"2",label:"2"},{value:"3",label:"3"}]},{key:"showUnit",type:"boolean",label:"Show the unit (as Home Assistant reports it)",group:"content"},{key:"factor",type:"number",label:"Multiply by",group:"content",optional:!0},{key:"date",type:"select",label:"Show a date / time as",group:"content",options:[{value:"none",label:"Not a date"},{value:"weekday",label:"Weekday (Thu)"},{value:"weekdayLong",label:"Weekday (Thursday)"},{value:"day",label:"Day (5)"},{value:"month",label:"Month (Nov)"},{value:"date",label:"Date (5 Nov)"},{value:"dayDate",label:"Day and date (Thu, Nov 5)"},{value:"longDate",label:"Long date (Thursday 5 November)"},{value:"dotted",label:"Short date (05.11.26)"},{value:"time",label:"Time (06:00)"},{value:"time12",label:"Time (6:00 AM)"},{value:"datetime",label:"Date and time"},{value:"relative",label:"Time ago (2hr 19min)"},{value:"mmss",label:"Seconds as minutes (02:16)"}]},{key:"override",type:"text",maxLength:120,label:"Own text (replaces the value)",group:"content",optional:!0},{key:"fallback",type:"text",maxLength:24,label:"Fallback",group:"content",optional:!0},{key:"font",type:"select",label:"Font",group:"typo",options:[{value:"theme",label:"Dashboard theme"},{value:"system",label:"System"},{value:"rounded",label:"Rounded"},{value:"humanist",label:"Humanist"},{value:"serif",label:"Serif"},{value:"mono",label:"Monospace"},{value:"poppins",label:"Poppins"},{value:"inter",label:"Inter"}]},{key:"fontSize",type:"range",min:6,max:200,step:.5,label:"Font size",group:"typo",unit:"px"},{key:"fontWeight",type:"select",label:"Weight",group:"typo",options:[{value:"300",label:"Light"},{value:"400",label:"Regular"},{value:"500",label:"Medium"},{value:"600",label:"Semibold"},{value:"700",label:"Bold"},{value:"800",label:"Heavy"}]},{key:"align",type:"select",label:"Alignment",group:"typo",options:[{value:"left",label:"Left"},{value:"center",label:"Centre"},{value:"right",label:"Right"}]},{key:"valign",type:"select",label:"Vertical",group:"typo",options:[{value:"top",label:"Top"},{value:"middle",label:"Middle"},{value:"bottom",label:"Bottom"}]},{key:"color",type:"color",label:"Colour",group:"typo",options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]},{key:"opacity",type:"range",min:0,max:100,step:1,label:"Opacity",group:"typo",unit:"%"},{key:"case",type:"select",label:"Letter case",group:"typo",options:[{value:"none",label:"As written"},{value:"capitalize",label:"Capitalised"},{value:"upper",label:"UPPERCASE"},{value:"lower",label:"lowercase"}]},{key:"italic",type:"boolean",label:"Italic",group:"typo"},{key:"runs",type:"collection",max:8,label:"More text after it (own colour, weight, size, superscript)",group:"content"},{key:"wrap",type:"boolean",label:"Wrap long text (up to 3 lines)",group:"typo"},{key:"shadow",type:"boolean",label:"Text shadow (over a picture)",group:"typo"},{key:"lineHeight",type:"range",min:.6,max:3,step:.05,label:"Line height",group:"typo",unit:"×"},{key:"letterSpacing",type:"range",min:-10,max:40,step:.1,label:"Letter spacing",group:"typo",unit:"px"},{key:"background",type:"select",label:"Background",group:"surface",options:[{value:"none",label:"None (transparent)"},{value:"soft",label:"Soft"},{value:"solid",label:"Solid"}]},{key:"bgColor",type:"color",label:"Background colour",group:"surface",options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]},{key:"bgOpacity",type:"range",min:0,max:100,step:1,label:"Background opacity",group:"surface",unit:"%"},{key:"padding",type:"range",min:0,max:80,step:1,label:"Padding",group:"surface",unit:"px"},{key:"radius",type:"range",min:0,max:200,step:1,label:"Corner radius",group:"surface",unit:"px"}],slider:[{key:"label",type:"text",maxLength:24,label:"Name",group:"slider",optional:!0},{key:"track",type:"range",min:6,max:64,step:1,label:"Track thickness",group:"slider",unit:"px"},{key:"handle",type:"range",min:8,max:40,step:1,label:"Handle size",group:"slider",unit:"px"},{key:"color",type:"color",label:"Accent colour",group:"slider",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]},{key:"trackColor",type:"color",label:"Track colour",group:"slider",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]},{key:"handleColor",type:"color",label:"Handle colour",group:"slider",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]},{key:"radius",type:"range",min:0,max:32,step:1,label:"Track corner radius",group:"slider",unit:"px"},{key:"handleShape",type:"select",label:"Handle shape",group:"slider",options:[{value:"round",label:"Round"},{value:"square",label:"Square"}]}],image:[{key:"image",type:"artwork",label:"Image",group:"image",optional:!0},{key:"fit",type:"select",label:"Fit",group:"image",options:[{value:"cover",label:"Fill the frame (crop)"},{value:"contain",label:"Show it whole"},{value:"fill",label:"Stretch"}]},{key:"radius",type:"range",min:0,max:80,step:1,label:"Corner radius",group:"image",unit:"px"},{key:"opacity",type:"range",min:0,max:100,step:1,label:"Opacity",group:"image",unit:"%"},{key:"focusX",type:"range",min:0,max:100,step:1,label:"Crop: horizontal focus",group:"image",optional:!0,unit:"%"},{key:"focusY",type:"range",min:0,max:100,step:1,label:"Crop: vertical focus",group:"image",optional:!0,unit:"%"},{key:"zoom",type:"range",min:20,max:400,step:5,label:"Picture size",group:"image",optional:!0,unit:"%"},{key:"moveX",type:"range",min:-100,max:100,step:1,label:"Move left ↔ right",group:"image",optional:!0,unit:"%"},{key:"moveY",type:"range",min:-100,max:100,step:1,label:"Move up ↕ down",group:"image",optional:!0,unit:"%"}],"image-overlay":[{key:"image",type:"artwork",label:"Image",group:"image",optional:!0},{key:"fit",type:"select",label:"Fit",group:"image",options:[{value:"cover",label:"Fill the frame (crop)"},{value:"contain",label:"Show it whole"},{value:"fill",label:"Stretch"}]},{key:"radius",type:"range",min:0,max:80,step:1,label:"Corner radius",group:"image",unit:"px"},{key:"focusX",type:"range",min:0,max:100,step:1,label:"Crop: horizontal focus",group:"image",optional:!0,unit:"%"},{key:"focusY",type:"range",min:0,max:100,step:1,label:"Crop: vertical focus",group:"image",optional:!0,unit:"%"},{key:"zoom",type:"range",min:20,max:400,step:5,label:"Picture size",group:"image",optional:!0,unit:"%"},{key:"moveX",type:"range",min:-100,max:100,step:1,label:"Move left ↔ right",group:"image",optional:!0,unit:"%"},{key:"moveY",type:"range",min:-100,max:100,step:1,label:"Move up ↕ down",group:"image",optional:!0,unit:"%"},{key:"caption",type:"text",maxLength:60,label:"Caption",group:"content",optional:!0},{key:"align",type:"select",label:"Caption position",group:"content",options:[{value:"bottom",label:"Bottom"},{value:"center",label:"Centre"},{value:"top",label:"Top"}]},{key:"tint",type:"color",label:"Tint colour",group:"look",optional:!0,options:["accent","accent-hot","accent-soft","text-primary","text-secondary","text-muted","surface-primary","surface-secondary","surface-tertiary","control-well","page-bg","border-primary","success","warning","danger","info","neutral","cool","purple","light-warm"]},{key:"tintOpacity",type:"range",min:0,max:100,step:1,label:"Tint strength",group:"look",optional:!0,unit:"%"},{key:"gradient",type:"boolean",label:"Tint as a gradient",group:"look"},{key:"tintFrom",type:"range",min:0,max:95,step:1,label:"Gradient starts at",group:"look",optional:!0,unit:"%"},{key:"textColor",type:"color",label:"Caption colour",group:"look",optional:!0,options:["accent","accent-hot","accent-soft","text-primary","text-secondary","text-muted","surface-primary","surface-secondary","surface-tertiary","control-well","page-bg","border-primary","success","warning","danger","info","neutral","cool","purple","light-warm"]},{key:"textSize",type:"range",min:8,max:80,step:1,label:"Caption size",group:"look",optional:!0,unit:"px"}],icon:[{key:"icon",type:"mdi",label:"Icon",group:"content",optional:!0},{key:"iconSize",type:"range",min:8,max:240,step:1,label:"Icon size",group:"icon",unit:"px"},{key:"color",type:"color",label:"Icon colour",group:"icon",optional:!0,options:["accent","accent-hot","light-warm","warning","success","info","cool","danger","purple","neutral"]},{key:"iconBg",type:"select",label:"Icon background",group:"icon",options:[{value:"none",label:"None"},{value:"subtle",label:"Subtle"},{value:"accent",label:"Accent"}]},{key:"animation",type:"select",label:"Icon animation",group:"icon",options:[{value:"none",label:"None"},{value:"rotate",label:"Rotate"},{value:"pulse",label:"Pulse"},{value:"breathe",label:"Breathe"},{value:"shake",label:"Shake"},{value:"bounce",label:"Bounce"},{value:"swing",label:"Swing"},{value:"flash",label:"Flash"}]},{key:"animateWhen",type:"select",label:"Animate when",group:"icon",options:[{value:"active",label:"Entity active"},{value:"always",label:"Always"}]}]};var G=["air-fryer","alarm","battery","button","ceiling-fan","climate-card","clock","coffee-machine","contact","cover","dishwasher","energy","ev-charger","fan","forecast","home-battery","humidifier","light","lock","media","motion","number","person","robot-vacuum","room","scene","sensor","solar","sun","switch","thermostat","timer","tumble-dryer","update","washing-machine","weather"];var Vt={"air-fryer":{name:"Air Fryer",category:"appliances"},alarm:{name:"Alarm",category:"security"},battery:{name:"Battery",category:"sensors"},button:{name:"Button",category:"controls"},"ceiling-fan":{name:"Ceiling Fan",category:"appliances"},"climate-card":{name:"Climate Card",category:"climate"},clock:{name:"Clock",category:"time"},"coffee-machine":{name:"Coffee Machine",category:"appliances"},contact:{name:"Door & Window",category:"security"},cover:{name:"Cover",category:"controls"},dishwasher:{name:"Dishwasher",category:"appliances"},energy:{name:"Energy",category:"energy"},"ev-charger":{name:"Electric Car",category:"energy"},fan:{name:"Fan",category:"climate"},forecast:{name:"Weather Forecast",category:"sensors"},"home-battery":{name:"Home Battery",category:"energy"},humidifier:{name:"Humidifier",category:"climate"},light:{name:"Light",category:"controls"},lock:{name:"Lock",category:"security"},media:{name:"Media",category:"media"},motion:{name:"Motion",category:"security"},number:{name:"Number",category:"controls"},person:{name:"Person",category:"people"},"robot-vacuum":{name:"Robot Vacuum",category:"appliances"},room:{name:"Room",category:"controls"},scene:{name:"Scene",category:"controls"},sensor:{name:"Sensor",category:"sensors"},solar:{name:"Solar",category:"energy"},sun:{name:"Sunrise & Sunset",category:"time"},switch:{name:"Switch",category:"controls"},thermostat:{name:"Thermostat",category:"climate"},timer:{name:"Timer",category:"time"},"tumble-dryer":{name:"Tumble Dryer",category:"appliances"},update:{name:"Update",category:"controls"},"washing-machine":{name:"Washing Machine",category:"appliances"},weather:{name:"Weather",category:"sensors"}};var ne=l=>Vt[l]||{name:l,category:""},He=new Map;function pe(l){return G.includes(l)?(He.has(l)||He.set(l,fetch(`${ae}assets/widgets/examples/${l}.json`).then(e=>{if(!e.ok)throw new Error(`design ${l}: HTTP ${e.status}`);return e.json()}).catch(e=>{throw He.delete(l),e})),He.get(l)):Promise.reject(new Error(`Unknown IniqDash design "${l}"`))}function Be(l){let e=2166136261,t=16777619;for(let a of`iniqdash-design:${l}`){let n=a.codePointAt(0);e=Math.imul(e^n,16777619)>>>0,t=Math.imul(t+n,2246822519)>>>0}return`w${e.toString(16).padStart(8,"0")}${t.toString(16).padStart(8,"0")}`}var Jt=l=>Be(`detached:${JSON.stringify(l)}`);var ut={domain:"iniqdash",name:"IniqDash Widget Studio",codeowners:["@mjrymenhout-del"],config_flow:!0,dependencies:["http","frontend","panel_custom","websocket_api"],documentation:"https://github.com/mjrymenhout-del/iniqdash-ha",integration_type:"service",iot_class:"calculated",issue_tracker:"https://github.com/mjrymenhout-del/iniqdash-ha/issues",requirements:[],single_config_entry:!0,version:"0.4.0-beta.2"};var X=ut.version,we=ut.documentation;function We(l){let e=Math.max(1,Number(l&&l.w)||360),t=Math.max(1,Number(l&&l.h)||240),a=e/t>=1.6?12:6,n=a*(392/12)+(a-1)*8,o=Math.min(12,Math.max(1,Math.round((n*t/e+8)/64)));return{columns:a,rows:o,min_columns:3,min_rows:1}}var Zt={radial:{columns:3,rows:2,min_columns:3,min_rows:2},inbox:{columns:3,rows:2,min_columns:3,min_rows:1},bottombar:{columns:12,rows:1,min_columns:6,min_rows:1},person:{columns:6,rows:2,min_columns:3,min_rows:2}};function Qt(l,e,t){if(Zt[l]&&!t)return{...Zt[l]};let a=Math.max(1,Number(e&&e.w)||3),n=Math.max(1,Number(e&&e.h)||3),o=a<=3?6:12,s=o*(392/12)+(o-1)*8,r=a*88+(a-1)*12,d=(t||n)*40+((t||n)-1)*12,c=a<=2&&!t?2:Math.min(12,Math.max(t?1:2,Math.round((s*d/r+8)/64)));return{columns:o,rows:c,min_columns:o===12?6:3,min_rows:Math.min(c,o===12?2:1)}}var ei=`*, *::before, *::after { box-sizing: border-box; }
:host { display: block; font-family: var(--font); color: var(--text-primary); -webkit-font-smoothing: antialiased; }
.iq-card { position: relative; width: 100%; overflow: hidden; border-radius: var(--ha-card-border-radius, 12px); }
.iq-card > .stw { position: absolute; inset: 0; width: 100%; height: 100%; }
:host([data-layout="grid"]) { height: 100%; }
:host([data-layout="grid"]) .iq-card { width: 100%; height: 100%; aspect-ratio: auto !important; }
.iq-empty { display: flex; align-items: center; gap: 14px; min-height: 104px; height: 100%; box-sizing: border-box; padding: 18px 20px; color: #fff; font: 14px/1.35 var(--ha-font-family-body, Roboto, sans-serif); --mdc-icon-size: 34px; background: radial-gradient(120% 140% at 100% 0%, #3b82f6 0%, transparent 55%), linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #312e81 100%); }
.iq-empty ha-icon { color: #93c5fd; flex: none; } .iq-empty div { display: grid; gap: 2px; } .iq-empty b { font-size: 16px; } .iq-empty span { color: rgba(255,255,255,.75); }
.iq-card[data-std] { height: var(--iq-std-h, 300px); color: var(--text-primary); font-family: var(--font); overflow: visible; }
:host([data-fill]) { height: 100%; } :host([data-layout="grid"]) .iq-card[data-std], :host([data-fill]) .iq-card[data-std] { height: 100%; }
.iq-std:has(> [data-design-ctx="iniq"], > .iqha > [data-design-ctx="iniq"]) { border-radius: var(--ha-card-border-radius, 12px); overflow: hidden; background: linear-gradient(rgba(34, 224, 224, .035) 1px, transparent 1px) 0 0 / 24px 24px, linear-gradient(90deg, rgba(34, 224, 224, .035) 1px, transparent 1px) 0 0 / 24px 24px, #090b12; }
.iq-std { position: relative; height: 100%; } .iq-std > * { height: 100%; } .iq-card[data-std] > .iq-empty { border-radius: var(--ha-card-border-radius, 12px); }
.iq-card[data-iq-interactive="true"] { cursor: pointer; } .iq-card:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
.iq-pop { padding: 0; border: 0; background: transparent; overflow: visible; max-width: 94vw; max-height: 92vh; }
.iq-pop::backdrop { background: rgba(0, 0, 0, .55); }
.iq-pop__box { position: relative; width: min(92vw, var(--iq-pop-w, 420px)); max-height: 88vh; overflow: hidden; border-radius: var(--ha-card-border-radius, 16px); box-shadow: 0 30px 70px -20px rgba(0, 0, 0, .8); }
.iq-pop__box > .stw { position: absolute; inset: 0; width: 100%; height: 100%; }
.iq-pop__x { position: absolute; top: -12px; right: -12px; z-index: 2; width: 34px; height: 34px; border: 0; border-radius: 50%; cursor: pointer; color: #fff; background: rgba(20, 22, 26, .8); box-shadow: 0 4px 14px rgba(0, 0, 0, .5); font: 600 20px/34px sans-serif; }
.iq-pop__x:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
.iq-error { margin: 0; padding: 16px; color: var(--error-color, #db4437); font: 14px/1.4 sans-serif; }
/* assets/css/tokens.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   IniqDash — design tokens: the DEFAULT IniqDash DARK THEME (first-pass visual system).
   Every component reads these; a future theme only redefines them (see components/theme/theme.js: the colour
   tokens listed there are the ones a theme may set). Direction: premium dark smart-home interface — near-black
   application, charcoal surfaces, subtle borders, warm orange as the one primary accent, functional colours
   for meaning only. Names are stable: older names stay, the --iq-* names are the semantic layer built on them.
   ========================================================================== */


/* Inter (SIL OFL 1.1, assets/fonts/inter/OFL.txt) — the Simplicity themes' font ("look.font": "inter"); variable weight 100–900 */


/* Poppins (SIL OFL 1.1, assets/fonts/poppins/OFL.txt) — a theme font choice ("look.font": "poppins") and a Studio text font */




:host {
  /* application + surfaces (the hierarchy: app → navigation → surface → elevated → interactive → active) */
  --page-bg: #0b0b0d;                  /* app: near-black */
  --page-bg-darker: #070708;           /* dashboard backdrop presets (editor: dashboard settings) */
  --page-bg-lighter: #131316;
  --nav-bg: #0e0e10;                   /* navigation: a step above the app, still quiet */
  --surface-primary: #17171a;          /* widget / card: dark charcoal */
  --surface-primary-top: #1d1d21;      /* top of the primary gradient (very subtle) */
  --surface-secondary: #111113;        /* inset: sits below its parent */
  --surface-tertiary: #242428;         /* elevated internal controls: icon wells, chips */
  --surface-interactive: #2b2b30;      /* hover / pressed controls */
  --surface-active: var(--accent-soft);

  /* edges */
  --border-primary: rgba(255, 255, 255, .08);
  --border-subtle: rgba(255, 255, 255, .045);
  --edge-highlight: rgba(255, 255, 255, .06);    /* 1px light catch on the top edge */

  /* text: soft white, cool neutral grey, darker neutral grey */
  --text-primary: #f1f1f3;
  --text-secondary: #a9aab3;
  --text-muted: #878891;

  /* the one primary accent: warm orange (active controls, selected navigation, heating, identity) */
  --accent: #ff7a1a;
  --accent-hot: #ff5a14;
  --accent-on: #1a0e04;                /* text / icon on an accent fill */
  --accent-soft: rgba(255, 122, 26, .16);
  --accent-line: rgba(255, 122, 26, .38);

  /* functional colours: meaning, never decoration */
  --success: #34d17c;                  /* healthy · available · home · positive · battery / energy */
  --warning: #ffc233;                  /* attention · solar · warm light */
  --danger: #ff4d4f;                   /* alarm · critical · destructive */
  --info: #3ba7ff;                     /* selected informational states · water */
  --cool: #38c9ee;                     /* cooling · cold */
  --purple: #a88bff;                   /* selective: media · timer · secondary information */
  --solar: #ffc233;
  --neutral: #6f707a;                  /* idle · disabled · unavailable */
  --light-warm: #ffb347;               /* emitted light (glow, beam, fill) */
  --light-hot: #fff0d2;                /* the bulb itself */
  --heat-warm: #ff8a2a;                /* heating: arc start, glow */
  --heat-hot: #ff4a1c;                 /* heating: arc end */

  /* depth: restrained, no glow on every card */
  --shadow-primary: 0 1px 0 var(--edge-highlight) inset, 0 14px 30px -18px rgba(0, 0, 0, .85), 0 1px 3px rgba(0, 0, 0, .35);
  --shadow-secondary: 0 1px 3px rgba(0, 0, 0, .5) inset, 0 0 0 1px var(--border-subtle);
  --shadow-icon: 0 2px 4px rgba(0, 0, 0, .5) inset;

  /* device widgets: shared surfaces */
  --device-surface-top: #1e1e22;              /* the card gradient's three stops (theme tokens — the same colours as always) */
  --device-surface-mid: #17171a;
  --device-surface-bottom: #131315;
  --device-surface:
    radial-gradient(120% 90% at 100% 0%, rgba(255, 255, 255, .03), transparent 60%),
    linear-gradient(165deg, var(--device-surface-top) 0%, var(--device-surface-mid) 55%, var(--device-surface-bottom) 100%);
  --card-border: rgba(255, 255, 255, .04);    /* the device card's fine border (theme token — the same colour as always) */
  --device-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .06),
    inset 0 0 0 1px var(--card-border),
    0 12px 26px -16px rgba(0, 0, 0, .85);
  --control-well: #0d0d0f;                    /* recessed tracks, wells and segment backgrounds */
  --control-well-shadow: inset 0 2px 5px rgba(0, 0, 0, .6), inset 0 0 0 1px rgba(255, 255, 255, .045);
  --control-raised: linear-gradient(180deg, #38383e, #26262b);   /* raised knobs / selected segments */

  /* interaction */
  --focus-ring: 2px solid var(--focus, var(--accent));      /* use as: outline: var(--focus-ring); outline-offset per control */
  --disabled-opacity: .4;                     /* a control that cannot be used right now */
  --unavailable-opacity: .45;                 /* device artwork/visual of an unavailable device */
  --hit-min: 40px;                            /* minimum effective touch/click target */

  /* motion */
  --dur-press: .12s;                          /* press feedback */
  --dur-fast: .2s;
  --dur-medium: .3s;                          /* most state transitions */
  --dur-slow: .4s;                            /* surface / glow changes */
  --ease: ease;

  /* radius: rounded throughout, never everything a pill */
  --radius-xs: 8px;                    /* chips, small controls */
  --radius-sm: 10px;
  --radius-md: 12px;                   /* buttons, inputs */
  --radius-lg: 16px;                   /* large controls, inner panels */
  --radius-xl: 22px;                   /* dialogs and large surfaces */
  --radius-container: 20px;
  --radius-subcontainer: 16px;
  --radius-widget: 14px;               /* the widget card family: 14–16 px */
  --radius-device: 16px;               /* device widgets */
  --radius-pill: 999px;

  /* spacing scale */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 14px;
  --space-lg: 20px;
  --space-xl: 28px;

  /* type: Manrope (OFL, assets/fonts) with a robust system fallback */
  --font: "Manrope", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --fs-title: 17px;
  --fs-title-secondary: 14.5px;
  --fs-subtitle: 12px;
  --fs-status: 11.5px;
  --fs-body: 13px;
  /* semantic roles (weight carries the hierarchy, not huge size jumps) */
  --iq-fw-display: 700;                /* display / value */
  --iq-fw-title: 700;                  /* widget title */
  --iq-fw-subtitle: 500;               /* context / location · secondary information · units */
  --iq-fw-body: 500;
  --iq-fw-control: 700;                /* control label */
  --iq-fw-status: 600;
  --iq-fw-caption: 600;
  --iq-fs-caption: 11.5px;             /* the legibility floor for any caption */
  --iq-fs-micro: 11px;                 /* the floor for any text, even at micro size */
  --iq-ls-caps: .06em;                 /* the rare uppercase caption (never body text) */

  /* sizes */
  --icon-size: 42px;
  --icon-size-secondary: 32px;

  /* semantic aliases (the names new CSS should use; they follow the values above, so a theme only has to set the base tokens) */
  --iq-bg-app: var(--page-bg);
  --iq-bg-nav: var(--nav-bg);
  --iq-surface: var(--surface-primary);
  --iq-surface-elevated: var(--surface-tertiary);
  --iq-surface-interactive: var(--surface-interactive);
  --iq-surface-active: var(--accent-soft);
  --iq-border: var(--border-primary);
  --iq-text: var(--text-primary);
  --iq-text-2: var(--text-secondary);
  --iq-text-muted: var(--text-muted);
  --iq-accent: var(--accent);
  --iq-state-ok: var(--success);
  --iq-state-warn: var(--warning);
  --iq-state-danger: var(--danger);
  --iq-state-cool: var(--cool);
  --iq-state-heat: var(--heat-warm);
  --iq-state-idle: var(--neutral);

  /* dashboard grid (components/grid) */
  --grid-row: 40px;                 /* base row unit: h = n rows → n × 40px + (n − 1) × gap */
  --grid-gap: 16px;                 /* desktop + tablet gap (columns and rows) */
  --grid-gap-compact: 12px;         /* mobile gap, and every nested grid */

  color-scheme: dark;
}

/* components/tabs/tabs.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   Tabbed Container (components/tabs/tabs.js) — its APPEARANCE comes from the configuration as custom properties (px) and data
   attributes (tabs.js applyLook): text size, icon size, tab height, horizontal padding, gap · distribution (content · equal · fill) ·
   style (pill · rounded · minimal) · selected tab (data-sel: outline · soft · filled) · other tabs (data-other: surface · outline · minimal) · badges
   (accent · subtle) · tab bar top / bottom. Every colour is a theme token (it follows the dashboard theme). Each tab's region is an
   ordinary nested grid. Nothing here depends on where the container is (page, floating container, popup). Namespace: mtabs.
   ========================================================================== */
.mtabs {
  --mtabs-textSize: 14px; --mtabs-iconSize: 18px; --mtabs-tabHeight: 40px; --mtabs-padX: 18px; --mtabs-tabGap: 8px;
  position: relative; display: flex; flex-direction: column; gap: var(--mtabs-gap, 14px); height: 100%; min-width: 0; min-height: 0; box-sizing: border-box; color: var(--text-primary); font-family: var(--font);
}
.mtabs[data-bar-pos="bottom"] { flex-direction: column-reverse; }
.mtabs[data-style="panel"] { padding: 14px; border-radius: var(--radius-device, 22px); background: linear-gradient(165deg, var(--surface-primary-top), var(--surface-primary) 60%, var(--surface-secondary)); box-shadow: var(--device-shadow), inset 0 0 0 1px var(--border-subtle); }
/* the tab bar: one row; when it does not fit it scrolls sideways (touch, trackpad, mouse wheel) — never wraps */
.mtabs__bar { flex: none; min-width: 0; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain; padding: 3px 2px; }
.mtabs__bar::-webkit-scrollbar { display: none; }
.mtabs__list { display: flex; gap: var(--mtabs-tabGap); width: max-content; min-width: 100%; box-sizing: border-box; }
.mtabs[data-align="center"] .mtabs__list { justify-content: center; }
.mtabs[data-align="end"] .mtabs__list { justify-content: flex-end; }
/* distribution: content (each tab its own width) · equal (all as wide as the widest) · fill (the tabs share the whole bar) */
.mtabs[data-distribute="equal"] .mtabs__list { display: inline-grid; grid-auto-flow: column; grid-auto-columns: 1fr; min-width: 0; }
.mtabs[data-distribute="equal"] .mtabs__bar { display: flex; }
.mtabs[data-distribute="equal"][data-align="center"] .mtabs__bar { justify-content: safe center; }
.mtabs[data-distribute="equal"][data-align="end"] .mtabs__bar { justify-content: safe flex-end; }
.mtabs[data-distribute="fill"] .mtabs__list { width: 100%; min-width: max-content; }
.mtabs[data-distribute="fill"] .mtabs__tab { flex: 1 1 0; }
.mtabs[data-distribute="equal"] .mtabs__tab, .mtabs[data-distribute="fill"] .mtabs__tab { justify-content: center; }
.mtabs__tab {
  all: unset; box-sizing: border-box; flex: none; display: inline-flex; align-items: center; gap: calc(var(--mtabs-textSize) * .5); height: var(--mtabs-tabHeight); padding: 0 var(--mtabs-padX); cursor: pointer;
  border-radius: 999px; font-size: var(--mtabs-textSize); font-weight: var(--iq-fw-control, 600); line-height: 1; color: var(--text-secondary); white-space: nowrap;
  background: var(--surface-tertiary); box-shadow: inset 0 0 0 1px var(--border-subtle);
  transition: color var(--dur-fast, .15s) ease, background var(--dur-fast, .15s) ease, box-shadow var(--dur-fast, .15s) ease;
  -webkit-tap-highlight-color: transparent; touch-action: manipulation;
}
/* style: pill (capsule) · rounded · minimal (no surface — the selection is an underline) */
.mtabs[data-shape="rounded"] .mtabs__tab { border-radius: calc(var(--mtabs-tabHeight) * .28); }
.mtabs[data-shape="minimal"] .mtabs__tab { border-radius: 6px; }
/* other (not selected) tabs: surface · outline · minimal */
.mtabs[data-other="outline"] .mtabs__tab { background: transparent; box-shadow: inset 0 0 0 1px var(--border-primary); }
.mtabs[data-other="minimal"] .mtabs__tab, .mtabs[data-shape="minimal"] .mtabs__tab { background: transparent; box-shadow: none; }
.mtabs__tab:hover { color: var(--text-primary); }
.mtabs[data-other="surface"]:not([data-shape="minimal"]) .mtabs__tab:hover { box-shadow: inset 0 0 0 1px var(--border-primary); }
.mtabs__tab:focus-visible { outline: var(--focus-ring); outline-offset: 2px; }
/* the selected tab: outline (a tint and an accent ring — the classic look) · soft (a tint) · filled (the accent) */
.mtabs__tab[aria-selected="true"] { color: var(--accent); }
.mtabs[data-sel="outline"] .mtabs__tab[aria-selected="true"] { background: color-mix(in srgb, var(--accent) 12%, var(--surface-tertiary)); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 70%, transparent), 0 0 16px -4px color-mix(in srgb, var(--accent) 45%, transparent); }
.mtabs[data-sel="soft"] .mtabs__tab[aria-selected="true"] { background: color-mix(in srgb, var(--accent) 18%, var(--surface-tertiary)); box-shadow: none; }
.mtabs[data-sel="filled"] .mtabs__tab[aria-selected="true"] { color: var(--accent-on, #1a1006); background: var(--accent); box-shadow: 0 6px 18px -8px color-mix(in srgb, var(--accent) 70%, transparent); }
/* minimal style: an accent underline marks the selected tab (whatever the selected treatment) */
.mtabs[data-shape="minimal"] .mtabs__tab[aria-selected="true"] { background: transparent; box-shadow: inset 0 -2.5px 0 var(--accent); color: var(--accent); }
.mtabs__ic { display: grid; flex: none; width: var(--mtabs-iconSize); height: var(--mtabs-iconSize); }
.mtabs__ic svg { width: 100%; height: 100%; }
/* badges: accent · subtle — sized from the tab text */
.mtabs__badge { display: inline-grid; place-items: center; min-width: calc(var(--mtabs-textSize) * 1.55); height: calc(var(--mtabs-textSize) * 1.55); padding: 0 calc(var(--mtabs-textSize) * .42); box-sizing: border-box; border-radius: 999px; font-size: calc(var(--mtabs-textSize) * .84); font-weight: 700; font-variant-numeric: tabular-nums; color: var(--accent-on, #1a1006); background: var(--accent); }
.mtabs[data-badge-style="subtle"] .mtabs__badge { color: var(--text-primary); background: var(--surface-interactive, var(--surface-secondary)); box-shadow: inset 0 0 0 1px var(--border-subtle); }
.mtabs[data-sel="filled"] .mtabs__tab[aria-selected="true"] .mtabs__badge { color: var(--accent); background: var(--accent-on, #1a1006); }
.mtabs__panes { position: relative; flex: 1 1 auto; min-height: 0; min-width: 0; }
.mtabs__pane { height: 100%; min-height: 0; overflow-y: auto; overflow-x: hidden; }
.mtabs__pane[hidden] { display: none; }
.mtabs__empty { display: grid; place-items: center; min-height: 96px; border-radius: 16px; font-size: 13px; color: var(--text-muted); outline: 1px dashed var(--border-primary); }
@media (prefers-reduced-motion: reduce) { .mtabs__tab { transition: none; } }

/* ---- NAVIGATION (tabs.js nav): swipe · arrows · dots · transitions — all optional; absent, the tabs are exactly as above ---- */
.mtabs[data-nav="swipe"] .mtabs__panes, .mtabs[data-nav="both"] .mtabs__panes { overflow: hidden; }
/* during a transition the leaving tab is laid over the entering one (same box) */
.mtabs__pane.is-leaving { position: absolute; inset: 0; pointer-events: none; }
/* the tab row hidden (gesture / dots / arrows only): still there for screen readers, and shown again while it has keyboard focus */
.mtabs[data-tabs-hidden] > .mtabs__bar:not(:focus-within) { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.mtabs__arrow {
  all: unset; box-sizing: border-box; position: absolute; z-index: 3; top: 50%; translate: 0 -50%; width: 36px; height: 36px; display: grid; place-items: center; cursor: pointer;
  border-radius: 999px; color: var(--text-primary); background: color-mix(in srgb, var(--surface-primary) 82%, transparent); box-shadow: inset 0 0 0 1px var(--border-primary), 0 6px 16px -8px rgba(0, 0, 0, .7);
  -webkit-tap-highlight-color: transparent;
}
.mtabs__arrow svg { width: 18px; height: 18px; }
.mtabs__arrow--prev { left: 6px; } .mtabs__arrow--next { right: 6px; }
.mtabs[data-axis="y"] .mtabs__arrow { top: auto; left: 50%; translate: -50% 0; rotate: 90deg; }
.mtabs[data-axis="y"] .mtabs__arrow--prev { top: 6px; } .mtabs[data-axis="y"] .mtabs__arrow--next { bottom: 6px; }
.mtabs__arrow:disabled { opacity: .35; cursor: default; }
.mtabs__arrow:focus-visible, .mtabs__dot:focus-visible, .mtabs__panes:focus-visible { outline: var(--focus-ring); outline-offset: 2px; }
.mtabs__dots { flex: none; align-self: center; display: flex; justify-content: center; gap: 2px; }
.mtabs__dot { all: unset; box-sizing: border-box; width: 24px; height: 24px; display: grid; place-items: center; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.mtabs__dot::before { content: ""; width: 7px; height: 7px; border-radius: 999px; background: var(--text-muted); opacity: .55; transition: width var(--dur-fast, .15s) ease, opacity var(--dur-fast, .15s) ease; }
.mtabs__dot[aria-current="true"]::before { width: 18px; opacity: 1; background: var(--accent); }
@media (prefers-reduced-motion: reduce) { .mtabs__dot::before { transition: none; } }
/* SEGMENTED (shape 'segment'): one track, the selected tab raised on it */
.mtabs[data-shape="segment"] .mtabs__list { display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: var(--surface-sunken, rgba(0, 0, 0, .25)); overflow-x: auto; scrollbar-width: none; }
.mtabs[data-shape="segment"] .mtabs__tab { flex: 1 0 auto; justify-content: center; border-radius: 999px; background: transparent; box-shadow: none; border: 0; }
.mtabs[data-shape="segment"] .mtabs__tab[aria-selected="true"] { background: var(--surface-raised, rgba(255, 255, 255, .1)); box-shadow: 0 2px 6px rgba(0, 0, 0, .35); color: var(--text-primary); }
.mtabs[data-shape="segment"] .mtabs__tab[aria-selected="true"]::after { display: none; }
/* a tab's STATE DOT (tab.dot) */
.mtabs__dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--text-muted, #5c616e); }
.mtabs__dot[data-tone="ok"] { background: var(--success, #3ce06a); } .mtabs__dot[data-tone="warn"] { background: var(--warning, #ffb347); } .mtabs__dot[data-tone="err"] { background: var(--danger, #f13c3c); }

/* components/fit/fit.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   MaisonFit — the CSS half of widget responsiveness (see fit.js).

   A widget root with [data-fit] is a size container. Its DIRECT children get three scales,
   computed from the root's own box (container query units — layout size, so the editor's
   visual zoom never changes them):

     --fit    = clamp(min, min(width / ref-w, height / ref-h), max)   the "fits in the box" scale
     --fit-w  = clamp(min, width  / ref-w, max)                       width-only scale
     --fit-h  = clamp(min, height / ref-h, max)                       height-only scale

   Each is 1px at the widget's reference size, so a design value is written as
       font-size: calc(15 * var(--fit));          (= 15px at the reference size)
   and grows / shrinks with the widget, inside [--fit-min, --fit-max].
   The properties are registered as <length>: the value is resolved to px where it is declared
   and inherited as px, so nested size containers (a dial, a stage) do not re-interpret it.

   A widget sets its reference box (and, optionally, the clamp) on its root, per arrangement:
       .cw { --fit-ref-w: 320; --fit-ref-h: 360; }
       .cw[data-fit-arr="mini"] { --fit-ref-h: 150; }
   Arrangement switches and low-priority hiding use the attributes MaisonFit writes:
       [data-fit-w="xs|s|m|l|xl"]  [data-fit-h="…"]  [data-fit-shape="wide|tall|square"]  [data-fit-arr]
   Legibility floors stay with the widget, e.g. font-size: max(11px, calc(15 * var(--fit))).
   ========================================================================== */

@property --fit   { syntax: '<length>'; inherits: true; initial-value: 1px; }
@property --fit-w { syntax: '<length>'; inherits: true; initial-value: 1px; }
@property --fit-h { syntax: '<length>'; inherits: true; initial-value: 1px; }

[data-fit] { --fit-ref-w: 320; --fit-ref-h: 240; --fit-min: .72px; --fit-max: 1.3px; }

[data-fit] > * {
  --fit-w: clamp(var(--fit-min), 100cqw / var(--fit-ref-w), var(--fit-max));
  --fit-h: clamp(var(--fit-min), 100cqh / var(--fit-ref-h), var(--fit-max));
  --fit: clamp(var(--fit-min), min(100cqw / var(--fit-ref-w), 100cqh / var(--fit-ref-h)), var(--fit-max));
}

/* opt-in priority helpers (any widget, factory or custom — no rules of its own needed):
     data-fit-priority="low"     hidden when the widget is compact or micro (its shorter side < 190px)
     data-fit-priority="medium"  hidden when the widget is micro (< 110px)
   Essential content carries no attribute. */
:is([data-fit-tier="micro"], [data-fit-tier="compact"]) [data-fit-priority="low"],
[data-fit-tier="micro"] [data-fit-priority="medium"] { display: none !important; }

/* components/ha/ha.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* IniqHA binding wrapper: the widget fills it exactly as it fills a grid cell. */
.iqha { position: relative; display: flex; flex: 1 1 auto; min-width: 0; min-height: 0; width: 100%; height: 100%; }
.iqha > :first-child { flex: 1 1 auto; min-width: 0; min-height: 0; }
.iqha__badge {
  position: absolute; z-index: 3; left: 50%; bottom: 10px; transform: translateX(-50%);
  max-width: calc(100% - 20px); padding: 4px 10px; border-radius: 999px;
  font: 600 11px/1.3 var(--font, system-ui); color: #ffd0d0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  background: rgba(20, 21, 26, .92); box-shadow: 0 0 0 1px rgba(255, 100, 100, .35);
  pointer-events: none;
}
.iqha__badge[hidden] { display: none; }
/* no live data / entity unavailable: the widget is dimmed and does not take input (it would only fail) */
.iqha[data-ha="lost"] > :first-child, .iqha[data-ha="unavailable"] > :first-child, .iqha[data-ha="missing"] > :first-child { filter: saturate(.35) brightness(.7); pointer-events: none; }
.iqha[data-ha="unavailable"] .iqha__badge { color: var(--text-secondary, #b7bbc5); box-shadow: 0 0 0 1px rgba(255, 255, 255, .12); }
/* waiting for Home Assistant's first answer for a linked entity: a neutral card (its configured name only) — never demo values */
.iqha__wait { display: flex; align-items: flex-start; padding: 14px 16px; border-radius: var(--radius-device, 22px); background: var(--surface-primary, #1c1d22); box-shadow: 0 0 0 1px var(--border-primary, rgba(255, 255, 255, .08)) inset; }
.iqha__wait-n { font: 600 13px/1.3 var(--font, system-ui); color: var(--text-secondary, #b7bbc5); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.iqha[data-ha="loading"] .iqha__badge { color: var(--text-secondary, #b7bbc5); box-shadow: 0 0 0 1px rgba(255, 255, 255, .12); }
/* an unlinked widget on the live server: its demo values carry a small, quiet "Demo" tag */
.iqdemo { position: relative; display: flex; flex: 1 1 auto; min-width: 0; min-height: 0; width: 100%; height: 100%; }
.iqdemo > :first-child { flex: 1 1 auto; min-width: 0; min-height: 0; }
.iqdemo__tag {
  /* top CENTRE: titles sit on the left and controls (power, mode pills) on the right of most cards — the centre is free */
  position: absolute; z-index: 3; top: 4px; left: 50%; transform: translateX(-50%); padding: 0 6px; border-radius: 999px; pointer-events: none; opacity: .85;
  font: 600 8.5px/1.6 var(--font, system-ui); letter-spacing: .06em; text-transform: uppercase;
  color: var(--text-muted, #8b8f99); background: rgba(20, 21, 26, .72); box-shadow: 0 0 0 1px var(--border-primary, rgba(255, 255, 255, .1)) inset;
}
/* an action Home Assistant refused: a short red edge */
.iqha[data-error] { border-radius: var(--radius-device, 22px); box-shadow: 0 0 0 2px var(--danger, #ff6464); }

/* ---- entity picker (schema form field type 'entity') ---- */
.iqp { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.iqp__row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; }
.iqp__cur { flex: 1 1 180px; min-width: 0; }
.iqp__sel { display: flex; flex-direction: column; min-width: 0; }
.iqp__sel b { font-weight: 600; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.iqp__sel small, .iqp__none { font-size: 12px; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* the chosen entity: its HA name, then its entity id (monospace) — never mistaken for an area of the same name */
.iqp__sel > small:first-of-type { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11.5px; }
.iqp__btn { height: 34px; padding: 0 14px; border: 0; border-radius: 999px; cursor: pointer; font: 600 12.5px var(--font); color: var(--text-primary); background: var(--surface-tertiary); }
.iqp__btn--quiet { color: var(--text-secondary); background: transparent; box-shadow: 0 0 0 1px var(--border-primary) inset; }
.iqp__btn[hidden] { display: none; }
.iqp__btn:focus-visible, .iqp__item:focus-visible, .iqp__chip:focus-visible, .iqp__search:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.iqp__panel { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 14px; background: var(--surface-secondary); box-shadow: 0 0 0 1px var(--border-primary) inset; }
.iqp__panel[hidden] { display: none; }
.iqp__search { height: 38px; padding: 0 12px; border: 0; border-radius: 10px; font: 500 14px var(--font); color: var(--text-primary); background: var(--page-bg); box-shadow: 0 0 0 1px var(--border-primary) inset; }
.iqp__chips { display: flex; flex-wrap: wrap; gap: 6px; }
.iqp__chips:empty { display: none; }
.iqp__chips[hidden] { display: none; }
/* the area context (where the list is looking) and the secondary type filter */
.iqp__tools { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 12px; }
.iqp__tools:not(:has(> :not([hidden]))) { display: none; }
.iqp__scope { display: flex; align-items: center; gap: 8px; min-width: 0; margin-right: auto; }
.iqp__scope[hidden] { display: none; }
.iqp__scope-t { font-size: 12px; font-weight: 600; color: var(--text-primary); overflow-wrap: anywhere; }
.iqp__link { border: 0; padding: 4px 2px; background: none; cursor: pointer; font: 600 12px var(--font); color: var(--ed-primary, var(--accent)); }
.iqp__link[hidden] { display: none; }
.iqp__link:focus-visible { outline: var(--focus-ring); outline-offset: 2px; border-radius: 6px; }
.iqp__chip { height: 28px; padding: 0 11px; border: 0; border-radius: 999px; cursor: pointer; font: 600 12px var(--font); color: var(--text-secondary); background: var(--surface-tertiary); }
.iqp__chip[aria-pressed="true"] { color: var(--accent); background: var(--accent-soft); box-shadow: 0 0 0 1px var(--accent-line) inset; }
.iqp__info { margin: 0; font-size: 12px; color: var(--text-muted); }
.iqp__list { list-style: none; margin: 0; padding: 0; max-height: 280px; overflow: auto; display: flex; flex-direction: column; gap: 2px; }
.iqp__item { width: 100%; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 10px; padding: 7px 10px; border: 0; border-radius: 10px; cursor: pointer; text-align: left; font: 500 13px var(--font); color: var(--text-primary); background: transparent; }
.iqp__item:hover { background: var(--surface-tertiary); }
[aria-selected="true"] > .iqp__item { background: var(--accent-soft); }
.iqp__name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.iqp__state { font-size: 12px; color: var(--text-secondary); white-space: nowrap; }
.iqp__meta { grid-column: 1 / -1; font: 500 11.5px ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--text-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.iqp__does { color: var(--accent) !important; font-weight: 600; }
.iqp__group { padding: 8px 10px 3px; font-size: 11px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: var(--text-muted); }
.iqp__note { grid-column: 1 / -1; font-size: 11.5px; font-weight: 600; color: var(--warning, #f0b45a) !important; }
.iqp__warn { display: block; margin-top: 4px; font-size: 12px; font-weight: 600; color: var(--warning, #f0b45a) !important; }

/* ---- code keypad (lock / alarm): one code for one action, never stored ---- */

/* ---- Entity Details (components/ha/details.js) — system surface inside the shared popup host */
.mpop[data-popup="iq-details"] .mpop__body { padding: 4px 18px 20px; overflow-x: hidden; }
.iqd { display: flex; flex-direction: column; gap: 16px; min-width: 0; font-family: var(--font, system-ui); color: var(--text-primary); }
.iqd__banner { margin: 0; padding: 8px 12px; border-radius: 12px; font-size: 12.5px; color: #ffd0d0; background: rgba(255, 100, 100, .1); box-shadow: inset 0 0 0 1px rgba(255, 100, 100, .3); }
.iqd__banner[hidden], .iqd__sec[hidden], .iqd__media[hidden] { display: none; }
.iqd__head { display: flex; align-items: center; gap: 14px; min-width: 0; }
.iqd__pic { flex: none; width: 64px; height: 64px; border-radius: 50%; object-fit: cover; background: var(--surface-tertiary); }
.iqd__who { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.iqd__value { font-size: clamp(22px, 5vw, 30px); font-weight: 700; line-height: 1.15; overflow-wrap: anywhere; }
.iqd__when { margin: 0; font-size: 13px; color: var(--text-secondary); }
.iqd__when:empty { display: none; }
.iqd__id { margin: 0; font: 500 11.5px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--text-muted); overflow-wrap: anywhere; }
.iqd__media { border-radius: 16px; overflow: hidden; background: var(--surface-tertiary); }
.iqd__img { display: block; width: 100%; max-height: 320px; object-fit: contain; }
.iqd__sec { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.iqd__h { margin: 0; font-size: 12px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--text-muted); }
.iqd__dl { margin: 0; display: grid; grid-template-columns: minmax(90px, max-content) minmax(0, 1fr); gap: 6px 14px; font-size: 13.5px; }
.iqd__dl dt { color: var(--text-secondary); overflow-wrap: anywhere; }
.iqd__dl dd { margin: 0; min-width: 0; display: flex; align-items: center; gap: 6px; overflow-wrap: anywhere; font-weight: 600; }
.iqd__dl dd[data-state="unavailable"], .iqd__dl dd[data-state="missing"], .iqd__dl dd[data-state="absent"] { color: var(--text-muted); font-weight: 500; }
.iqd__swatch { flex: none; width: 14px; height: 14px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .25); }
.iqd__derived { font-weight: 400; color: var(--text-muted); }
.iqd__hrow { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
.iqd__ranges { display: inline-flex; gap: 4px; flex-wrap: wrap; }
.iqd__range { height: 28px; padding: 0 10px; border: 0; border-radius: 999px; cursor: pointer; font: 600 12px var(--font); color: var(--text-secondary); background: var(--surface-tertiary); }
.iqd__range[aria-pressed="true"] { color: var(--accent); background: var(--accent-soft, rgba(240, 166, 75, .15)); box-shadow: inset 0 0 0 1px var(--accent-line, rgba(240, 166, 75, .4)); }
.iqd__range:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.iqd__graph { position: relative; height: 150px; border-radius: 12px; overflow: hidden; background: var(--surface-secondary); box-shadow: inset 0 0 0 1px var(--border-primary); }
.iqd__graph--states { height: 30px; }
.iqd__graph .iq-hist__line { opacity: .95; stroke-width: 2; }
.iqd__graph .iq-hist__area { opacity: .22; }
.iqd__graph .iq-hist__seg { opacity: .85; }
.iqd__graph .iq-hist__seg--off { opacity: .3; }
.iqd__sum { margin: 0; display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 12.5px; color: var(--text-secondary); }
.iqd__key { display: inline-flex; align-items: center; gap: 5px; }
.iqd__dot { display: inline-block; width: 10px; height: 10px; border-radius: 3px; background: currentColor; color: var(--accent); }
.iqd__dot.iq-hist__seg--off { background: var(--text-muted); opacity: .6; }
.iqd__dot.iq-hist__seg--warning { background: var(--danger, #ff6464); }
.iqd__dot.iq-hist__seg--state { background: var(--text-secondary); }
.iqd__dot.iq-hist__seg--alt1 { background: var(--info); }
.iqd__dot.iq-hist__seg--alt2 { background: #5fd3a5; }
.iqd__dot.iq-hist__seg--alt3 { background: #c690ff; }
.iqd__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 2px; }
.iqd__list:empty { display: none; }
.iqd__entry { display: grid; grid-template-columns: minmax(64px, max-content) minmax(0, 1fr); gap: 0 12px; padding: 6px 0; border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, .06)); font-size: 13.5px; }
.iqd__t { color: var(--text-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.iqd__what { font-weight: 600; overflow-wrap: anywhere; }
.iqd__cause { grid-column: 2; font-size: 12px; color: var(--text-secondary); overflow-wrap: anywhere; }
.iqd__quiet { margin: 0; font-size: 13px; color: var(--text-muted); }
.iqd__quiet[hidden] { display: none; }
/* Entity Details: calendar agenda (day headings) and weather forecast rows — the activity list's look */
.iqd__day { padding: 10px 0 2px; font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.iqd__day:first-child { padding-top: 0; }

/* components/icons/icons.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* IniqIcons picker (components/icons/icons.js): a compact field [icon · mdi:name ▾]; the searchable list only while choosing */
.iqi { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.iqi__field { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 40px; padding: 0 12px; border: 0; border-radius: 10px; cursor: pointer; text-align: left;
  font: 500 13px var(--font); color: var(--text-primary); background: var(--control-well); box-shadow: var(--control-well-shadow); }
.iqi__field:focus-visible { outline: 2px solid var(--ed-primary, var(--accent)); outline-offset: 2px; }
.iqi__prev { flex: none; display: grid; place-items: center; width: 22px; height: 22px; color: var(--text-primary); }
.iqi__prev svg, .iqi__ic svg { width: 100%; height: 100%; }
.iqi__none { color: var(--text-muted); }
.iqi__name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12.5px; }
.iqi__name--none { font-family: var(--font); color: var(--text-muted); }
.iqi__chev { flex: none; color: var(--text-muted); }
.iqi__panel { display: flex; flex-direction: column; gap: 8px; padding: 10px; border-radius: 12px; background: var(--surface-secondary); box-shadow: 0 0 0 1px var(--border-primary) inset; min-width: 0; }
.iqi__panel[hidden] { display: none; }
/* the list as a dialog */
.iqi__dlg { width: min(460px, calc(100vw - 32px)); max-height: min(640px, calc(100vh - 48px)); border: 0; padding: 14px 16px 16px; border-radius: 16px; color: var(--text-primary);
  background: var(--ed-panel, var(--surface-primary, #1c1e24)); box-shadow: 0 24px 60px rgba(0, 0, 0, .55), inset 0 0 0 1px var(--border-subtle); }
.iqi__dlg:not([open]) { display: none; }
.iqi__dlg::backdrop { background: rgba(6, 8, 12, .45); }
.iqi__dlg .iqi__list { overflow: auto; scrollbar-width: none; max-height: min(460px, calc(100vh - 200px)); }
.iqi__dlg .iqi__list::-webkit-scrollbar { display: none; }
.iqi__dh { display: flex; align-items: center; gap: 10px; }
.iqi__dh b { flex: 1; font-size: 15px; font-weight: 600; }
.iqi__x { all: unset; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 999px; cursor: pointer; color: var(--text-secondary); }
.iqi__x:hover { background: var(--surface-tertiary, rgba(255,255,255,.08)); color: var(--text-primary); }
.iqi__x:focus-visible { outline: var(--focus-ring, 2px solid var(--accent)); }
.iqi__search { width: 100%; box-sizing: border-box; min-height: 38px; padding: 0 12px; border: 0; border-radius: 10px; font: 500 13px var(--font); color: var(--text-primary); background: var(--control-well); box-shadow: var(--control-well-shadow); }
.iqi__search:focus-visible { outline: 2px solid var(--ed-primary, var(--accent)); outline-offset: 1px; }
.iqi__info { margin: 0; font-size: 11.5px; color: var(--text-muted); }
.iqi__list { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 4px; max-height: 232px; overflow-y: auto; overflow-x: hidden; min-width: 0; }
.iqi__opt { display: flex; align-items: center; gap: 8px; min-width: 0; height: 36px; padding: 0 8px; border: 0; border-radius: 8px; cursor: pointer; text-align: left;
  font: 500 12px var(--font); color: var(--text-secondary); background: none; }
.iqi__opt:hover, .iqi__opt:focus-visible { background: var(--surface-tertiary); color: var(--text-primary); outline: none; }
.iqi__opt[aria-selected="true"] { color: var(--text-primary); background: var(--accent-soft); box-shadow: 0 0 0 1px var(--accent-line) inset; }
.iqi__ic { flex: none; display: grid; place-items: center; width: 20px; height: 20px; }
.iqi__on { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* ICON ANIMATIONS (IniqIcons.animate): only the icon element moves — restrained, continuous, compositor-only (transform / opacity) */
[data-iqi-anim] { transform-origin: 50% 50%; will-change: transform, opacity; }
[data-iqi-anim="rotate"]  { animation: iqi-rotate 2.4s linear infinite; }
[data-iqi-anim="pulse"]   { animation: iqi-pulse 1.6s ease-in-out infinite; }
[data-iqi-anim="breathe"] { animation: iqi-breathe 3.6s ease-in-out infinite; }
[data-iqi-anim="shake"]   { animation: iqi-shake 2.4s ease-in-out infinite; }
[data-iqi-anim="bounce"]  { animation: iqi-bounce 1.4s cubic-bezier(.3, 0, .4, 1) infinite; }
[data-iqi-anim="swing"]   { animation: iqi-swing 2s ease-in-out infinite; transform-origin: 50% 8%; }
[data-iqi-anim="flash"]   { animation: iqi-flash 1.8s ease-in-out infinite; }
@keyframes iqi-rotate  { to { transform: rotate(360deg); } }
@keyframes iqi-pulse   { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.12); opacity: .82; } }
@keyframes iqi-breathe { 0%, 100% { transform: scale(.94); opacity: .72; } 50% { transform: scale(1.04); opacity: 1; } }
@keyframes iqi-shake   { 0%, 60%, 100% { transform: translateX(0); } 66% { transform: translateX(-1.5px); } 72% { transform: translateX(1.5px); } 78% { transform: translateX(-1px); } 84% { transform: translateX(1px); } 90% { transform: translateX(0); } }
@keyframes iqi-bounce  { 0%, 100% { transform: translateY(0); } 40% { transform: translateY(-14%); } 60% { transform: translateY(0); } 70% { transform: translateY(-4%); } }
@keyframes iqi-swing   { 0%, 100% { transform: rotate(-9deg); } 50% { transform: rotate(9deg); } }
@keyframes iqi-flash   { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
/* ICON BACKGROUND (IniqIcons.background): a fallback icon's own surface — none (the bare icon) · subtle (a restrained rounded
   surface) · accent (a restrained accent-tinted surface). The widget sizes and places the icon box; this only draws its surface and
   sizes the glyph in it. An icon with a background animates its GLYPH only (never its surface, never the widget's positioning). */
[data-iqi-bg] { box-sizing: border-box; }
[data-iqi-bg][data-iqi-bg] > svg { width: 76%; height: 76%; }
[data-iqi-bg="subtle"][data-iqi-bg] > svg, [data-iqi-bg="accent"][data-iqi-bg] > svg { width: 56%; height: 56%; }
[data-iqi-bg="subtle"] { border-radius: 24%; background: var(--surface-tertiary, #26272c); box-shadow: inset 0 0 0 1px var(--border-subtle, rgba(255, 255, 255, .08)), inset 0 1px 0 var(--edge-highlight, rgba(255, 255, 255, .05)); }
[data-iqi-bg="accent"] { border-radius: 24%; background: color-mix(in srgb, var(--accent, #ff7a1a) 14%, var(--surface-tertiary, #26272c)); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent, #ff7a1a) 34%, transparent), inset 0 1px 0 var(--edge-highlight, rgba(255, 255, 255, .05)); }
[data-iqi-bg][data-iqi-anim] { animation: none; }
[data-iqi-bg][data-iqi-anim] > svg { transform-origin: 50% 50%; }
[data-iqi-bg][data-iqi-anim="rotate"] > svg  { animation: iqi-rotate 2.4s linear infinite; }
[data-iqi-bg][data-iqi-anim="pulse"] > svg   { animation: iqi-pulse 1.6s ease-in-out infinite; }
[data-iqi-bg][data-iqi-anim="breathe"] > svg { animation: iqi-breathe 3.6s ease-in-out infinite; }
[data-iqi-bg][data-iqi-anim="shake"] > svg   { animation: iqi-shake 2.4s ease-in-out infinite; }
[data-iqi-bg][data-iqi-anim="bounce"] > svg  { animation: iqi-bounce 1.4s cubic-bezier(.3, 0, .4, 1) infinite; }
[data-iqi-bg][data-iqi-anim="swing"] > svg   { animation: iqi-swing 2s ease-in-out infinite; transform-origin: 50% 8%; }
[data-iqi-bg][data-iqi-anim="flash"] > svg   { animation: iqi-flash 1.8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { [data-iqi-anim], [data-iqi-anim] > svg { animation: none !important; will-change: auto; } }

/* a STANDALONE icon (the icon component in its own box, IniqIcons compose): the glyph is --iqi-size; a background is padding around it */
.iqi-solo { display: grid; place-items: center; width: var(--iqi-size, 40px); height: var(--iqi-size, 40px); color: var(--text-secondary); flex: none; }
.iqi-solo > svg { width: 100%; height: 100%; }
.iqi-solo[data-iqi-bg] { box-sizing: content-box; padding: calc(var(--iqi-size, 40px) * .22); }
.iqi-solo[data-iqi-bg][data-iqi-bg] > svg { width: 100%; height: 100%; }

/* components/widget-kit/widget-kit.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* IniqWidgetKit — common widget capabilities (see widget-kit.js). Only attribute hooks the kit sets; no widget styling. */

/* visibility condition: hidden keeps the grid footprint (visibility, not display) — nothing around it moves */
[data-iq-vis="hidden"] { visibility: hidden; }
/* while editing, and in the configuration preview, a hidden widget stays visible (faded) so it can be found and edited */
.ed--editing [data-iq-vis="hidden"], dialog [data-iq-vis="hidden"] { visibility: visible; opacity: .4; }

/* interactions: the card itself is a control */
[data-iq-interactive="true"] { cursor: pointer; touch-action: manipulation; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
[data-iq-interactive="true"]:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

/* ---- history layer (IniqWidgetKit.historyLayer): real HA history inside a widget, behind its content */
.iq-hist-host { position: relative; isolation: isolate; }
.iq-hist { position: absolute; z-index: -1; left: 0; right: 0; bottom: 0; pointer-events: none; overflow: hidden; border-radius: inherit; color: var(--accent, #f0a64b); }
.iq-hist[data-pos="background"] { top: 0; }
.iq-hist[data-pos="bottom"] { height: clamp(14px, 28%, 58px); border-top-left-radius: 0; border-top-right-radius: 0; }
.iq-hist svg { display: block; width: 100%; height: 100%; overflow: hidden; }
.iq-hist__line { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; stroke-linecap: round; opacity: .6; }
.iq-hist__area { fill: currentColor; opacity: .16; }
.iq-hist[data-pos="background"] .iq-hist__line { opacity: .32; }
.iq-hist[data-pos="background"] .iq-hist__area { opacity: .1; }
.iq-hist__seg { fill: currentColor; opacity: .55; }
.iq-hist__bar { fill: var(--text-muted, #8b8f99); opacity: .45; }
.iq-hist__bar--now { fill: currentColor; opacity: 1; }
.iq-hist__seg--off { fill: var(--text-muted, #8b8f99); opacity: .28; }
.iq-hist__seg--warning { fill: var(--danger, #ff6464); opacity: .7; }
.iq-hist__seg--state { fill: var(--text-secondary, #b7bbc5); opacity: .4; }
.iq-hist[data-pos="background"] .iq-hist__seg { opacity: .13; }
.iq-hist[data-pos="background"] .iq-hist__seg--off { opacity: .05; }
.iq-hist__none { position: absolute; right: 10px; bottom: 4px; font: 500 10px/1.2 var(--font, system-ui); color: var(--text-muted, #8b8f99); opacity: .8; }
.iq-hist__seg--alt1 { fill: var(--info); opacity: .55; }
.iq-hist__seg--alt2 { fill: #5fd3a5; opacity: .55; }
.iq-hist__seg--alt3 { fill: #c690ff; opacity: .55; }

/* ---- the optional ⋮ Entity Details button (common capability, off by default) — one of the widget's own controls */
.iq-more-host { position: relative; }
.iq-more {
  position: absolute; z-index: 4; top: 8px; right: 8px; width: 28px; height: 28px; padding: 0; border: 0; border-radius: 999px; cursor: pointer;
  display: grid; place-items: center; color: var(--text-secondary, #b7bbc5); background: rgba(20, 21, 26, .55); box-shadow: inset 0 0 0 1px var(--border-primary, rgba(255, 255, 255, .1));
}
.iq-more svg { width: 16px; height: 16px; fill: currentColor; }
.iq-more:hover { color: var(--text-primary, #fff); }
.iq-more:focus-visible { outline: 2px solid var(--accent, #f0a64b); outline-offset: 2px; }
/* a tile too small for an extra button: none */
@container (max-width: 90px) { .iq-more { display: none; } }

/* ================================================================ WIDGET SURFACE (common capability — widget-kit.js surface())
   Only the OUTER surface: the root's own background / shadow / border / backdrop. Content (controls, dials, tiles, images) is untouched.
   A layered root's surface is redrawn by .iq-wsurf__layer (behind its content) at --iq-bg-a; its own paint is removed. */
.iq-wsurf { transition: translate var(--iq-hover-ms, 180ms) var(--ease, ease); }
.iq-wsurf[data-iq-bg-read], .iq-wsurf[data-iq-bg-read] > .iq-wsurf__layer { transition: none !important; }     /* (the theme surface is read as it is) */
.iq-wsurf.iq-wsurf--layered:not([data-iq-bg-read]) { background: transparent !important; box-shadow: none !important; border-color: transparent !important;
  -webkit-backdrop-filter: none !important; backdrop-filter: none !important; isolation: isolate; }
.iq-wsurf.iq-wsurf--layered.iq-wsurf--shadow:not([data-iq-bg-read]) { box-shadow: var(--iq-theme-shadow) !important; }
.iq-wsurf.iq-wsurf--own-shadow:not([data-iq-bg-read]) { box-shadow: var(--iq-own-shadow) !important; }   /* the card's own shadow / glow (Appearance) */
.iq-wsurf__layer { box-sizing: border-box; }
/* Text colour (Appearance): the content's text tokens on a light or a dark card surface */
.iq-wsurf[data-iq-text="light"] { --text-primary: #ffffff; --text-heading: #ffffff; --text-secondary: rgba(255, 255, 255, .84); --text-muted: rgba(255, 255, 255, .7); color: #ffffff; }
.iq-wsurf[data-iq-text="dark"] { --text-primary: #1a1206; --text-heading: #1a1206; --text-secondary: rgba(26, 18, 6, .78); --text-muted: rgba(26, 18, 6, .62); color: #1a1206; }
.iq-wsurf__layer { position: absolute; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit; opacity: var(--iq-bg-a, 1);
  transition: opacity var(--iq-hover-ms, 180ms) var(--ease, ease); }
.iq-wsurf__layer::after { content: ""; position: absolute; inset: 0; border-radius: inherit; opacity: 0; transition: opacity var(--iq-hover-ms, 180ms) var(--ease, ease);
  background: rgba(255, 255, 255, .045); }
.iq-wsurf--tint .iq-wsurf__layer::after { background: color-mix(in srgb, var(--iq-hover-c) 20%, transparent); }
/* HOVER — decorative feedback only, on a real hover-capable pointer (never a sticky touch hover) */
@media (hover: hover) and (pointer: fine) {
  .iq-wsurf:is([data-iq-hover="surface"], [data-iq-hover="surface-lift"]):hover > .iq-wsurf__layer { opacity: max(var(--iq-bg-a, 1), var(--iq-hover-a, .3)); }
  .iq-wsurf:is([data-iq-hover="surface"], [data-iq-hover="surface-lift"]):hover > .iq-wsurf__layer::after { opacity: 1; }
  .iq-wsurf[data-iq-hover="glow"]:not([data-iq-bg-read]):hover { box-shadow: var(--iq-theme-shadow, 0 0 0 0 transparent),
      0 0 calc(6px + 20px * var(--iq-glow, .4)) calc(1px + 3px * var(--iq-glow, .4)) color-mix(in srgb, var(--iq-hover-c, var(--accent, #ff7a1a)) calc(var(--iq-glow, .4) * 45%), transparent) !important; }
  .iq-wsurf:is([data-iq-hover="lift"], [data-iq-hover="surface-lift"]):hover { translate: 0 calc(-1 * var(--iq-lift, 4px)); }
  .iq-wsurf[data-iq-hover="surface-lift"]:not([data-iq-bg-read]):hover { box-shadow: 0 calc(var(--iq-lift, 4px) * 2.5) calc(var(--iq-lift, 4px) * 5 + 6px) calc(var(--iq-lift, 4px) * -1.5) rgba(0, 0, 0, .55) !important; }
  .iq-wsurf[data-iq-hover="lift"]:not(.iq-wsurf--layered):hover { box-shadow: var(--iq-theme-shadow, 0 0 0 0 transparent), 0 calc(var(--iq-lift, 4px) * 2.5) calc(var(--iq-lift, 4px) * 5 + 6px) calc(var(--iq-lift, 4px) * -1.5) rgba(0, 0, 0, .55); }
  /* while editing the dashboard, a widget never lifts under the pointer (dragging / resizing stay exact) */
  .ed--editing .ed-canvas .iq-wsurf:hover { translate: none; }
}
@media (prefers-reduced-motion: reduce) {
  .iq-wsurf, .iq-wsurf__layer, .iq-wsurf__layer::after { transition: none; }
  .iq-wsurf:hover { translate: none !important; }
}

/* ================================================================ IMAGE FRAMING (config.imageFrame — F.imageFrame in the registry)
   The owner's control over how a widget draws its picture. bound() puts data-img-fit / data-img-pos / data-img-size and the
   --iq-img-* variables on the widget root. A widget marks the element to SIZE / MOVE with data-iq-frame (e.g. the Light's fixture
   stage, so its glow grows with the lamp); without a marker its pictures (<img> and url() backgrounds) are sized themselves.
   The individual scale / translate properties compose with a widget's own transform (never replace it). */
[data-img-fit="cover"] img:not(.iq-noframe) { object-fit: cover !important; }
[data-img-fit="contain"] img:not(.iq-noframe) { object-fit: contain !important; }
[data-img-fit="fill"] img:not(.iq-noframe) { object-fit: fill !important; }
[data-img-fit="cover"] [style*="url("] { background-size: cover !important; }
[data-img-fit="contain"] [style*="url("] { background-size: contain !important; background-repeat: no-repeat !important; }
[data-img-fit="fill"] [style*="url("] { background-size: 100% 100% !important; }
[data-img-pos] img:not(.iq-noframe) { object-position: var(--iq-img-x) var(--iq-img-y) !important; }
[data-img-pos] [style*="url("] { background-position: var(--iq-img-x) var(--iq-img-y) !important; }
[data-img-size] [data-iq-frame],
[data-img-size]:not(:has([data-iq-frame])) :is(img:not(.iq-noframe), [style*="url("]) {
  scale: var(--iq-img-zoom, 1); translate: var(--iq-img-dx, 0) var(--iq-img-dy, 0);
  transform-origin: var(--iq-img-x, 50%) var(--iq-img-y, 50%);
}

/* ================================================================ DISCREET SCROLLBARS (the dashboard, its popups, every widget's own list)
   No heavy system scrollbar inside a card or a popup: the bar is invisible at rest and a thin rounded pill while the pointer is over
   that area (wheel, touch and keyboard scrolling are unchanged). The editor's own panels keep theirs. */
:is(.ed-frame, .ed-frame *, .mpop, .mpop *) { scrollbar-width: thin; scrollbar-color: transparent transparent; }
:is(.ed-frame, .ed-frame *, .mpop, .mpop *):hover { scrollbar-color: color-mix(in srgb, var(--text-primary, #fff) 24%, transparent) transparent; }
:is(.ed-frame, .ed-frame *, .mpop, .mpop *)::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
:is(.ed-frame, .ed-frame *, .mpop, .mpop *)::-webkit-scrollbar-thumb { border-radius: 6px; background: transparent; }
:is(.ed-frame, .ed-frame *, .mpop, .mpop *):hover::-webkit-scrollbar-thumb { background: color-mix(in srgb, var(--text-primary, #fff) 24%, transparent); }
:is(.ed-frame, .ed-frame *, .mpop, .mpop *)::-webkit-scrollbar-button { display: none; width: 0; height: 0; }

/* components/controls/controls.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   IniqControls — the shared control BUTTON and SEGMENTED control (components/controls/controls.js). Allow-listed data attributes and
   a few custom properties only (sizes in px, colours as resolved token / #rrggbb values) — never CSS from a configuration.
   A widget may set:  --iqc-auto   the control's automatic colour (e.g. a light's own colour; else the theme accent)
                      --iqc-max    the largest size its space allows at its current MaisonFit size (a configured size is capped by it)
   ========================================================================== */

/* ---------------------------------------------------------------- the control BUTTON */
.iqc-btn {
  --iqc-c: var(--iqc-color, var(--iqc-auto, var(--accent)));
  --iqc-s: min(var(--iqc-size, 44px), var(--iqc-max, 999px));
  /* the glyph: its own size (never derived from a background); automatic: in proportion to the button; never larger than the button */
  --iqc-g: min(var(--iqc-icon, calc(var(--iqc-s) * .46)), calc(var(--iqc-s) * .8));
  position: relative; display: inline-grid; place-items: center; box-sizing: border-box; flex: none;
  width: var(--iqc-s); height: var(--iqc-s); padding: 0; border: 0; border-radius: 50%; cursor: pointer;
  font: inherit; color: var(--control-off-fg, var(--text-muted)); background: var(--control-off-bg, var(--surface-tertiary));
  box-shadow: inset 0 0 0 1px var(--border-subtle), inset 0 1px 0 var(--edge-highlight, rgba(255, 255, 255, .05)), 0 6px 14px -8px rgba(0, 0, 0, .7);
  transition: background var(--dur-medium, .2s) var(--ease, ease), box-shadow var(--dur-medium, .2s) var(--ease, ease), color var(--dur-medium, .2s) var(--ease, ease);
  -webkit-tap-highlight-color: transparent;
}
.iqc-btn__k { display: contents; }
.iqc-btn__i { display: grid; width: var(--iqc-g); height: var(--iqc-g); pointer-events: none; }
.iqc-btn__i > svg { width: 100%; height: 100%; }
.iqc-btn[data-shape="rounded"] { border-radius: calc(var(--iqc-s) * .3); }
.iqc-btn[data-shape="pill"] { width: calc(var(--iqc-s) * 1.6); border-radius: 999px; }          /* an icon-only pill: a wide capsule */
/* a VISIBLE label (opt-in, look.showLabel): icon · label side by side; the button grows to hold them (icon-only buttons never have one) */
.iqc-btn[data-labelled] { grid-auto-flow: column; width: auto; min-width: var(--iqc-s); padding: 0 calc(var(--iqc-s) * .3); gap: var(--iqc-lgap, calc(var(--iqc-s) * .16)); border-radius: 999px; }
.iqc-btn[data-labelled][data-shape="rounded"] { border-radius: calc(var(--iqc-s) * .3); }
.iqc-btn__l { font-size: var(--iqc-lsize, max(11px, calc(var(--iqc-s) * .3))); font-weight: 600; line-height: 1.1; white-space: nowrap; pointer-events: none; }
.iqc-btn:focus-visible { outline: var(--focus-ring); outline-offset: 3px; }
.iqc-btn:disabled { cursor: not-allowed; opacity: .5; }
/* ON — in its colour; the icon in its own colour, else readable on it (filled: black or white by the colour's lightness) */
.iqc-btn[data-on="true"][data-style="filled"], .iqc-btn[data-look="fixed"][data-style="filled"] {
  background: var(--iqc-c); color: var(--iqc-icolor, #1a1206);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .28), 0 0 18px -4px color-mix(in srgb, var(--iqc-c) 55%, transparent), 0 6px 14px -8px rgba(0, 0, 0, .6); }
@supports (color: oklch(from red l c h)) {
  .iqc-btn[data-on="true"][data-style="filled"], .iqc-btn[data-look="fixed"][data-style="filled"] { color: var(--iqc-icolor, oklch(from var(--iqc-c) clamp(0, (.68 - l) * 1000, 1) 0 0)); }
}
.iqc-btn[data-on="true"][data-style="soft"], .iqc-btn[data-look="fixed"][data-style="soft"] {
  color: var(--iqc-icolor, var(--iqc-c)); background: color-mix(in srgb, var(--iqc-c) 22%, var(--surface-tertiary));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--iqc-c) 30%, transparent), 0 6px 14px -8px rgba(0, 0, 0, .6); }
.iqc-btn[data-style="outline"] { background: transparent; box-shadow: inset 0 0 0 1.5px var(--border-strong, rgba(255, 255, 255, .22)); }
.iqc-btn[data-on="true"][data-style="outline"], .iqc-btn[data-look="fixed"][data-style="outline"] { color: var(--iqc-icolor, var(--iqc-c)); box-shadow: inset 0 0 0 2px var(--iqc-c); }
.iqc-btn[data-style="bare"] { background: transparent; box-shadow: none; }
.iqc-btn[data-on="true"][data-style="bare"], .iqc-btn[data-look="fixed"][data-style="bare"] { color: var(--iqc-icolor, var(--iqc-c)); }
.iqc-btn[data-on="true"][data-style="bare"] .iqc-btn__i > svg { filter: drop-shadow(0 0 8px color-mix(in srgb, var(--iqc-icolor, var(--iqc-c)) 55%, transparent)); }
/* OFF (automatic): restrained — the surface stays, the colour goes (a configured icon colour stays recognisable, dimmed) */
.iqc-btn[data-look="auto"][data-on="false"] .iqc-btn__i { opacity: .9; }
.iqc-btn[data-look="auto"][data-on="false"][style*="--iqc-icolor"] { color: color-mix(in srgb, var(--iqc-icolor) 55%, var(--text-muted)); }
/* FIXED: the same look ON and OFF — the state is the ring around it (ON) and the icon's strength (OFF: dimmed) */
.iqc-btn[data-look="fixed"][data-on="true"] { outline: 2px solid var(--iqc-c); outline-offset: 3px; }
.iqc-btn[data-look="fixed"][data-on="false"] .iqc-btn__i { opacity: .42; }
.iqc-btn[data-look="fixed"][data-on="false"] { filter: saturate(.55); }
.iqc-btn[data-look="fixed"][data-on="true"]:focus-visible { outline: var(--focus-ring); }

/* ---------------------------------------------------------------- the SEGMENTED control */
.iqc-seg {
  --iqc-c: var(--iqc-color, var(--iqc-auto, var(--accent)));
  --iqc-H: min(var(--iqc-h, 44px), var(--iqc-max, 999px));
  --iqc-in: max(3px, calc(var(--iqc-H) * .09));                         /* the inset around the options */
  --iqc-oh: calc(var(--iqc-H) - var(--iqc-in) * 2);                      /* an option's height */
  --iqc-g: min(var(--iqc-icon, calc(var(--iqc-oh) * .55)), var(--iqc-oh));
  display: inline-flex; align-items: center; gap: var(--iqc-gap, 4px); box-sizing: border-box; flex: none; max-width: 100%;
  height: var(--iqc-H); padding: var(--iqc-in); border-radius: 999px;
  background: var(--control-well, #16171b); box-shadow: var(--control-well-shadow, inset 0 1px 3px rgba(0, 0, 0, .55)), inset 0 0 0 1px var(--border-subtle);
}
.iqc-seg[data-shape="rounded"] { border-radius: calc(var(--iqc-H) * .3); }
.iqc-seg[data-fill] { display: flex; width: 100%; max-width: none; }                         /* filling its container (a composed widget's box): the options share it */
.iqc-seg[data-fill] > .iqc-seg__o { flex: 1 1 0; min-width: 0; }
.iqc-seg[data-inactive="soft"] { background: color-mix(in srgb, var(--text-primary, #fff) 7%, transparent); box-shadow: inset 0 0 0 1px var(--border-subtle); }
.iqc-seg[data-inactive="minimal"] { background: transparent; box-shadow: none; padding-inline: 0; }
.iqc-seg__o {
  --iqc-oc: var(--iqc-ocolor, var(--iqc-color, var(--iqc-oauto, var(--iqc-auto, var(--accent)))));   /* option · control · option automatic · widget · theme */
  display: inline-flex; align-items: center; justify-content: center; gap: .45em; box-sizing: border-box; min-width: var(--iqc-oh); height: var(--iqc-oh);
  padding: 0 var(--iqc-padx, 0px); border: 0; border-radius: 999px; cursor: pointer; font: 600 var(--iqc-text, max(11px, calc(var(--iqc-oh) * .34))) / 1.25 var(--font, inherit);
  color: var(--text-muted); background: transparent; white-space: nowrap; min-height: 0;
  transition: background var(--dur-medium, .2s) var(--ease, ease), color var(--dur-medium, .2s) var(--ease, ease), box-shadow var(--dur-medium, .2s) var(--ease, ease);
  -webkit-tap-highlight-color: transparent;
}
.iqc-seg[data-labels="true"] .iqc-seg__o { padding: 0 var(--iqc-padx, calc(var(--iqc-oh) * .38)); }
.iqc-seg[data-shape="rounded"] .iqc-seg__o { border-radius: calc(var(--iqc-oh) * .3); }
.iqc-seg[data-inactive="soft"] .iqc-seg__o[aria-checked="false"] { color: var(--text-secondary); }
.iqc-seg__i { display: grid; flex: none; width: var(--iqc-g); height: var(--iqc-g); pointer-events: none; }
.iqc-seg__o[data-icon="false"] .iqc-seg__i { display: none; }
.iqc-seg__i > svg { width: 100%; height: 100%; }
.iqc-seg__l { overflow: clip visible; text-overflow: ellipsis; min-width: 0; }
.iqc-seg__o:focus-visible { outline: var(--focus-ring); outline-offset: 2px; }
.iqc-seg__o:disabled { cursor: not-allowed; opacity: .5; }
.iqc-seg__o[aria-checked="false"]:not(:disabled):hover { color: var(--text-secondary); }
/* the SELECTED option — its own colour, else the control's, else automatic */
.iqc-seg[data-style="filled"] .iqc-seg__o[aria-checked="true"] { background: var(--iqc-oc); color: #1a1206;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .3), 0 0 14px -3px color-mix(in srgb, var(--iqc-oc) 60%, transparent), 0 3px 8px -4px rgba(0, 0, 0, .6); }
@supports (color: oklch(from red l c h)) { .iqc-seg[data-style="filled"] .iqc-seg__o[aria-checked="true"] { color: oklch(from var(--iqc-oc) clamp(0, (.68 - l) * 1000, 1) 0 0); } }
.iqc-seg[data-style="soft"] .iqc-seg__o[aria-checked="true"] { color: var(--iqc-oc); background: color-mix(in srgb, var(--iqc-oc) 24%, var(--surface-tertiary, #26272c));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--iqc-oc) 32%, transparent), 0 3px 8px -4px rgba(0, 0, 0, .6); }
.iqc-seg[data-style="outline"] .iqc-seg__o[aria-checked="true"] { color: var(--iqc-oc); box-shadow: inset 0 0 0 2px var(--iqc-oc); }
.iqc-seg[data-style="minimal"] .iqc-seg__o[aria-checked="true"] { color: var(--iqc-oc); }
.iqc-seg[data-style="minimal"] .iqc-seg__o[aria-checked="true"] .iqc-seg__i > svg { filter: drop-shadow(0 0 6px color-mix(in srgb, var(--iqc-oc) 60%, transparent)); }
.iqc-seg[data-style="minimal"] .iqc-seg__o[aria-checked="true"] { text-decoration: underline 2px; text-underline-offset: .3em; }

/* GLOW finish (filled): a lit, radial surface in the control's colour */
.iqc-btn[data-finish="glow"][data-style="filled"]:is([data-on="true"], [data-look="fixed"]) {
  background: radial-gradient(circle at 40% 32%, color-mix(in srgb, var(--iqc-c) 22%, #fff), color-mix(in srgb, var(--iqc-c) 90%, #fff) 60%, color-mix(in srgb, var(--iqc-c) 82%, #000));
  box-shadow: 0 0 18px -2px color-mix(in srgb, var(--iqc-c) 45%, transparent), 0 6px 14px -8px rgba(0, 0, 0, .6); }

/* SWITCH: a track (its height = the size) with the glyph on a sliding knob; ON slides the knob over and lights it in the colour */
.iqc-btn[data-style="switch"] { width: calc(var(--iqc-s) * 1.7); border-radius: 999px; background: var(--control-well, #16171b);
  --iqc-g: min(var(--iqc-icon, calc((var(--iqc-s) - 8px) * .52)), calc((var(--iqc-s) - 8px) * .85));
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, .6), inset 0 0 0 1px rgba(255, 255, 255, .04), 0 1px 0 rgba(255, 255, 255, .04); }
.iqc-btn[data-style="switch"] .iqc-btn__k { display: grid; place-items: center; position: absolute; top: 4px; left: 4px; width: calc(var(--iqc-s) - 8px); height: calc(var(--iqc-s) - 8px);
  border-radius: 50%; color: #8a8f9b; background: var(--control-raised, #2c2e34); box-shadow: 0 2px 5px rgba(0, 0, 0, .55), inset 0 1px 0 rgba(255, 255, 255, .09);
  transition: transform .32s cubic-bezier(.3, 1.4, .5, 1), background var(--dur-medium, .2s) var(--ease, ease), color var(--dur-medium, .2s) var(--ease, ease); }
.iqc-btn[data-style="switch"]:is([data-on="true"], [data-look="fixed"]) { background: color-mix(in srgb, var(--iqc-c) 22%, var(--control-well, #16171b));
  box-shadow: inset 0 2px 5px rgba(0, 0, 0, .45), inset 0 0 0 1px color-mix(in srgb, var(--iqc-c) 35%, transparent); }
.iqc-btn[data-style="switch"]:is([data-on="true"], [data-look="fixed"]) .iqc-btn__k { color: var(--iqc-icolor, #2a1804); background: var(--iqc-c);
  box-shadow: 0 0 14px color-mix(in srgb, var(--iqc-c) 55%, transparent), 0 2px 4px rgba(0, 0, 0, .4); }
.iqc-btn[data-style="switch"][data-on="true"] .iqc-btn__k { transform: translateX(calc(var(--iqc-s) * .7)); }
.iqc-btn[data-style="switch"][data-finish="glow"]:is([data-on="true"], [data-look="fixed"]) .iqc-btn__k {
  background: radial-gradient(circle at 40% 35%, color-mix(in srgb, var(--iqc-c) 20%, #fff), color-mix(in srgb, var(--iqc-c) 90%, #fff) 55%, color-mix(in srgb, var(--iqc-c) 80%, #000)); }
.iqc-btn[data-style="switch"][data-look="auto"][data-on="false"][style*="--iqc-icolor"] .iqc-btn__k { color: color-mix(in srgb, var(--iqc-icolor) 55%, #8a8f9b); }

/* ---------------------------------------------------------------- REGIONS (IniqControls.regions): nine regions + three lines + two edge lines */
.iqc-regions { display: grid; grid-template-columns: auto 1fr auto; grid-template-rows: auto auto auto minmax(0, 1fr) auto auto auto auto;
  grid-template-areas: "et et et" "tl tc tr" "lt lt lt" "cl cc cr" "lc lc lc" "bl bc br" "lb lb lb" "eb eb eb"; column-gap: var(--iqc-rgap, 10px); min-width: 0; min-height: 0; }
.iqc-region, .iqc-line { display: flex; flex-wrap: wrap; align-items: center; gap: var(--iqc-rgap, 10px); min-width: 0; min-height: 0; pointer-events: none; }
.iqc-region > *, .iqc-line > * { pointer-events: auto; }
.iqc-region:empty, .iqc-line:empty { display: none; }
.iqc-region:not(:has(> .iqc-fill)) { min-width: min-content; }             /* controls never shrink under a neighbour (they wrap) */
.iqc-region[data-place="top-left"] { grid-area: tl; } .iqc-region[data-place="top-center"] { grid-area: tc; } .iqc-region[data-place="top-right"] { grid-area: tr; }
.iqc-region[data-place="center-left"] { grid-area: cl; } .iqc-region[data-place="center-center"] { grid-area: cc; } .iqc-region[data-place="center-right"] { grid-area: cr; }
.iqc-region[data-place="bottom-left"] { grid-area: bl; } .iqc-region[data-place="bottom-center"] { grid-area: bc; } .iqc-region[data-place="bottom-right"] { grid-area: br; }
.iqc-line[data-line="edge-top"] { grid-area: et; } .iqc-line[data-line="edge-bottom"] { grid-area: eb; }
.iqc-line[data-line="top"] { grid-area: lt; } .iqc-line[data-line="center"] { grid-area: lc; justify-content: center; } .iqc-line[data-line="bottom"] { grid-area: lb; }
.iqc-region[data-place^="top-"] { align-self: start; align-content: flex-start; }
.iqc-region[data-place^="center-"] { align-self: center; align-content: center; }
.iqc-region[data-place^="bottom-"] { align-self: end; align-content: flex-end; }
.iqc-region[data-place$="-left"] { justify-content: flex-start; }
.iqc-region[data-place$="-center"] { justify-content: center; text-align: center; }
.iqc-region[data-place$="-right"] { justify-content: flex-end; text-align: right; }
.iqc-region[data-place^="center-"], .iqc-region[data-place^="bottom-"], .iqc-line { margin-top: var(--iqc-rgap-y, 8px); }
.iqc-line[data-line="edge-top"] { margin-top: 0; margin-bottom: var(--iqc-rgap-y, 8px); }
.iqc-region > .iqc-fill { flex: 1 1 100%; min-width: 0; }                 /* a node that takes a whole line of its region (a title) */

@media (prefers-reduced-motion: reduce) { .iqc-btn, .iqc-btn__k, .iqc-seg__o { transition: none; } }

/* NUMBER STEPPER (IniqControls.stepper): the shared control button on each side of the value */
.iqc-step { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; height: 100%; box-sizing: border-box; }
.iqc-step__v { flex: 1; min-width: 0; text-align: center; font-size: var(--iqc-st-fs, 22px); font-weight: var(--iq-fw-display, 700); color: var(--text-primary); font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
/* SELECT / DROPDOWN (IniqControls.select): the native select in the control look */
.iqc-sel { display: flex; flex-direction: column; justify-content: center; gap: 4px; width: 100%; height: 100%; box-sizing: border-box; font-family: var(--font); }
.iqc-sel__l { font-size: 12px; color: var(--text-secondary); }
.iqc-sel__l[hidden] { display: none; }
.iqc-sel__s { width: 100%; min-height: 34px; padding: 0 10px; border: 0; border-radius: var(--radius-md, 12px); font: inherit; font-size: 14px; color: var(--text-primary);
  background: var(--control-well); box-shadow: var(--control-well-shadow, inset 0 1px 3px rgba(0, 0, 0, .55)), inset 0 0 0 1px var(--border-subtle); }
.iqc-sel__s:focus-visible { outline: var(--focus-ring); outline-offset: 2px; }
.iqc-sel__s:disabled { opacity: var(--disabled-opacity, .4); }

/* ---------------------------------------------------------------- OWN COLOURS (a Studio control's look fields; data attributes set by
   controls.js only when a colour is chosen — the theme look otherwise) */
.iqc-btn.iqc-btn[data-c-bg]:not([data-on="true"]) { background: var(--iqc-bg); }
.iqc-btn.iqc-btn[data-c-bgon][data-on="true"] { background: var(--iqc-bg-on); }
.iqc-btn.iqc-btn[data-c-fg]:not([data-on="true"]), .iqc-btn.iqc-btn[data-c-fg]:not([data-on="true"]) .iqc-btn__k { color: var(--iqc-fg); }
.iqc-btn.iqc-btn[data-c-fgon][data-on="true"], .iqc-btn.iqc-btn[data-c-fgon][data-on="true"] .iqc-btn__k { color: var(--iqc-fg-on); }
.iqc-btn.iqc-btn[data-c-border] { border: var(--iqc-bw) solid var(--iqc-bd, var(--border-primary)); }
.iqc-btn.iqc-btn[data-c-glow][data-on="true"] { filter: drop-shadow(0 0 var(--iqc-glow) color-mix(in srgb, var(--iqc-glowc, var(--iqc-c)) 70%, transparent)); }
.iqc-btn.iqc-btn[data-style="switch"] { width: calc(var(--iqc-s) * var(--iqc-sw, 1.7)); }
.iqc-btn.iqc-btn[data-style="switch"][data-on="true"] .iqc-btn__k { transform: translateX(calc(var(--iqc-s) * (var(--iqc-sw, 1.7) - 1))); }
.iqc-btn.iqc-btn[data-style="switch"][data-c-track]:not([data-on="true"]) { background: var(--iqc-track); box-shadow: inset 0 1px 3px rgba(0, 0, 0, .35); }
.iqc-btn.iqc-btn[data-style="switch"][data-c-trackon][data-on="true"] { background: var(--iqc-track-on); box-shadow: inset 0 1px 3px rgba(0, 0, 0, .25); }
.iqc-btn.iqc-btn[data-style="switch"][data-c-knob]:not([data-on="true"]) .iqc-btn__k { background: var(--iqc-knob); }
.iqc-btn.iqc-btn[data-style="switch"][data-c-knobon][data-on="true"] .iqc-btn__k { background: var(--iqc-knob-on); }

/* SEGMENTED: a column · icon above / label below a round icon · own surfaces and texts · no well · a wheel emphasis */
.iqc-seg[data-dir="column"] { flex-direction: column; height: 100%; }
.iqc-seg[data-dir="column"][data-fill] > .iqc-seg__o { width: 100%; height: auto; flex: 1 1 0; }
.iqc-seg[data-olayout="stacked"] .iqc-seg__o, .iqc-seg[data-olayout="below"] .iqc-seg__o { flex-direction: column; gap: .4em; height: 100%; padding-block: .3em; }
.iqc-seg[data-c-nowell] { background: transparent; box-shadow: none; padding: 0; }
.iqc-seg[data-c-wellbg] { background: var(--iqc-wbg); }
.iqc-seg.iqc-seg[data-c-optionbg] .iqc-seg__o[aria-checked="false"] { background: var(--iqc-obg); }
.iqc-seg.iqc-seg[data-c-optionfg] .iqc-seg__o[aria-checked="false"] { color: var(--iqc-ofg); }
.iqc-seg.iqc-seg[data-c-optionborder] .iqc-seg__o[aria-checked="false"] { box-shadow: inset 0 0 0 1px var(--iqc-obd); }
.iqc-seg.iqc-seg[data-c-activebg] .iqc-seg__o[aria-checked="true"] { background: var(--iqc-abg); }
.iqc-seg.iqc-seg[data-c-activefg] .iqc-seg__o[aria-checked="true"] { color: var(--iqc-afg); }
.iqc-seg.iqc-seg[data-c-activeborder] .iqc-seg__o[aria-checked="true"] { box-shadow: inset 0 0 0 1px var(--iqc-abd); }
.iqc-seg.iqc-seg[data-c-aglow] .iqc-seg__o[aria-checked="true"] { filter: drop-shadow(0 0 var(--iqc-aglow) color-mix(in srgb, var(--iqc-abg, var(--iqc-oc)) 60%, transparent)); }
.iqc-seg.iqc-seg[data-c-orad] .iqc-seg__o { border-radius: var(--iqc-orad); }
/* label below a ROUND icon: the option has no surface — its icon is the disc */
.iqc-seg.iqc-seg[data-olayout="below"] .iqc-seg__o { background: transparent; box-shadow: none; filter: none; }
.iqc-seg[data-olayout="below"] .iqc-seg__i { display: grid; place-items: center; box-sizing: border-box; width: var(--iqc-ib, calc(var(--iqc-g) * 2.2)); height: var(--iqc-ib, calc(var(--iqc-g) * 2.2));
  padding: calc((var(--iqc-ib, calc(var(--iqc-g) * 2.2)) - var(--iqc-g)) / 2); border-radius: 50%; background: var(--iqc-obg, var(--surface-tertiary)); box-shadow: inset 0 0 0 1px var(--iqc-obd, var(--border-subtle)); }
.iqc-seg[data-olayout="below"] .iqc-seg__o[aria-checked="true"] .iqc-seg__i { background: var(--iqc-abg, var(--iqc-oc)); box-shadow: inset 0 0 0 1px var(--iqc-abd, transparent);
  filter: drop-shadow(0 0 var(--iqc-aglow, 0px) color-mix(in srgb, var(--iqc-abg, var(--iqc-oc)) 60%, transparent)); }
.iqc-seg.iqc-seg[data-olayout="below"] .iqc-seg__o[aria-checked="true"] { color: var(--iqc-afg, var(--text-primary)); text-decoration: none; }
/* WHEEL: the selected option large and bright, the others small and faded (a picker wheel) */
.iqc-seg.iqc-seg[data-emphasis="wheel"] .iqc-seg__o.iqc-seg__o { background: transparent; box-shadow: none; text-decoration: none; transition: font-size .2s ease, opacity .2s ease; }
.iqc-seg.iqc-seg[data-emphasis="wheel"] .iqc-seg__o[aria-checked="false"] { opacity: .32; font-weight: 500; }
.iqc-seg.iqc-seg[data-emphasis="wheel"] .iqc-seg__o[aria-checked="true"] { font-size: calc(var(--iqc-text, 14px) * 1.3); font-weight: 600; color: var(--iqc-afg, var(--text-primary)); }
.iqc-btn.iqc-btn[data-c-width] { width: var(--iqc-w); justify-content: center; justify-items: center; }

/* components/panels/panels.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* PANELS FOR WIDGET STUDIO (components/panels/panels.js): Tab bar · Swipe pages — and the slide of the panels they show */
.iqpn{ box-sizing: border-box; width: 100%; height: 100%; display: flex; align-items: center; gap: 4px; font: inherit; }
.iqpn button{ font: inherit; color: inherit; background: none; border: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.iqpn button:focus-visible{ outline: 2px solid var(--iqpn-accent); outline-offset: 2px; }
.iqpn__ic{ display: inline-flex; width: var(--iqpn-ic, 18px); height: var(--iqpn-ic, 18px); flex: none; }
.iqpn__ic svg{ width: 100%; height: 100%; fill: currentColor; }

/* TAB BAR */
.iqpn-tab{ position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 100%; min-width: 0; padding: 0 12px;
  font-size: var(--iqpn-size, 14px) !important; font-weight: 600 !important; color: var(--iqpn-text) !important; white-space: nowrap; transition: color .15s, background .15s; }
.iqpn__lb{ overflow: hidden; text-overflow: ellipsis; }
.iqpn-tab[aria-selected="true"]{ color: var(--iqpn-accent) !important; }
.iqpn-tabs--underline{ border-bottom: 1px solid color-mix(in srgb, var(--iqpn-text) 25%, transparent); gap: 0; }
.iqpn-tabs--underline .iqpn-tab::after{ content: ''; position: absolute; left: 10px; right: 10px; bottom: -1px; height: 3px; border-radius: 3px 3px 0 0; background: transparent; transition: background .15s; }
.iqpn-tabs--underline .iqpn-tab[aria-selected="true"]::after{ background: var(--iqpn-accent); }
.iqpn-tabs--pills .iqpn-tab{ border-radius: 999px; }
.iqpn-tabs--pills .iqpn-tab[aria-selected="true"]{ color: #fff !important; background: var(--iqpn-accent) !important; }
.iqpn-tabs--boxed{ padding: 3px; border-radius: 12px; background: color-mix(in srgb, var(--iqpn-text) 14%, transparent); gap: 3px; }
.iqpn-tabs--boxed .iqpn-tab{ border-radius: 9px; }
.iqpn-tabs--boxed .iqpn-tab[aria-selected="true"]{ color: var(--text-primary, #fff) !important; background: var(--surface-elevated, rgba(255,255,255,.14)) !important; box-shadow: 0 1px 4px rgba(0,0,0,.25); }

/* SWIPE PAGES */
.iqpn-pages{ justify-content: center; gap: calc(var(--iqpn-dot, 8px) * .9); }
.iqpn-dot{ flex: none; width: var(--iqpn-dot, 8px); height: var(--iqpn-dot, 8px); padding: 0 !important; border-radius: 999px; background: color-mix(in srgb, currentColor 30%, transparent) !important;
  color: var(--text-secondary, #a1a1aa); transition: width .2s, background .2s; }
.iqpn-dot[aria-selected="true"]{ background: var(--iqpn-accent) !important; }
.iqpn-pages--bars .iqpn-dot{ width: calc(var(--iqpn-dot, 8px) * 2.4); height: calc(var(--iqpn-dot, 8px) * .55); }
.iqpn-pages--dots .iqpn-dot[aria-selected="true"]{ width: calc(var(--iqpn-dot, 8px) * 2.6); }
.iqpn-pages--numbers .iqpn-dot{ width: auto; min-width: calc(var(--iqpn-dot, 8px) * 2.6); height: calc(var(--iqpn-dot, 8px) * 2.6); font-size: calc(var(--iqpn-dot, 8px) * 1.3) !important;
  font-weight: 700 !important; display: inline-grid; place-items: center; }
.iqpn-pages--numbers .iqpn-dot[aria-selected="true"]{ color: #fff !important; }
.iqpn-arr{ flex: none; padding: 0 6px !important; font-size: calc(var(--iqpn-dot, 8px) * 2.4) !important; line-height: 1; color: var(--text-secondary, #a1a1aa) !important; }

/* the panels a Swipe pages element shows: they come in from the side they belong to */
@keyframes iqpn-in-next { from { opacity: 0; translate: 28px 0; } to { opacity: 1; translate: 0 0; } }
@keyframes iqpn-in-prev { from { opacity: 0; translate: -28px 0; } to { opacity: 1; translate: 0 0; } }
@keyframes iqpn-fade { from { opacity: 0; } to { opacity: 1; } }
.stw__stage[data-iqpn-fx="slide"][data-iqpn-slide="next"] > .stw__c[data-local]:not([data-absent]){ animation: iqpn-in-next .3s cubic-bezier(.2,.7,.2,1) both; }
.stw__stage[data-iqpn-fx="slide"][data-iqpn-slide="prev"] > .stw__c[data-local]:not([data-absent]){ animation: iqpn-in-prev .3s cubic-bezier(.2,.7,.2,1) both; }
.stw__stage[data-iqpn-fx="fade"] > .stw__c[data-local]:not([data-absent]){ animation: iqpn-fade .3s ease both; }
@media (prefers-reduced-motion: reduce) { .stw__stage[data-iqpn-fx] > .stw__c[data-local]{ animation: none !important; } }

/* components/info/info.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   IniqInfo — a shared INFORMATION ITEM (components/info/info.js): [icon] value · label. Styles: card (a quiet surface) · emphasis (a large
   value) · minimal (bare). Sizes are custom properties set by the renderer (--iqf-v value · --iqf-l label · --iqf-i the icon GLYPH, px);
   an icon background is padding around the glyph — it never shrinks it. Colour: --iqf-c (a token or #rrggbb).
   ========================================================================== */
.iqf { display: inline-flex; align-items: center; gap: 10px; min-width: 0; max-width: 100%; box-sizing: border-box; color: var(--text-primary); line-height: 1.2; }
.iqf[data-style="card"] { padding: 8px 12px; border-radius: 14px; background: color-mix(in srgb, var(--surface-tertiary, #26272c) 78%, transparent);
  box-shadow: inset 0 0 0 1px var(--border-subtle, rgba(255, 255, 255, .08)), inset 0 1px 0 var(--edge-highlight, rgba(255, 255, 255, .05));
  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.iqf[data-style="minimal"] { padding: 2px 0; }
.iqf[data-style="emphasis"] { padding: 2px 0; }
.iqf[data-icon-pos="top"] { flex-direction: column; align-items: flex-start; gap: 6px; }
.iqf[data-icon-pos="top"][data-align="center"] { align-items: center; }
.iqf[data-icon-pos="top"][data-align="end"] { align-items: flex-end; }
.iqf__ic { display: grid; place-items: center; flex: none; width: var(--iqf-i); height: var(--iqf-i); color: var(--iqf-c, var(--text-secondary)); }
.iqf__ic[data-iqi-bg] { box-sizing: content-box; padding: calc(var(--iqf-i) * .22); }
.iqf__ic > svg, .iqf__ic[data-iqi-bg] > svg { width: 100%; height: 100%; }
.iqf__txt { display: flex; flex-direction: column; min-width: 0; }
.iqf[data-label-pos="above"] .iqf__txt { flex-direction: column-reverse; }
.iqf[data-align="center"] .iqf__txt { align-items: center; text-align: center; }
.iqf[data-align="end"] .iqf__txt { align-items: flex-end; text-align: right; }
.iqf__v { font-size: var(--iqf-v); font-weight: var(--iq-fw-display, 700); letter-spacing: -.01em; line-height: 1.15; font-variant-numeric: tabular-nums;
  white-space: nowrap; overflow: clip visible; text-overflow: ellipsis; min-width: 0; }
.iqf[data-style="emphasis"] .iqf__v { letter-spacing: -.03em; line-height: 1.05; }
.iqf[data-value-tone="icon"] .iqf__v { color: var(--iqf-c); }
.iqf__l { font-size: var(--iqf-l); font-weight: var(--iq-fw-status, 500); color: var(--text-secondary); line-height: 1.3; white-space: nowrap; overflow: clip visible; text-overflow: ellipsis; min-width: 0; }
.iqf[data-state="unavailable"] .iqf__v, .iqf[data-state="missing"] .iqf__v { color: var(--text-muted); }

/* ---------------------------------------------------------------- BAR (IniqInfo.bar): information items in one structured row — layout
   only (each item keeps its own look). Dividers and the top divider are the theme's text colour at a low opacity (--iqi-div). */
.iqi-bar { --iqi-gap: 12px; --iqi-div: 14%; display: flex; align-items: center; gap: var(--iqi-gap); box-sizing: border-box; min-width: 0; max-width: 100%;
  overflow: hidden; padding: 8px 6px; border-radius: 14px; }
.iqi-bar[hidden], .iqi-bar > [hidden] { display: none !important; }
.iqi-bar[data-width="full"] { flex: 1 1 100%; width: 100%; }
.iqi-bar[data-width="custom"] { flex: none; width: var(--iqi-w, 100%); }
.iqi-bar[data-width="content"] { flex: none; width: max-content; }
.iqi-bar:is([data-width="content"], [data-width="custom"]) { margin-inline: auto; }
.iqi-bar:is([data-width="content"], [data-width="custom"])[data-align="left"] { margin-inline: 0 auto; }
.iqi-bar:is([data-width="content"], [data-width="custom"])[data-align="right"] { margin-inline: auto 0; }
.iqi-bar[data-align="left"] { justify-content: flex-start; }
.iqi-bar[data-align="center"] { justify-content: center; }
.iqi-bar[data-align="right"] { justify-content: flex-end; }
.iqi-bar[data-align="between"] { justify-content: space-between; }
.iqi-bar__cell { display: flex; justify-content: center; flex: none; min-width: max-content; }
.iqi-bar[data-align="equal"] > .iqi-bar__cell { flex: 1 1 0; }
.iqi-bar__sep { flex: none; align-self: stretch; width: 1px; margin-block: 2px; background: color-mix(in srgb, var(--text-primary) var(--iqi-div), transparent); }
.iqi-bar[data-dividers="off"] > .iqi-bar__sep { display: none; }
.iqi-bar[data-dividers="on"] { column-gap: calc(var(--iqi-gap) / 2); }               /* a divider sits in the MIDDLE of the item gap */
.iqi-bar[data-top="on"] { border-top: 1px solid color-mix(in srgb, var(--text-primary) var(--iqi-div), transparent); padding-top: 10px; }
.iqi-bar[data-top="on"][data-background="none"] { border-radius: 0; }
.iqi-bar[data-background="soft"] { background: color-mix(in srgb, var(--surface-tertiary, #26272c) 42%, transparent); }
.iqi-bar[data-background="surface"] { background: color-mix(in srgb, var(--surface-tertiary, #26272c) 82%, transparent);
  box-shadow: inset 0 0 0 1px var(--border-subtle, rgba(255, 255, 255, .08)), inset 0 1px 0 var(--edge-highlight, rgba(255, 255, 255, .05)); }
.iqi-bar[data-density="compact"] { column-gap: calc(var(--iqi-gap) * .5); padding: 4px 2px; }
.iqi-bar[data-density="compact"][data-dividers="on"] { column-gap: calc(var(--iqi-gap) * .25); }
.iqi-bar[data-density="compact"][data-top="on"] { padding-top: 6px; }
.iqi-bar[data-density="compact"] .iqf__l { display: none; }

/* an item laying out in its container's room (a composed widget's box): aligned by its own alignment; its sizes stay its own */
.iqf[data-fill] { display: flex; width: 100%; }
.iqf[data-fill][data-align="center"] { justify-content: center; }
.iqf[data-fill][data-align="end"] { justify-content: flex-end; }
/* LEVEL BARS (item.levels): one bar per option, rising; the current one and those below it lit */
.iqf__lv { display: inline-flex; align-items: flex-end; gap: 2.5px; height: 18px; flex: none; }
.iqf__lv i { width: 5px; height: calc(3px + 15px * var(--lv, 1)); border-radius: 2px; background: color-mix(in srgb, var(--text-primary) 14%, transparent); }
.iqf__lv i.is-on { background: var(--iqf-c, var(--accent, #ff8a2b)); }

/* components/dial/dial.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   IniqDial — the shared DIAL (components/dial/dial.js): one renderer, five designs (Spectrum ring · Minimal ring · State arc · Full dial ·
   Digital ring) and a bare readout. Domain-free: its colours are its own tokens (--iqdl-warm · --iqdl-cool · --iqdl-idle, the tone from
   the view: data-tone warm | cool | idle, data-off) — an owner may map its own (Climate maps its heat / cool / idle colours).
   Sizes: the dial is a square; its text is relative to it (cqw), or the configured --iqdl-vsz / --iqdl-lsz.
   ========================================================================== */
.iqdl {
  --iqdl-warm: var(--accent-hot, #ff6b2c); --iqdl-cool: var(--info, #3fa9ff); --iqdl-idle: #8f939d; --iqdl-mid: #e9e2d6;
  --iqdl-tone: var(--iqdl-idle);
  --iqdl-plate-hi: #2b2d34; --iqdl-plate-lo: #111216;
  --iqdl-face-hi: color-mix(in srgb, var(--iqdl-tone) 78%, #fff); --iqdl-face-lo: color-mix(in srgb, var(--iqdl-tone) 82%, #000);
}
.iqdl[data-tone="warm"] { --iqdl-tone: var(--iqdl-warm); }
.iqdl[data-tone="cool"] { --iqdl-tone: var(--iqdl-cool); }
.iqdl[data-off="true"] { --iqdl-tone: color-mix(in srgb, var(--iqdl-idle) 70%, transparent); }
/* ---------------------------------------------------------------- the DIAL — one renderer, four designs */
/* its size and place: the anchored layer's (the configured size, else the room its composition leaves it — climate.js) */
.iqdl { position: relative; flex: none; aspect-ratio: 1; container: iqdl / size; touch-action: pan-y; }
.iqdl__svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.iqdl__ro { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.5cqw; pointer-events: none; text-align: center; }
.iqdl__target { display: inline-flex; align-items: flex-start; font-size: min(var(--iqdl-vsz, 23cqw), 34cqw); font-weight: var(--iq-fw-display, 700); line-height: .95; letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
.iqdl__dec { font-size: .42em; margin-top: .12em; letter-spacing: -.01em; }
.iqdl__deg { font-size: .42em; margin-top: .12em; font-weight: 500; }
.iqdl__off { font-size: .6em; color: var(--text-muted); letter-spacing: -.01em; }
.iqdl__label { font-size: var(--iqdl-lsz, 6.2cqw); font-weight: 500; color: var(--text-secondary); line-height: 1.2; }
.iqdl__room { font-size: 5.6cqw; color: var(--text-secondary); line-height: 1.2; }
.iqdl__room b { color: var(--text-primary); font-weight: 600; }
.iqdl__act-t { font-size: 6cqw; font-weight: 600; color: var(--iqdl-tone); line-height: 1.2; letter-spacing: .01em; }
.iqdl__fico { position: absolute; left: 50%; bottom: 9%; width: 10cqw; height: 10cqw; transform: translateX(-50%); color: rgba(255, 255, 255, .8); pointer-events: none; }
.iqdl__fico > svg { width: 100%; height: 100%; }
.iqdl__fico[hidden] { display: none; }
.iqdl__knob { position: absolute; width: 8.5cqw; height: 8.5cqw; min-width: 14px; min-height: 14px; transform: translate(-50%, -50%); border-radius: 50%; box-sizing: border-box; cursor: grab; touch-action: none; z-index: 2;
  background: #fff; box-shadow: 0 0 0 3px var(--iqdl-tone), 0 2px 8px rgba(0, 0, 0, .55); transition: box-shadow .3s ease; }
.iqdl__knob:focus-visible { outline: var(--focus-ring); outline-offset: 3px; }
.iqdl.is-dragging .iqdl__knob { cursor: grabbing; }
.iqdl__knob[hidden] { display: none; }
.iqdl__mm { font: 600 9px var(--font); fill: var(--text-muted); }
.iqdl__cur { fill: #fff; stroke: rgba(0, 0, 0, .45); stroke-width: 1; }
.iqdl[data-off="true"] { opacity: .78; }

/* SPECTRUM RING: a dark centre, an outer ring in the state colour (or a cool → warm gradient), ticks, depth */
.iqdl[data-design="spectrum"] .iqdl__track { fill: none; stroke: rgba(255, 255, 255, .07); stroke-width: 12; stroke-linecap: round; }
.iqdl[data-design="spectrum"] .iqdl__act { fill: none; stroke: var(--iqdl-tone); stroke-width: 12; stroke-linecap: round; filter: drop-shadow(0 0 4px color-mix(in srgb, var(--iqdl-tone) 55%, transparent)); transition: stroke .4s ease; }
.iqdl[data-design="spectrum"] .iqdl__seg { fill: none; stroke-width: 12; opacity: .25; transition: opacity .3s ease; }
.iqdl[data-design="spectrum"] .iqdl__seg[data-lit="true"] { opacity: 1; }
.iqdl[data-design="spectrum"][data-ring="state"] .iqdl__grad, .iqdl[data-design="spectrum"][data-ring="gradient"] .iqdl__act { display: none; }
.iqdl[data-design="spectrum"] .iqdl__plate { filter: drop-shadow(0 10px 18px rgba(0, 0, 0, .65)); }
.iqdl[data-design="spectrum"] .iqdl__rim { fill: none; stroke: rgba(255, 255, 255, .07); stroke-width: 1; }
.iqdl[data-design="spectrum"] .iqdl__glow { opacity: .9; }
.iqdl[data-design="spectrum"] .iqdl__tick { stroke: rgba(255, 255, 255, .2); stroke-width: 1; stroke-linecap: round; }
.iqdl[data-design="spectrum"] .iqdl__tick--major { stroke: rgba(255, 255, 255, .42); stroke-width: 1.4; }
.iqdl[data-design="spectrum"] .iqdl__tick[data-on="true"] { stroke: color-mix(in srgb, var(--iqdl-tone) 65%, rgba(255, 255, 255, .5)); }
.iqdl[data-design="spectrum"] .iqdl__ro { inset: 18%; }
.iqdl[data-design="spectrum"] .iqdl__target { font-size: min(var(--iqdl-vsz, 19cqw), 26cqw); }
.iqdl[data-design="spectrum"] .iqdl__knob { width: 7.5cqw; height: 7.5cqw; background: var(--iqdl-plate-hi); box-shadow: 0 0 0 2.5px #fff, 0 2px 8px rgba(0, 0, 0, .6); }

/* MINIMAL RING: a thin open ring, a large value, a big marker — nothing else */
.iqdl[data-design="minimal"] .iqdl__track { fill: none; stroke: rgba(255, 255, 255, .16); stroke-width: var(--iqdl-thick, 3); stroke-linecap: round; }
.iqdl[data-design="minimal"] .iqdl__act { fill: none; stroke: color-mix(in srgb, var(--iqdl-tone) 55%, #d9dbe0); stroke-width: var(--iqdl-thick, 3); stroke-linecap: round; }
.iqdl[data-design="minimal"] .iqdl__knob { width: 11cqw; height: 11cqw; background: radial-gradient(circle at 50% 40%, #fff, #e6e8ec); box-shadow: 0 0 0 2px rgba(0, 0, 0, .35), 0 3px 10px rgba(0, 0, 0, .55); }
.iqdl[data-marker="off"] .iqdl__knob { background: transparent; box-shadow: none; }   /* marker off (any design): the value is set by dragging the arc, no knob drawn */
.iqdl[data-design="minimal"] .iqdl__target { font-size: min(var(--iqdl-vsz, 25cqw), 34cqw); }

/* STATE ARC: a horseshoe in the state colour, the action spoken, a large value */
.iqdl[data-design="arc"] .iqdl__track { fill: none; stroke: rgba(255, 255, 255, .09); stroke-width: 10; stroke-linecap: round; }
.iqdl[data-design="arc"] .iqdl__act { fill: none; stroke: var(--iqdl-tone); stroke-width: 10; stroke-linecap: round; transition: stroke .4s ease; }
.iqdl[data-design="arc"][data-arc="glow"] .iqdl__act { filter: drop-shadow(0 0 6px color-mix(in srgb, var(--iqdl-tone) 70%, transparent)); }
.iqdl[data-design="arc"] .iqdl__glow { opacity: 0; }
.iqdl[data-design="arc"][data-arc="glow"] .iqdl__glow { opacity: .9; }
.iqdl[data-design="arc"] .iqdl__knob { width: 8cqw; height: 8cqw; }

/* FULL DIAL: a graphical face in the state colour, dense perimeter ticks, the target and the room marked */
.iqdl[data-design="full"] .iqdl__face { filter: drop-shadow(0 12px 22px rgba(0, 0, 0, .55)); transition: fill .4s ease; }
.iqdl[data-design="full"][data-face="dark"] { --iqdl-face-hi: var(--iqdl-plate-hi); --iqdl-face-lo: var(--iqdl-plate-lo); }
.iqdl[data-design="full"] .iqdl__tick { stroke: rgba(255, 255, 255, .36); stroke-width: .9; }
.iqdl[data-design="full"] .iqdl__tick--major { stroke: rgba(255, 255, 255, .55); stroke-width: 1.2; }
.iqdl[data-design="full"] .iqdl__tick[data-span="true"] { stroke: #fff; stroke-width: 1.8; }
.iqdl[data-design="full"][data-face="dark"] .iqdl__tick[data-span="true"] { stroke: var(--iqdl-tone); }
.iqdl[data-design="full"][data-density="simple"] .iqdl__tick:not(.iqdl__tick--major) { display: none; }
.iqdl[data-design="full"] .iqdl__tmark { stroke: #fff; stroke-width: 2.6; stroke-linecap: round; }
.iqdl[data-design="full"] .iqdl__cmark { stroke: rgba(255, 255, 255, .85); stroke-width: 1.6; stroke-linecap: round; }
.iqdl[data-design="full"] :is(.iqdl__tlab, .iqdl__clab) { font: 700 7.5px var(--font); fill: #fff; }
.iqdl[data-design="full"] .iqdl__clab { font-size: 6.5px; fill: rgba(255, 255, 255, .8); }
.iqdl[data-design="full"] .iqdl__mm { fill: rgba(255, 255, 255, .7); }
.iqdl[data-design="full"] .iqdl__ro { color: #fff; }
.iqdl[data-design="full"] :is(.iqdl__label, .iqdl__room, .iqdl__act-t) { color: rgba(255, 255, 255, .82); }
.iqdl[data-design="full"] .iqdl__room b { color: #fff; }
.iqdl[data-design="full"] .iqdl__target { font-size: min(var(--iqdl-vsz, 25cqw), 34cqw); text-shadow: 0 2px 10px rgba(0, 0, 0, .25); }
.iqdl[data-design="full"] .iqdl__knob { width: 6cqw; height: 6cqw; background: transparent; box-shadow: none; }
.iqdl[data-design="full"] .iqdl__knob:focus-visible { box-shadow: 0 0 0 2px #fff; }

/* DIGITAL RING: a device face, a THIN ring in the state colour (or chosen), a clean large value, a few structured information places */
.iqdl[data-design="digital"] { --iqdl-dface-hi: #17181c; --iqdl-dface-lo: #0c0d10; --iqdl-drim-hi: #2a2c31; --iqdl-drim-lo: #121316; }
.iqdl[data-design="digital"][data-surface="soft"] { --iqdl-dface-hi: #24262c; --iqdl-dface-lo: #15161a; }
.iqdl[data-design="digital"][data-surface="glass"] { --iqdl-dface-hi: #1c1e24; --iqdl-dface-lo: #0f1013; }
.iqdl[data-design="digital"][data-surface="deep"] { --iqdl-dface-hi: #0b0b0d; --iqdl-dface-lo: #000; }
.iqdl[data-design="digital"] .iqdl__dglass { display: none; }
.iqdl[data-design="digital"][data-surface="glass"] .iqdl__dglass { display: block; }
.iqdl[data-design="digital"][data-surface="deep"] .iqdl__dface { filter: drop-shadow(0 0 0 #000) drop-shadow(0 6px 10px rgba(0, 0, 0, .7)); }
.iqdl[data-design="digital"] .iqdl__drim { filter: drop-shadow(0 8px 16px rgba(0, 0, 0, .55)); }
.iqdl[data-design="digital"][data-depth="flat"] .iqdl__drim { fill: none; filter: none; }
.iqdl[data-design="digital"][data-depth="raised"] { --iqdl-drim-hi: #3a3c42; --iqdl-drim-lo: #141518; }
.iqdl[data-design="digital"][data-depth="raised"] .iqdl__drim { filter: drop-shadow(0 12px 22px rgba(0, 0, 0, .7)) drop-shadow(0 1px 0 rgba(255, 255, 255, .08)); }
/* (its thickness is real px at any dial size — a thin ring stays thin) */
.iqdl[data-design="digital"] .iqdl__dring { fill: none; stroke: var(--iqdl-dring, var(--iqdl-tone)); stroke-width: var(--iqdl-thick, 3); vector-effect: non-scaling-stroke; transition: stroke .4s ease, opacity .4s ease; }
.iqdl[data-design="digital"][data-active-arc="on"] .iqdl__dring { opacity: .28; }
.iqdl[data-design="digital"] .iqdl__act { fill: none; stroke: var(--iqdl-dring, var(--iqdl-tone)); stroke-width: calc(var(--iqdl-thick, 3) * 1px + 1px); stroke-linecap: round; vector-effect: non-scaling-stroke; }
.iqdl[data-design="digital"][data-active-arc="off"] .iqdl__act { display: none; }
.iqdl[data-design="digital"] .iqdl__tick { stroke: rgba(255, 255, 255, .22); stroke-width: 1; }
.iqdl[data-design="digital"] .iqdl__ro { inset: 26% 14%; gap: 1cqw; }
.iqdl[data-design="digital"] .iqdl__target { font-size: min(var(--iqdl-vsz, 27cqw), 34cqw); font-weight: 400; letter-spacing: -.02em; }
.iqdl[data-design="digital"] .iqdl__dec { font-size: .4em; }
.iqdl[data-design="digital"] .iqdl__deg { font-size: .3em; margin: .2em 0 0 .12em; font-weight: 400; }
.iqdl[data-design="digital"] .iqdl__act-t { display: none; }
.iqdl[data-design="digital"] .iqdl__knob { width: 4.5cqw; height: 4.5cqw; background: #fff; box-shadow: 0 0 0 2px var(--iqdl-dring, var(--iqdl-tone)); }
.iqdl[data-design="digital"][data-active-arc="off"] .iqdl__knob { background: transparent; box-shadow: none; }
.iqdl[data-design="digital"][data-active-arc="off"] .iqdl__knob:focus-visible { box-shadow: 0 0 0 2px #fff; }
/* the information places inside the dial (structured; the temperature keeps the centre); each item keeps its own sizes */
.iqdl__dinfo { position: absolute; inset: 0; pointer-events: none; }
.iqdl__dslot { position: absolute; display: flex; gap: 2.5cqw; align-items: center; justify-content: center; max-width: 34%; }
.iqdl__dslot:empty { display: none; }
.iqdl__dslot[data-slot="top"] { top: 11%; left: 50%; translate: -50% 0; max-width: 60%; }
.iqdl__dslot[data-slot="bottom"] { bottom: 9%; left: 50%; translate: -50% 0; max-width: 64%; }
.iqdl__dslot[data-slot="upper-left"] { top: 21%; left: 18%; justify-content: flex-start; }
.iqdl__dslot[data-slot="upper-right"] { top: 21%; right: 18%; justify-content: flex-end; }
.iqdl__dslot[data-slot="lower-left"] { bottom: 19%; left: 16%; justify-content: flex-start; }
.iqdl__dslot[data-slot="lower-right"] { bottom: 19%; right: 16%; justify-content: flex-end; }
.iqdl__dslot > * { max-width: 100%; }
/* by the DIAL's own size (never squeezed): large — every chosen item; medium — the first four; small — the first; tiny (and Micro) — none */
.iqdl[data-dsize="m"] .iqdl__dslot > :not([data-rank="0"], [data-rank="1"], [data-rank="2"], [data-rank="3"]) { display: none; }
.iqdl[data-dsize="s"] .iqdl__dslot > :not([data-rank="0"]) { display: none; }
.iqdl[data-dsize="s"][data-design="digital"] :is(.iqdl__label) { display: none; }
.iqdl[data-dsize="xs"] .iqdl__dinfo { display: none; }

/* the BARE readout (Compact / Minimal variants): no ring — the value, its label and the room temperature */
.iqdl[data-design="bare"] { aspect-ratio: auto; height: auto; width: auto; container-type: normal; }
.iqdl[data-design="bare"] :is(.iqdl__svg, .iqdl__knob, .iqdl__fico) { display: none; }
.iqdl[data-design="bare"] .iqdl__ro { position: static; align-items: flex-start; gap: 3px; }
.iqdl[data-design="bare"] .iqdl__target { font-size: var(--iqdl-vsz, clamp(28px, 30cqh, 60px)); }
.iqdl[data-design="bare"] :is(.iqdl__label, .iqdl__room, .iqdl__act-t) { font-size: var(--iqdl-lsz, 12.5px); }

.iqdl[data-ticks="off"] .iqdl__ticks, .iqdl[data-minmax="off"] .iqdl__mm { display: none; }

@media (prefers-reduced-motion: reduce) { .iqdl__knob, .iqdl .iqdl__act, .iqdl__seg { transition: none; } }

/* KNOB: a raised dark knob in a thin outer scale; a cool → warm ring around it, lit up to the setpoint */
.iqdl[data-design="knob"] { --iqdl-mid-k: #22c7a3; --iqdl-warm-k: #ff3d6e; --iqdl-plate-hi: #3a3d47; --iqdl-plate-lo: #16171c; }
.iqdl[data-design="knob"] .iqdl__track { fill: none; stroke: rgba(0, 0, 0, .5); stroke-width: 10; }
.iqdl[data-design="knob"] .iqdl__seg { fill: none; stroke-width: 7; opacity: .14; transition: opacity .3s ease; }
.iqdl[data-design="knob"] .iqdl__seg[data-lit="true"] { opacity: 1; }
.iqdl[data-design="knob"] .iqdl__plate { filter: drop-shadow(0 14px 22px rgba(0, 0, 0, .7)) drop-shadow(0 -2px 3px rgba(255, 255, 255, .05)); }
.iqdl[data-design="knob"] .iqdl__rim { fill: none; stroke: rgba(255, 255, 255, .09); stroke-width: 1; }
.iqdl[data-design="knob"] .iqdl__tick { stroke: rgba(255, 255, 255, .22); stroke-width: 1; stroke-linecap: round; }
.iqdl[data-design="knob"] .iqdl__tick--major { stroke: rgba(255, 255, 255, .5); stroke-width: 1.3; }
.iqdl[data-design="knob"][data-ticks="off"] .iqdl__ticks { display: none; }
.iqdl[data-design="knob"] .iqdl__mm { font-size: 8px; font-weight: 500; }
.iqdl[data-design="knob"] .iqdl__ro { inset: 24%; }
.iqdl[data-design="knob"] .iqdl__target { font-size: min(var(--iqdl-vsz, 21cqw), 26cqw); font-weight: 700; }
.iqdl[data-design="knob"] .iqdl__act-t { display: none; }
.iqdl[data-design="knob"] .iqdl__knob { width: 7cqw; height: 7cqw; background: #2a2d36; box-shadow: 0 0 0 2px rgba(255, 255, 255, .85), 0 3px 8px rgba(0, 0, 0, .6); }

/* ================================================================ SCALE design (IniqDial.create({ design: 'scale' })): a tick scale, a warm and a cool arc, a raised face */
.iqdl-sc { position: relative; width: 100%; aspect-ratio: 230 / 237; margin: 0 auto; touch-action: none; cursor: grab; outline: none; }
.iqdl-sc:active { cursor: grabbing; }
.iqdl-sc:focus-visible .iqdl-sc__face { box-shadow: 0 0 0 3px rgba(47, 192, 255, .5); }
.iqdl-sc.is-disabled { opacity: .55; cursor: not-allowed; }
.iqdl-sc.is-adjusting { filter: drop-shadow(0 0 12px rgba(255, 138, 43, .35)); transition: filter .15s; }
.iqdl-sc svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.iqdl-sc__tick { stroke: #3a3e4b; stroke-width: 1.4; stroke-linecap: round; }
.iqdl-sc__tick.is-major { stroke: #5a5f6e; }
.iqdl-sc__lbl { fill: #5b606d; font-size: 9px; font-family: var(--mai-font, var(--font)); }
.iqdl-sc__base { fill: none; stroke: #101217; stroke-width: 7; }
.iqdl-sc__arc { fill: none; stroke-width: 6; stroke-linecap: round; }
.iqdl-sc__face { position: absolute; aspect-ratio: 1; border-radius: 50%; transform: translate(-50%, -50%); display: grid; place-items: center; align-content: center; pointer-events: none;
  background: radial-gradient(circle at 50% 30%, #4a4f60 0%, #343846 35%, #262933 70%, #1c1e26 100%); box-shadow: 0 0 0 4px #15171d, 0 14px 26px rgba(0, 0, 0, .55), inset 0 2px 3px rgba(255, 255, 255, .08); }
.iqdl-sc__v { font-size: 17cqi; font-weight: 600; line-height: 1; letter-spacing: -.02em; margin-left: 3cqi; color: #fff; }
.iqdl-sc__cap { font-size: 4.2cqi; color: #b7bbc5; margin-top: 4px; }
.iqdl-sc__pin { position: absolute; width: 18px; height: 18px; border-radius: 50%; transform: translate(-50%, -50%); display: grid; place-items: center; background: #15171d; color: #6c7180; font-size: 8.5px;
  box-shadow: 0 0 0 2px #0f1116; pointer-events: none; }

/* components/gauge/gauge.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   IniqGauge — Widget Studio's Dial primitive (components/gauge/gauge.js): one value on a circular scale. Every colour, size and
   effect is configuration drawn into its SVG; this sheet only places it. No text, no animation (prefers-reduced-motion has nothing to stop).
   ========================================================================== */
.iqg { position: absolute; pointer-events: none; }
.iqg__svg { display: block; width: 100%; height: 100%; overflow: visible; }
.iqg[data-unavailable="true"] { opacity: .55; }

/* components/text/text.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   IniqText — Widget Studio's Value / Text primitive (components/text/text.js). Its typography and background are configuration (set
   inline from it); this sheet only keeps one line from spilling out of its box.
   ========================================================================== */
.iqtx { overflow: hidden; pointer-events: none; font-family: var(--font); font-variant-numeric: tabular-nums; }
.iqtx__t { white-space: pre; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.iqtx[data-state="unavailable"] { opacity: .5; }
.iqtx[data-wrap="wrap"] .iqtx__t { white-space: pre-line; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; line-clamp: 3; overflow-wrap: anywhere; min-width: 0; max-width: 100%; }

/* components/slider/slider.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   IniqSlider — the shared linear slider's OWN look (components/slider/slider.js). An owner may give the slider its own skin instead
   (Light: its brightness bar and colour-temperature strip). Variables: --iqsl-h (track thickness), --iqsl-thumb (handle), --iqsl-fill
   (the filled part's colour), --iqsl-rest (the unfilled track), --iqsl-thumb-c (the handle's colour), --iqsl-r (the track's corner
   radius), --iqsl-thumb-r (the handle's), --v (0…1, set by the slider).
   ========================================================================== */
.iqsl { position: absolute; inset: 0; display: flex; align-items: center; }
.iqsl__range { --v: .5; -webkit-appearance: none; appearance: none; display: block; width: 100%; margin: 0; cursor: pointer; touch-action: pan-y;
  height: max(var(--iqsl-h, 8px), var(--iqsl-thumb, calc(var(--iqsl-h, 8px) + 10px)), 18px); background: transparent; }
.iqsl__range::-webkit-slider-runnable-track { height: var(--iqsl-h, 8px); border-radius: var(--iqsl-r, calc(var(--iqsl-h, 8px) / 2));
  background: linear-gradient(90deg, var(--iqsl-fill, var(--slider-fill, var(--accent))), var(--iqsl-fill2, var(--iqsl-fill, var(--slider-fill, var(--accent))))) 0 0 / calc(var(--v) * 100%) 100% no-repeat,
    var(--iqsl-rest, var(--slider-track, rgba(255, 255, 255, .14))); }
.iqsl__range::-moz-range-track { height: var(--iqsl-h, 8px); border-radius: calc(var(--iqsl-h, 8px) / 2); background: var(--iqsl-rest, var(--slider-track, rgba(255, 255, 255, .14))); }
.iqsl__range::-moz-range-progress { height: var(--iqsl-h, 8px); border-radius: calc(var(--iqsl-h, 8px) / 2); background: var(--iqsl-fill, var(--slider-fill, var(--accent))); }
.iqsl__range::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; box-sizing: border-box; width: var(--iqsl-thumb, max(18px, calc(var(--iqsl-h, 8px) + 10px)));
  height: var(--iqsl-thumb, max(18px, calc(var(--iqsl-h, 8px) + 10px))); margin-top: calc((var(--iqsl-h, 8px) - var(--iqsl-thumb, max(18px, calc(var(--iqsl-h, 8px) + 10px)))) / 2);
  border: var(--iqsl-tb, 0px) solid var(--iqsl-tbc, #fff); border-radius: var(--iqsl-thumb-r, 50%); background: var(--iqsl-thumb-c, #fff); box-shadow: var(--iqsl-glow, 0 1px 4px rgba(0, 0, 0, .55)); }
.iqsl__range::-moz-range-thumb { box-sizing: border-box; width: var(--iqsl-thumb, max(18px, calc(var(--iqsl-h, 8px) + 10px))); height: var(--iqsl-thumb, max(18px, calc(var(--iqsl-h, 8px) + 10px)));
  border: 0; border-radius: var(--iqsl-thumb-r, 50%); background: var(--iqsl-thumb-c, #fff); box-shadow: 0 1px 4px rgba(0, 0, 0, .55); }
.iqsl__range:focus-visible { outline: var(--focus-ring); outline-offset: 3px; }
.iqsl__range:disabled { cursor: not-allowed; opacity: .5; }

/* components/flow/flow.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* IniqFlow — the universal flow connector (components/flow/flow.js). CSS-only motion; paused off screen; none with reduced motion. */
:where(.iqf__track) { fill: none; stroke-linejoin: round; transition: opacity .3s ease; }
:where(.iqf__flow) { fill: none; stroke: var(--iqf-c, var(--accent)); opacity: var(--iqf-o, 1); stroke-linecap: round; filter: var(--iqf-glow, none); }
:where(.iqf[data-anim="dashes"]) .iqf__flow { stroke-linecap: butt; }
:where(.iqf__arrow) { stroke: var(--iqf-c, var(--accent)); stroke-width: 2px; stroke-linecap: round; stroke-linejoin: round; opacity: var(--iqf-o, 1); filter: var(--iqf-glow, none);
  offset-rotate: auto; offset-distance: 0%; animation: iqf-move var(--iqf-dur, 2s) linear infinite; }
:where(.iqf__mark) { stroke: var(--iqf-c, var(--accent)); stroke-width: 2px; stroke-linecap: round; stroke-linejoin: round; display: none; }

/* moving: dots / dashes travel by their dash pattern, the pulse by its one bright stretch, arrows along the motion path */
.iqf[data-anim="dots"] .iqf__flow, .iqf[data-anim="dashes"] .iqf__flow { animation: iqf-dash var(--iqf-dur, 1s) linear infinite; }
.iqf[data-anim="pulse"] .iqf__flow { animation: iqf-pulse var(--iqf-dur, 2s) linear infinite; }
.iqf[data-anim="none"] .iqf__flow, .iqf[data-anim="arrows"] .iqf__flow { display: none; }
.iqf[data-dir="reverse"] :is(.iqf__flow, .iqf__arrow) { animation-direction: reverse; }
.iqf[data-dir="reverse"] .iqf__arrow { offset-rotate: auto 180deg; }
@keyframes iqf-dash { from { stroke-dashoffset: 0; } to { stroke-dashoffset: calc(-1 * var(--iqf-step, 18px)); } }
@keyframes iqf-pulse { from { stroke-dashoffset: var(--iqf-pl, 10); } to { stroke-dashoffset: -100; } }
@keyframes iqf-move { from { offset-distance: 0%; } to { offset-distance: 100%; } }

/* no flow (idle): nothing moves; the line stays (still), dims or hides — as the reading says */
.iqf:is([data-state="idle"], [data-state="unavailable"]) :is(.iqf__flow, .iqf__arrows) { display: none; }
.iqf[data-state="idle"][data-zero="dim"] .iqf__track { opacity: .35 !important; }
.iqf[data-state="idle"][data-zero="hide"] { display: none; }
/* unavailable: a dashed (or dim / hidden) line — never a pretend flow */
.iqf[data-state="unavailable"][data-unavailable="dashed"] .iqf__track { stroke-dasharray: 4 5 !important; opacity: .5 !important; }
.iqf[data-state="unavailable"][data-unavailable="dim"] .iqf__track { opacity: .3 !important; }
.iqf[data-state="unavailable"][data-unavailable="hide"] { display: none; }

/* the static direction chevron: always when asked; 'auto' — when nothing moves (no animation chosen) */
.iqf[data-state="flow"][data-mark="always"] .iqf__mark, .iqf[data-state="flow"][data-mark="auto"][data-anim="none"] .iqf__mark { display: inline; }

/* off screen (the host svg is not visible): paused */
[data-iqf-off] .iqf :is(.iqf__flow, .iqf__arrow) { animation-play-state: paused; }
/* reduced motion: nothing moves — the direction chevron says which way */
@media (prefers-reduced-motion: reduce) {
  .iqf :is(.iqf__flow, .iqf__arrow) { animation: none !important; }
  .iqf[data-state="flow"]:not([data-mark="never"]) .iqf__mark { display: inline; }
  .iqf[data-anim="arrows"] .iqf__arrows, .iqf[data-anim="pulse"] .iqf__flow { display: none; }
}

/* components/sunarc/sunarc.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* IniqSunArc — the reusable sun arc (components/sunarc/sunarc.js): a thin golden arc, a luminous sun. Drawn in the stage's own pixels. */
.iqsa { --iqsa-sun: #f6c445; --iqsa-arc: var(--iqsa-sun);
  position: relative; display: flex; flex-direction: column; width: 100%; height: 100%; min-height: 0; color: var(--text-primary); }
.iqsa__stage { position: relative; flex: 1 1 auto; min-height: 0; }
.iqsa__svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.iqsa__hz { stroke: color-mix(in srgb, var(--text-secondary) 45%, transparent); stroke-width: 1; stroke-dasharray: 2 5; stroke-linecap: round; }
.iqsa__arc { fill: none; stroke-width: 2; stroke-linecap: round; filter: drop-shadow(0 0 2.5px color-mix(in srgb, var(--iqsa-sun) 70%, transparent)); }
.iqsa__mk--rise { fill: var(--iqsa-sun); }
.iqsa__mk--set { fill: color-mix(in srgb, var(--iqsa-sun) 45%, #ff6a1a); }
.iqsa__mk { stroke: color-mix(in srgb, #fff 25%, transparent); stroke-width: 1; }
.iqsa__time, .iqsa__now { font: 500 12px var(--font, system-ui, sans-serif); fill: color-mix(in srgb, var(--text-primary) 82%, transparent); font-variant-numeric: tabular-nums; }
.iqsa__now { fill: var(--text-secondary); }
.iqsa__elev { font: 600 11.5px var(--font, system-ui, sans-serif); fill: var(--iqsa-sun); }
.iqsa__drop { stroke: color-mix(in srgb, var(--iqsa-sun) 80%, transparent); stroke-width: 1.6; stroke-dasharray: 3 4; stroke-linecap: round; }
.iqsa__nowdot { fill: color-mix(in srgb, var(--iqsa-sun) 70%, #fff); }
.iqsa__halo { fill: color-mix(in srgb, var(--iqsa-sun) 30%, transparent); }
.iqsa__sun { stroke: color-mix(in srgb, #fff 70%, var(--iqsa-sun)); stroke-width: .8; filter: drop-shadow(0 0 6px var(--iqsa-sun)); }
.iqsa[data-glow="false"] .iqsa__sun { filter: none; }
.iqsa[data-glow="false"] .iqsa__halo { opacity: .5; }
/* night: the arc rests; the sun waits on the horizon, quiet and hollow */
.iqsa:is([data-phase="before"], [data-phase="after"]) .iqsa__arc { opacity: .32; filter: none; }
.iqsa:is([data-phase="before"], [data-phase="after"]) .iqsa__sun { fill: var(--surface-primary, #1c1c1c); stroke: color-mix(in srgb, var(--iqsa-sun) 60%, var(--text-muted)); stroke-width: 1.4; filter: none; }
.iqsa[data-phase="na"] .iqsa__arc { opacity: .25; filter: none; }

/* components/elements/elements.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   IniqElements (components/elements/elements.js) — Widget Studio's visual building blocks. Every colour arrives as a custom property
   (a theme token's var() or an explicit #rrggbb), so a theme change reaches them through CSS inheritance alone.
   ========================================================================== */
.iqel { position: relative; box-sizing: border-box; width: 100%; height: 100%; min-width: 0; min-height: 0; color: var(--text-primary); font-family: var(--font); }
.iqel-ico { display: inline-grid; place-items: center; flex: none; width: var(--iqel-ico, 16px); height: var(--iqel-ico, 16px); }
.iqel-ico svg { width: 100%; height: 100%; fill: currentColor; }

/* shape */
.iqel-shape { display: grid; place-items: center; opacity: var(--iqel-o, 1); }
.iqel-shape__s { box-sizing: border-box; width: 100%; height: 100%; background: var(--iqel-fill); border: var(--iqel-bw, 0) var(--iqel-bs, solid) var(--iqel-bc); box-shadow: var(--iqel-shadow, none); backdrop-filter: var(--iqel-blur, none); -webkit-backdrop-filter: var(--iqel-blur, none);
  transform: rotate(var(--iqel-rot, 0deg)); }
.iqel-shape[data-shape="rectangle"] .iqel-shape__s { border-radius: 0; }
.iqel-shape[data-shape="rounded"] .iqel-shape__s { border-radius: var(--iqel-rc, var(--iqel-r, 16px)); }
.iqel-shape:is([data-shape="square"], [data-shape="circle"]) .iqel-shape__s { width: auto; height: 100%; max-width: 100%; aspect-ratio: 1; }
@container iqel (max-aspect-ratio: 1) { .iqel-shape:is([data-shape="square"], [data-shape="circle"]) .iqel-shape__s { width: 100%; height: auto; } }
.iqel-shape { container: iqel / size; }
.iqel-shape[data-shape="square"] .iqel-shape__s { border-radius: 0; }
.iqel-shape:is([data-shape="circle"], [data-shape="ellipse"]) .iqel-shape__s { border-radius: 50%; }
.iqel-shape[data-shape="pill"] .iqel-shape__s { border-radius: 9999px; }
.iqel-shape[data-shape="triangle"] .iqel-shape__s { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.iqel-shape { position: relative; }
.iqel-shape__o { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; }

/* line */
.iqel-line { display: grid; place-items: center; opacity: var(--iqel-o, 1); }
.iqel-line__l { border: 0; }
.iqel-line[data-orient="h"] .iqel-line__l { width: 100%; height: 0; border-top: var(--iqel-lw, 2px) var(--iqel-ls, solid) var(--iqel-lc); }
.iqel-line[data-orient="v"] .iqel-line__l { height: 100%; width: 0; border-left: var(--iqel-lw, 2px) var(--iqel-ls, solid) var(--iqel-lc); }

/* spacer: nothing on a dashboard (Widget Studio outlines it while designing: components/studio/studio.css) */
.iqel-spacer { pointer-events: none; }

/* badge */
.iqel-badge { display: inline-flex; align-items: center; justify-content: center; gap: 5px; padding: 0 10px; border-radius: 999px; font-size: var(--iqel-fs, 12px); font-weight: var(--iq-fw-status, 600);
  white-space: nowrap; overflow: hidden; color: var(--iqel-c); background: color-mix(in srgb, var(--iqel-c) 16%, transparent); }
.iqel-badge[data-style="filled"] { color: var(--accent-on, #1a0e04); background: var(--iqel-c); }
.iqel-badge[data-style="outline"] { background: transparent; box-shadow: inset 0 0 0 1.5px var(--iqel-c); }
.iqel-badge__t { overflow: hidden; text-overflow: ellipsis; }
.iqel[data-state="unavailable"] { opacity: var(--unavailable-opacity, .45); }

/* panel (Group / container) */
/* the panel's OPACITY is its BACKGROUND's (a layer behind the content), never the element's: its title and the elements on it stay fully
   visible — the theme's card surface may be a gradient, so the background is a layer at that opacity, not a colour mix */
.iqel-panel { position: relative; isolation: isolate; border-radius: var(--iqel-r, 16px); padding: 10px 12px; }
.iqel-panel::before { content: ''; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none; opacity: var(--iqel-o, 1); }
.iqel-panel[data-style="card"]::before { background: var(--iqel-pbg, var(--device-surface)); }
.iqel-panel[data-style="card"] { box-shadow: var(--device-shadow); }
.iqel-panel[data-style="soft"]::before { background: var(--iqel-pbg, color-mix(in srgb, var(--surface-secondary) 70%, transparent)); }
.iqel-panel[data-style="soft"] { box-shadow: inset 0 0 0 1px var(--border-subtle); }
.iqel-panel[data-style="outline"]::before { background: var(--iqel-pbg, transparent); }
.iqel-panel[data-style="outline"] { box-shadow: inset 0 0 0 1px var(--border-primary); }
/* a panel with its own LOOK (IniqLook): the look's layers are its background, border and shadow */
.iqel-panel[data-look]::before { display: none; }
.iqel-panel[data-look] { box-shadow: var(--lk-shadow, none) !important; border-radius: var(--lk-radius, var(--iqel-r, 16px)); }
.iqel-panel[data-style="glass"]::before { background: var(--iqel-pbg, color-mix(in srgb, var(--surface-primary) 55%, transparent)); }
.iqel-panel[data-style="glass"] {  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .18), inset 0 0 0 1px rgba(255, 255, 255, .1);
  -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }

.iqel-panel__t { display: block; font-size: 13px; font-weight: var(--iq-fw-title, 700); color: var(--text-heading, var(--text-primary)); }

/* progress bar */
.iqel-bar { display: flex; align-items: center; gap: 10px; }
.iqel-bar__track { position: relative; flex: 1; height: var(--iqel-h, 10px); border-radius: var(--iqel-r, 999px); background: var(--iqel-t); overflow: hidden; }
.iqel-bar__fill { position: absolute; inset: 0 auto 0 0; width: calc(var(--iqel-f, 0) * 100%); border-radius: inherit; background: linear-gradient(90deg, var(--iqel-c), var(--iqel-c2, var(--iqel-c))); transition: width var(--dur-medium, .2s) var(--ease, ease); }
.iqel-bar[data-thumb] .iqel-bar__track { overflow: visible; }
.iqel-bar__thumb { position: absolute; top: 50%; left: calc(var(--iqel-f, 0) * 100%); width: var(--iqel-th); height: var(--iqel-th); border-radius: 50%; transform: translate(-50%, -50%);
  background: var(--iqel-thc); box-shadow: var(--iqel-thg); transition: left var(--dur-medium, .2s) var(--ease, ease); }
.iqel-bar__v { flex: none; font-size: 13px; font-weight: var(--iq-fw-status, 600); color: var(--text-secondary); font-variant-numeric: tabular-nums; }

/* gauge (ring / arc) + its value text */
.iqel-gauge { display: grid; place-items: center; }
.iqel-gauge > .iqg { position: absolute; inset: 0; }
.iqel-gauge__v { position: relative; display: flex; align-items: baseline; gap: 2px; color: var(--iqel-tc, var(--text-primary)); font-size: var(--iqel-fs, 24px); line-height: 1; }
.iqel-gauge__v b { font-weight: var(--iq-fw-display, 700); font-variant-numeric: tabular-nums; }
.iqel-gauge__v small { font-size: .5em; color: var(--text-secondary); }

/* status indicator */
.iqel-status { display: flex; align-items: center; gap: 8px; font-size: var(--iqel-fs, 13px); font-weight: var(--iq-fw-status, 600); color: var(--text-secondary); }
.iqel-status__dot { flex: none; width: .75em; height: .75em; border-radius: 50%; background: var(--iqel-c); box-shadow: 0 0 0 3px color-mix(in srgb, var(--iqel-c) 20%, transparent); }
.iqel-status[data-pulse="true"] .iqel-status__dot { animation: iqel-pulse 1.8s ease-in-out infinite; }
.iqel-status__t { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@keyframes iqel-pulse { 50% { box-shadow: 0 0 0 7px color-mix(in srgb, var(--iqel-c) 0%, transparent); } }
@media (prefers-reduced-motion: reduce) { .iqel-status[data-pulse="true"] .iqel-status__dot { animation: none; } .iqel-bar__fill { transition: none; } }

/* label + value */
.iqel-lv { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.iqel-lv[data-layout="stack"] { flex-direction: column; align-items: flex-start; justify-content: center; gap: 2px; }
.iqel-lv__l { display: inline-flex; align-items: center; gap: 6px; min-width: 0; color: var(--iqel-lc); font-size: var(--iqel-ls, 13px); overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.iqel-lv__v { color: var(--iqel-vc); font-size: var(--iqel-vs, 16px); white-space: nowrap; font-variant-numeric: tabular-nums; }
.iqel-lv__v b { font-weight: var(--iq-fw-display, 700); }
.iqel-lv__v small { font-size: .7em; color: var(--text-secondary); }

/* battery */
.iqel-batt { display: flex; align-items: center; gap: 8px; }
.iqel-batt__b { position: relative; flex: 1; height: 100%; max-height: 40px; min-height: 10px; border-radius: 6px; box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--text-secondary) 70%, transparent); padding: 3px; box-sizing: border-box; }
.iqel-batt__fill { height: 100%; width: calc(var(--iqel-f, 0) * 100%); border-radius: 3px; background: var(--iqel-c); }
.iqel-batt__cap { flex: none; width: 4px; height: 40%; margin-left: -6px; border-radius: 0 2px 2px 0; background: color-mix(in srgb, var(--text-secondary) 70%, transparent); }
.iqel-batt__bolt { position: absolute; inset: 0; display: none; place-items: center; }
.iqel-batt__bolt::before { content: ""; width: 10px; height: 14px; background: var(--text-primary); clip-path: polygon(60% 0, 0 58%, 45% 58%, 35% 100%, 100% 40%, 55% 40%); }
.iqel-batt[data-charging="true"] .iqel-batt__bolt { display: grid; }
.iqel-batt__v { flex: none; font-size: 13px; font-weight: var(--iq-fw-status, 600); color: var(--text-secondary); font-variant-numeric: tabular-nums; }
.iqel-batt[data-orient="v"] { flex-direction: column-reverse; }
.iqel-batt[data-orient="v"] .iqel-batt__b { width: 100%; max-width: 40px; height: auto; flex: 1; max-height: none; display: flex; align-items: flex-end; }
.iqel-batt[data-orient="v"] .iqel-batt__fill { width: 100%; height: calc(var(--iqel-f, 0) * 100%); }
.iqel-batt[data-orient="v"] .iqel-batt__cap { width: 40%; height: 4px; margin: 0 0 -6px; border-radius: 2px 2px 0 0; }

/* image overlay */
.iqel-ov { overflow: hidden; border-radius: var(--iqel-r, 16px); display: flex; align-items: flex-end; }
.iqel-ov[data-align="center"] { align-items: center; } .iqel-ov[data-align="top"] { align-items: flex-start; }
.iqel-ov > .iqa { position: absolute; inset: 0; }
.iqel-ov__tint { position: absolute; inset: 0; background: var(--iqel-tint); pointer-events: none; }
.iqel-ov__t { position: relative; padding: 12px 14px; color: var(--iqel-tc, #fff); font-size: var(--iqel-fs, 18px); font-weight: var(--iq-fw-title, 700); text-shadow: 0 1px 3px rgba(0, 0, 0, .45); }

/* FLOW CONNECTOR (IniqFlow inside its own box) */
.iqel-flow { position: relative; width: 100%; height: 100%; }
.iqel-flow > svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.iqel-sun { width: 100%; height: 100%; }

/* CHART element (components/elements/chart.js): SVG at the element's logical size */
.iqch { position: absolute; inset: 0; }
.iqch__svg { display: block; width: 100%; height: 100%; overflow: visible; font-family: inherit; }
.iqch__hit { cursor: pointer; }

/* components/animation/editor.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* the ANIMATION EDITOR dialog (components/animation/editor.js) */
dialog.iqae {
  --ed-chrome: var(--nav-bg, #16171c); --ed-chrome-2: var(--surface-tertiary, #242428); --ed-primary: var(--accent); --ed-on-primary: var(--accent-on);
  width: min(1180px, calc(100vw - 24px)); height: min(860px, calc(100vh - 24px)); display: none; flex-direction: column; overflow: hidden;
  background: var(--surface-secondary, #111113); color: var(--text-primary, #f1f1f3);
}
dialog.iqae[open] { display: flex; }
.iqae-head { flex-wrap: wrap; justify-content: flex-start; padding-bottom: 8px; padding-right: 18px; }
.iqae-head h3 { flex: none; margin-right: 8px; }
.iqae-head .iqae-pick { flex: 0 1 200px; width: auto; min-width: 140px; }
.iqae-head .iqae-modes { flex: none; margin-left: auto; }
.iqae-name { min-width: 120px; flex: 1 1 160px; max-width: 240px; padding: 7px 10px; border: 0; border-radius: 10px; font: 600 13px var(--font); color: var(--text-primary); background: var(--ed-chrome-2); box-shadow: 0 0 0 1px var(--border-primary) inset; }
.iqae-ro { margin: 0 18px 6px; padding: 8px 12px; border-radius: 10px; font-size: 12px; color: var(--text-secondary); background: var(--accent-soft); }
.iqae-body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(320px, 1fr); gap: 14px; padding: 6px 18px 10px; }
.iqae-left { display: flex; flex-direction: column; gap: 8px; min-height: 0; }
.iqae-stage { position: relative; flex: 1; min-height: 240px; border-radius: 14px; overflow: hidden; box-shadow: 0 0 0 1px var(--border-primary) inset; }
.iqae-stage[data-bg="checker"] { background: repeating-conic-gradient(#c9ccd3 0 25%, #f4f5f7 0 50%) 0 0 / 22px 22px; }
.iqae-stage[data-bg="light"] { background: #f6f7f9; }
.iqae-stage[data-bg="dark"] { background: #111317; }
.iqae-stage[data-stale]::after { content: 'Showing the last valid version'; position: absolute; left: 10px; bottom: 10px; padding: 4px 8px; border-radius: 8px; font: 600 11px var(--font); color: #fff; background: rgba(200, 40, 40, .85); }
.iqae-stagebar, .iqae-row, .iqae-inline { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.iqae-inline > span { font-size: 12px; color: var(--text-muted); }
.iqae-tb { padding: 6px 10px; font-size: 12px; }
.iqae-right { display: flex; flex-direction: column; gap: 8px; min-height: 0; overflow: auto; padding-right: 4px; }
.iqae-panel { display: flex; flex-direction: column; gap: 10px; }
.iqae-set { margin: 0; padding: 8px 12px 10px; border: 0; border-radius: 12px; background: var(--ed-chrome-2); box-shadow: 0 0 0 1px var(--border-primary) inset; display: flex; flex-direction: column; gap: 8px; }
.iqae-set legend { padding: 0 4px; font-size: 12px; font-weight: 700; color: var(--text-secondary); }
.iqae-f { display: flex; flex-direction: column; gap: 4px; }
.iqae-lab { font-size: 12px; font-weight: 600; color: var(--text-secondary); }
.iqae-range { display: flex; align-items: center; gap: 8px; } .iqae-range input { flex: 1; } .iqae-range output { min-width: 52px; text-align: right; font-size: 12px; }
.iqae-check { display: flex; align-items: center; gap: 8px; font-size: 13px; }
.iqae-swatches { display: flex; flex-wrap: wrap; gap: 8px; }
.iqae-sw { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 10px; } .iqae-sw input { width: 38px; height: 30px; padding: 0; border: 0; background: none; cursor: pointer; }
.iqae-layers { display: flex; flex-direction: column; gap: 2px; max-height: 180px; overflow: auto; }
.iqae-layer { display: flex; align-items: center; gap: 8px; font-size: 12px; } .iqae-layer--in { padding-left: 22px; }
.iqae-layer__n { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .iqae-layer small { color: var(--text-muted); }
.iqae-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; } .iqae-grid2 .iqae-f:last-child { grid-column: 1 / -1; }
.iqae-set input[type="text"], .iqae-set input[type="number"] { padding: 6px 8px; border: 0; border-radius: 8px; font: 500 12px var(--font); color: var(--text-primary); background: var(--ed-chrome); box-shadow: 0 0 0 1px var(--border-primary) inset; }
.iqae-muted { margin: 0; font-size: 11px; color: var(--text-muted); }
.iqae-code { position: relative; height: 300px; border-radius: 10px; overflow: hidden; background: #0d0f13; box-shadow: 0 0 0 1px var(--border-primary) inset; }
.iqae-hl, .iqae-src { position: absolute; inset: 0; margin: 0; padding: 10px 12px; font: 500 12px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre; tab-size: 2; overflow: auto; }
.iqae-hl { pointer-events: none; color: #c8ccd4; }
.iqae-src { width: 100%; height: 100%; box-sizing: border-box; border: 0; resize: none; color: transparent; background: transparent; caret-color: #fff; outline: none; }
.iqae-src::selection { background: rgba(120, 160, 255, .35); color: transparent; }
.iqae-hl-tag { color: #7fb4ff; } .iqae-hl-a { color: #e0b46c; } .iqae-hl-s { color: #8fd18a; } .iqae-hl-c { color: #7a808c; font-style: italic; }
.iqae-css { min-height: 120px; padding: 10px 12px; border: 0; border-radius: 10px; resize: vertical; font: 500 12px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; color: #e6e8ec; background: #0d0f13; box-shadow: 0 0 0 1px var(--border-primary) inset; white-space: pre; }
.iqae-valid p { margin: 0; padding: 6px 10px; border-radius: 8px; font-size: 12px; }
.iqae-err { color: #fff; background: rgba(200, 40, 40, .8); } .iqae-warn { color: var(--text-primary); background: rgba(230, 160, 30, .25); } .iqae-ok { color: var(--text-secondary); background: rgba(60, 170, 90, .18); }
.iqae-confirm { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 0 18px 8px; padding: 10px 12px; border-radius: 12px; background: var(--ed-chrome-2); box-shadow: 0 0 0 1px var(--accent-line) inset; }
.iqae-confirm[hidden] { display: none; } .iqae-confirm p { flex: 1 1 260px; margin: 0; font-size: 13px; }
.iqae-status { min-height: 18px; margin: 0 18px 6px; font-size: 12px; color: var(--text-secondary); }
.iqae-status[data-kind="error"] { color: var(--danger); } .iqae-status[data-kind="ok"] { color: var(--success, #3aa55a); }
.iqae-foot { flex-wrap: wrap; } .iqae-grow { flex: 1; }
.iqae-danger { color: var(--danger); }
@media (max-width: 820px) {
  .iqae-head h3 { width: 100%; } .iqae-head .iqae-modes { margin-left: 0; }
  dialog.iqae { width: 100vw; max-width: 100vw; height: 100dvh; max-height: 100dvh; margin: 0; border-radius: 0; }
  .iqae-body { grid-template-columns: 1fr; overflow: auto; } .iqae-stage { min-height: 220px; } .iqae-right { overflow: visible; }
}
.iqae [hidden] { display: none !important; }

/* widgets/default/studio/studio.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   Studio widget — a composed widget: its logical canvas (.stw__stage, the design size) scaled to the widget's own box; each component in
   its own box (.stw__c). The components draw themselves (their shared CSS); this only places them.
   ========================================================================== */
.stw {
  position: relative; overflow: hidden; min-width: 0; min-height: 0;
  border-radius: var(--radius-device);
  color: var(--text-primary); font-family: var(--font);
  background: radial-gradient(120% 90% at 100% 0%, rgba(255, 255, 255, .03), transparent 60%), linear-gradient(165deg, var(--surface-primary-top) 0%, var(--surface-primary) 58%, var(--surface-secondary) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .055), inset 0 0 0 1px rgba(255, 255, 255, .03), 0 12px 26px -16px rgba(0, 0, 0, .75);
}
.stw__stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }
.stw__c { position: absolute; display: flex; align-items: center; justify-content: center; box-sizing: border-box; min-width: 0; min-height: 0; }
.stw__c > .iqa { flex: 1 1 auto; align-self: stretch; }
.stw__c > .iqf { max-width: 100%; }
.stw__c > .iqc-seg { max-width: 100%; }
.stw__missing { position: absolute; inset: 0; display: grid; place-items: center; margin: 0; padding: 12px; text-align: center; font-size: 13px; color: var(--text-muted); }
/* a component whose Visible is off (Widget Studio's Layers): not shown on a dashboard (Studio draws it faintly: components/studio) */
.stw__c[data-hidden] { visibility: hidden; }
/* SHOW WHEN: a component whose widget property has no source in this copy is not drawn (Widget Studio's canvas shows it faintly) */
.stw__c[data-absent] { display: none; }

.stw__c[data-tap] { cursor: pointer; }
.stw__c[data-tap]:focus-visible { outline: var(--focus-ring); outline-offset: 2px; border-radius: 8px; }

/* components/look/look.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* IniqLook — a layout surface's appearance (components/look/look.js). The layers sit BEHIND the surface's content
   (isolation + z-index -1), share its corners and never take pointer events. */
.iq-look {
  position: relative;
  isolation: isolate;
  border-radius: var(--lk-radius, var(--lk-r0, 0px));
  box-shadow: var(--lk-shadow, none);
  font-family: var(--lk-font, inherit);
  font-weight: var(--lk-fweight, inherit);
}
.iq-look::after {                                  /* the border is drawn over the layers, inside the edge */
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 2;
  border: var(--lk-border, 0 solid transparent);
}
.iq-look__l { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: -1; }
.iq-look__l[hidden] { display: none; }
.iq-look__img { background-repeat: no-repeat; }
.iq-look__img, .iq-look__ov { overflow: hidden; }
.iq-look__sheen { background: linear-gradient(180deg, rgba(255, 255, 255, .22) 0%, rgba(255, 255, 255, .06) 22%, rgba(255, 255, 255, 0) 48%); mix-blend-mode: screen; }
.iq-look--edge::before {                          /* a glass edge: a thin light rim, brighter at the top */
  content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 1;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), inset 0 0 0 1px rgba(255, 255, 255, .09);
}
/* the surface's own text (titles, navigation, headings) */
.iq-look { color: var(--lk-text, var(--text-primary)); }
.iq-look--text { --text-primary: var(--lk-text, var(--text-primary)); --text-secondary: var(--lk-muted, var(--text-secondary)); --text-muted: var(--lk-muted, var(--text-muted)); --accent: var(--lk-accent, var(--accent)); }
/* no backdrop blur in this browser: a glass surface keeps its text readable with an (almost) opaque tint */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .iq-look--glass > .iq-look__paint { opacity: var(--lk-fallback-a, .9) !important; }
}

/* components/popup/popup.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   Popup host (current development theme; shared tokens). The layer is the application's screen.
   ========================================================================== */
.mpop { position: absolute; inset: 0; z-index: 40; display: grid; place-items: center; padding: 24px; font-family: var(--font); }
.mpop.is-passthrough { pointer-events: none; }
.mpop.is-passthrough .mpop__panel { pointer-events: auto; }
.mpop.is-leaving { pointer-events: none; }
.mpop__backdrop { position: absolute; inset: 0; background: rgba(4, 4, 6, .66); }
.mpop__backdrop.is-clear { background: transparent; }
.mpop__panel {
  position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0; max-width: 100%; max-height: 100%;
  border-radius: var(--radius-xl); color: var(--text-primary); overflow: hidden;
  /* on the page colour underneath: opaque even when a glass theme makes the surfaces translucent (nothing shows through a popup) */
  background: linear-gradient(165deg, var(--surface-primary-top), var(--surface-primary) 55%, var(--surface-secondary)), var(--page-bg, #0e1117);
  box-shadow: 0 30px 80px -20px rgba(0, 0, 0, .85), inset 0 0 0 1px var(--border-primary);
}
.mpop__panel:focus { outline: none; }
.mpop__head { position: relative; z-index: 2; flex: none; display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 8px 8px 0 18px; }
.mpop__titles { flex: 1; min-width: 0; }
.mpop__subtitle { margin: 2px 0 0; font-size: 13px; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mpop__end { flex: none; display: flex; align-items: center; gap: var(--mpop-gap, 10px); margin-left: auto; }
.mpop__head[data-align="center"] .mpop__titles { text-align: center; }
.mpop__head[data-title="large"] .mpop__title { font-size: clamp(22px, 3.2vw, 32px); letter-spacing: -.01em; }
.mpop__head[data-title="n"] .mpop__title { font-size: var(--mpop-title, 16px); letter-spacing: -.01em; line-height: 1.1; }
/* a header over the picture: the room's look (round, translucent buttons; white type) */
.mpop__head.is-over { padding: 20px 20px 0 22px; }
.mpop__head.is-over .mpop__title { color: #fff; text-shadow: 0 2px 14px rgba(0, 0, 0, .55); }
.mpop__head.is-over .mpop__subtitle { color: rgba(255, 255, 255, .78); text-shadow: 0 1px 8px rgba(0, 0, 0, .5); }
/* header buttons, in two regions (left · right). Style: solid (a raised control) · glass (round, translucent — over a picture) ·
   plain (the bare icon); size small · medium · large; an optional token colour for the icon (--mpop-btn-c). */
.mpop__start { flex: none; display: flex; align-items: center; gap: var(--mpop-gap, 10px); }
.mpop__btn { --mpop-btn: 44px; --mpop-btn-i: 18px; flex: none; box-sizing: border-box; width: var(--mpop-btn); height: var(--mpop-btn); border: 0; border-radius: calc(var(--mpop-btn) * .3); display: grid; place-items: center; color: var(--mpop-btn-c, var(--text-secondary)); background: var(--control-raised); cursor: pointer; padding: 0; transition: background var(--dur-fast, .15s) ease, color var(--dur-fast, .15s) ease; }
/* each button's own style (bare · subtle · outline · filled), shape (circle · rounded) and treatment (normal · accent) — theme tokens only */
.mpop__btn[data-shape="circle"] { border-radius: 50%; }
.mpop__btn[data-style="bare"] { background: transparent; box-shadow: none; }
.mpop__btn[data-style="subtle"] { color: var(--mpop-btn-c, var(--text-primary)); background: color-mix(in srgb, var(--surface-primary) 52%, transparent); box-shadow: inset 0 0 0 1px var(--border-subtle); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.mpop__btn[data-style="outline"] { color: var(--mpop-btn-c, var(--text-primary)); background: color-mix(in srgb, var(--surface-primary) 22%, transparent); box-shadow: inset 0 0 0 1.5px var(--border-primary); }
.mpop__btn[data-style="filled"] { color: var(--mpop-btn-c, var(--text-primary)); background: var(--control-raised); box-shadow: inset 0 0 0 1px var(--border-subtle); }
.mpop__btn[data-tone="accent"] { color: var(--mpop-btn-c, var(--accent)); }
.mpop__btn[data-tone="accent"][data-style="subtle"] { background: color-mix(in srgb, var(--accent) 16%, color-mix(in srgb, var(--surface-primary) 52%, transparent)); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--accent) 35%, transparent); }
.mpop__btn[data-tone="accent"][data-style="outline"] { box-shadow: inset 0 0 0 1.5px var(--accent), 0 0 18px -6px color-mix(in srgb, var(--accent) 60%, transparent); }
.mpop__btn[data-tone="accent"][data-style="filled"] { color: var(--mpop-btn-c, var(--accent-on, #1a1006)); background: var(--accent); box-shadow: none; }
/* over the picture: light icons, a soft shadow for the bare ones */
.mpop__head.is-over .mpop__btn:not([data-tone="accent"]) { color: var(--mpop-btn-c, #fff); }
.mpop__head.is-over .mpop__btn[data-style="bare"] { filter: drop-shadow(0 1px 6px rgba(0, 0, 0, .6)); }
.mpop__btn svg, .mpop__btn-ic { width: var(--mpop-btn-i); height: var(--mpop-btn-i); }
.mpop__btn-ic { display: grid; }
.mpop__btn-ic svg { width: 100%; height: 100%; }
.mpop__btn:hover { color: var(--mpop-btn-c, var(--text-primary)); }
.mpop__btn:focus-visible { outline: var(--focus-ring); outline-offset: 2px; }
.mpop__title.is-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; }

/* HERO INFORMATION: a structured 3 × 3 grid — rows top · centre · bottom × columns left · centre · right (popup.js heroFacts); several
   items in one cell sit side by side in list order (wrapping, never overlapping). It is BELOW the header (title, buttons): nothing in it
   runs under them. With a picture each row is at least a third of the area over the picture (more when its content needs it), so top /
   centre / bottom are genuinely different places on the picture (an empty row keeps its share); without one the rows simply stack. A narrow popup reflows each row: its centre
   item on its own line, then its left / right items. Presentations: card (subtle surface) · emphasis (a large value) · minimal (bare).
   Sizes are independent: value s · m · l · xl, label s · m · l, icon s · m · l · xl. */
.mpop__info { position: relative; z-index: 1; flex: none; container-type: inline-size; padding: 14px 20px 4px; box-sizing: border-box; }
/* the area over the picture, shared by the three rows (each row at least a third of it — more when its content needs it) */
.mpop__info[data-hero="small"] { --mpop-row: 4px; }   /* a compact header: the facts sit right under the title */
.mpop__info[data-hero="medium"] { --mpop-row: 46px; }
.mpop__info[data-hero="large"] { --mpop-row: 80px; }
.mpop__info[data-hero="full"] { --mpop-row: 90px; }
.mpop__facts {
  display: grid; column-gap: 16px; row-gap: 0;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); grid-template-rows: repeat(3, minmax(var(--mpop-row, 0px), auto));
  grid-template-areas: "top-left top-center top-right" "center-left center-center center-right" "bottom-left bottom-center bottom-right";
}
.mpop__slot { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; min-width: 0; padding-block: 4px; }
.mpop__slot[data-empty] { display: none; }
.mpop__slot[data-slot="left"] { justify-content: flex-start; }
.mpop__slot[data-slot="center"] { justify-content: center; }
.mpop__slot[data-slot="right"] { justify-content: flex-end; }
.mpop__slot[data-row="top"] { align-self: start; align-items: flex-start; }
.mpop__slot[data-row="center"] { align-self: center; }
.mpop__slot[data-row="bottom"] { align-self: end; align-items: flex-end; }
.mpop__slot[data-cell="top-left"] { grid-area: top-left; } .mpop__slot[data-cell="top-center"] { grid-area: top-center; } .mpop__slot[data-cell="top-right"] { grid-area: top-right; }
.mpop__slot[data-cell="center-left"] { grid-area: center-left; } .mpop__slot[data-cell="center-center"] { grid-area: center-center; } .mpop__slot[data-cell="center-right"] { grid-area: center-right; }
.mpop__slot[data-cell="bottom-left"] { grid-area: bottom-left; } .mpop__slot[data-cell="bottom-center"] { grid-area: bottom-center; } .mpop__slot[data-cell="bottom-right"] { grid-area: bottom-right; }
/* one item: [icon] value / label — every size its own */
.mpop__fact { --fact-c: var(--text-primary); --fact-v: 18px; --fact-l: 12px; --fact-i: 30px; display: inline-flex; align-items: center; gap: 12px; min-width: 0; max-width: 100%; color: var(--text-primary); }
.mpop__fact[data-vsize="s"] { --fact-v: 15px; }
.mpop__fact[data-vsize="m"] { --fact-v: 18px; }
.mpop__fact[data-vsize="l"] { --fact-v: clamp(24px, 5cqi, 34px); }
.mpop__fact[data-vsize="xl"] { --fact-v: clamp(36px, 9cqi, 64px); }
.mpop__fact[data-lsize="s"] { --fact-l: 12px; }
.mpop__fact[data-lsize="m"] { --fact-l: 13.5px; }
.mpop__fact[data-lsize="l"] { --fact-l: 16px; }
.mpop__fact[data-isize="s"] { --fact-i: 20px; }
.mpop__fact[data-isize="m"] { --fact-i: 30px; }
.mpop__fact[data-isize="l"] { --fact-i: 40px; }
.mpop__fact[data-isize="xl"] { --fact-i: 56px; }
.mpop__fact-ic { flex: none; display: grid; place-items: center; width: min(var(--fact-i), 22cqi); height: min(var(--fact-i), 22cqi); color: var(--fact-c); }
.mpop__fact-ic svg { width: 100%; height: 100%; }
.mpop__fact-ic[data-iqi-bg] { width: calc(var(--fact-i) * 1.35); height: calc(var(--fact-i) * 1.35); }
.mpop__fact-txt { display: flex; flex-direction: column; align-items: flex-start; min-width: 0; text-align: left; }
.mpop__fact[data-align="center"] .mpop__fact-txt { align-items: center; text-align: center; }
.mpop__fact[data-align="end"] .mpop__fact-txt { align-items: flex-end; text-align: right; }
.mpop__fact[data-label-pos="above"] .mpop__fact-txt { flex-direction: column-reverse; }
.mpop__fact-v { max-width: 100%; font-size: min(var(--fact-v), 18cqi); font-weight: 700; line-height: 1.15; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mpop__fact[data-vsize="xl"] .mpop__fact-v, .mpop__fact[data-vsize="l"] .mpop__fact-v, .mpop__fact[data-big] .mpop__fact-v { letter-spacing: -.02em; line-height: 1.02; }
.mpop__fact[data-value-tone="icon"] .mpop__fact-v { color: var(--fact-c); }
.mpop__fact-l { max-width: 100%; margin-top: 2px; font-size: var(--fact-l); color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mpop__fact[data-label-pos="above"] .mpop__fact-l { margin: 0 0 2px; }
.mpop__fact[data-icon-pos="top"] { flex-direction: column; gap: 6px; }
.mpop__fact[data-icon-pos="top"][data-align="start"] { align-items: flex-start; }
.mpop__fact[data-icon-pos="top"][data-align="end"] { align-items: flex-end; }
.mpop__fact[data-style="card"] { padding: 12px 18px 12px 14px; border-radius: 18px; background: color-mix(in srgb, var(--surface-primary) 62%, transparent); box-shadow: inset 0 0 0 1px var(--border-subtle); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.mpop__fact[data-style="emphasis"] { gap: 4px 12px; }
.mpop__fact[data-state="unavailable"] .mpop__fact-v, .mpop__fact[data-state="missing"] .mpop__fact-v { color: var(--text-muted); font-weight: 600; }
/* a large (emphasis) value that cannot be read ("Not found", "Unavailable") is a note, not the headline: the size of an ordinary value */
.mpop__fact[data-style="emphasis"][data-state="missing"] .mpop__fact-v, .mpop__fact[data-style="emphasis"][data-state="unavailable"] .mpop__fact-v { font-size: clamp(18px, 4cqi, 26px); letter-spacing: 0; }
/* over the picture: white type with a soft shadow (the card keeps its surface) */
.mpop__info.is-over .mpop__fact:not([data-style="card"]) .mpop__fact-v { color: #fff; text-shadow: 0 2px 16px rgba(0, 0, 0, .55); }
.mpop__info.is-over .mpop__fact:not([data-style="card"])[data-value-tone="icon"] .mpop__fact-v { color: var(--fact-c); }
.mpop__info.is-over .mpop__fact:not([data-style="card"]) .mpop__fact-l { color: rgba(255, 255, 255, .8); text-shadow: 0 1px 8px rgba(0, 0, 0, .5); }
@container (max-width: 520px) {
  /* narrow: per row, the centre item on its own line, its left / right items below — the vertical order is kept */
  .mpop__facts { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-rows: auto minmax(var(--mpop-row, 0px), auto) auto minmax(var(--mpop-row, 0px), auto) auto minmax(var(--mpop-row, 0px), auto);
    grid-template-areas: "top-center top-center" "top-left top-right" "center-center center-center" "center-left center-right" "bottom-center bottom-center" "bottom-left bottom-right"; }
  .mpop__fact[data-style="card"] { padding: 10px 14px 10px 12px; gap: 10px; }
}
/* the header picture: over the top of the popup (hero) or the whole popup; its own treatment, then a shade into the surface */
.mpop__hero { position: absolute; left: 0; right: 0; top: 0; z-index: 0; height: var(--mpop-hero, 300px); overflow: hidden; pointer-events: none; }
.mpop__hero[data-hero="small"] { --mpop-hero: 180px; }
.mpop__hero[data-hero="large"] { --mpop-hero: 400px; }
.mpop__hero[data-hero="full"] { --mpop-hero: 100%; }
.mpop__hero img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 35%; display: block; }
.mpop__hero[data-treatment="dark"] img { filter: brightness(.68); }
.mpop__hero[data-treatment="dim"] img { opacity: .55; }
.mpop__hero[data-treatment="soft"] img { filter: blur(5px) saturate(.9); transform: scale(1.06); }
.mpop__shade { position: absolute; inset: 0; --a: .35; --b: .85;
  background: linear-gradient(180deg, rgba(8, 8, 12, calc(var(--a) * .9)) 0%, rgba(8, 8, 12, calc(var(--a) * .4)) 35%, color-mix(in srgb, var(--surface-primary) calc(var(--b) * 100%), transparent) 100%); }
.mpop__hero[data-overlay="light"] .mpop__shade { --a: .18; --b: .75; }
.mpop__hero[data-overlay="strong"] .mpop__shade { --a: .6; --b: .95; }
.mpop__hero[data-hero="full"] .mpop__shade { background: linear-gradient(180deg, rgba(8, 8, 12, calc(var(--a) * .9)), rgba(8, 8, 12, calc(.35 + var(--a) * .6)) 45%, color-mix(in srgb, var(--surface-primary) calc(var(--b) * 100%), transparent)); }
.mpop__panel.has-hero > .mpop__body { position: relative; z-index: 1; }
.mpop__icon { width: 22px; height: 22px; display: grid; color: var(--accent); }
.mpop__icon svg { width: 100%; height: 100%; }
.mpop__title { flex: 1; min-width: 0; margin: 0; font-size: 16px; font-weight: var(--iq-fw-title); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mpop__body { position: relative; flex: 1 1 auto; min-height: 0; padding: 16px; overflow: auto; overscroll-behavior: contain; scrollbar-width: none; }
.mpop__body::-webkit-scrollbar { display: none; }   /* scrolls by wheel, trackpad and touch, without a scrollbar */
.mpop__body > .mf { height: auto; min-height: var(--mf-content-h, 0); }
.mpop[data-size="fit"] .mpop__body > .mf { width: var(--mf-w); height: var(--mf-h); min-height: 0; }
/* mobile: a sheet from the bottom */
.mpop[data-bp="mobile"] { place-items: end stretch; padding: 0; }
.mpop[data-bp="mobile"] .mpop__panel { border-radius: 24px 24px 0 0; }
.mpop[data-bp="mobile"] .mpop__body { padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px)); }
.mpop[data-bp="mobile"][data-size="full"] .mpop__panel { border-radius: 0; }
/* mobile position (mobilePosition): at the top, centred, or the whole screen instead of the bottom sheet */
.mpop[data-bp="mobile"][data-mpos="top"] { place-items: start stretch; }
.mpop[data-bp="mobile"][data-mpos="top"] .mpop__panel { border-radius: 0 0 24px 24px; padding-top: env(safe-area-inset-top, 0px); }
.mpop[data-bp="mobile"][data-mpos="top"] .mpop__body, .mpop[data-bp="mobile"][data-mpos="center"] .mpop__body { padding-bottom: 16px; }
.mpop[data-bp="mobile"][data-mpos="center"] { place-items: center stretch; padding: 0 12px; }
.mpop[data-bp="mobile"][data-mpos="center"] .mpop__panel { border-radius: 24px; }
.mpop[data-bp="mobile"][data-mpos="full"] .mpop__panel { border-radius: 0; padding-top: env(safe-area-inset-top, 0px); }
/* mobile: the header keeps its buttons reachable and the title readable — medium buttons a little smaller, a long title on two lines */
.mpop[data-bp="mobile"] .mpop__head.is-over, .ed-popstage[data-bp="mobile"] .mpop__head.is-over { padding: 16px 14px 0 16px; gap: 10px; }
.mpop[data-bp="mobile"] .mpop__title, .ed-popstage[data-bp="mobile"] .mpop__title { white-space: normal; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-height: 1.15; }
.mpop[data-bp="mobile"] .mpop__info, .ed-popstage[data-bp="mobile"] .mpop__info { padding: 14px 16px 4px; }
/* a narrow (mobile) header: configured buttons keep their look but never crowd out the title (at most 56 px; icons follow) */
.mpop[data-bp="mobile"] .mpop__btn, .ed-popstage[data-bp="mobile"] .mpop__btn { width: min(var(--mpop-btn), 56px); height: min(var(--mpop-btn), 56px); }
.mpop[data-bp="mobile"] .mpop__btn svg, .mpop[data-bp="mobile"] .mpop__btn-ic, .ed-popstage[data-bp="mobile"] .mpop__btn svg, .ed-popstage[data-bp="mobile"] .mpop__btn-ic { width: min(var(--mpop-btn-i), 28px); height: min(var(--mpop-btn-i), 28px); }
.mpop[data-bp="mobile"] .mpop__head[data-title="n"] .mpop__title { font-size: min(var(--mpop-title, 16px), 30px); }

/* components/theme/theme.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* ==========================================================================
   Theme look + dashboard background (components/theme/theme.js writes the values; this file only USES them).
   Every rule is scoped to a data attribute the theme sets on its root, so with no theme (IniqDash Original) nothing here applies.
   Nothing here changes a size or a position: backgrounds are painted behind the content (absolute pseudo-elements, no layout),
   blur is a backdrop filter, glow is a shadow.
   ========================================================================== */

/* a theme change happens in ONE frame (components/theme/theme.js suspendTransitions): no element fades through in-between colours */
[data-theme-switching], [data-theme-switching] *, [data-theme-switching] *::before, [data-theme-switching] *::after { transition: none !important; }

/* headings follow the theme's heading colour only when the theme sets one (otherwise they keep inheriting, as always) */
:where([data-theme-heading]) :where(.ed-dash-title, .mc__title, .tsg-th__title) { color: var(--text-heading); }

/* widget compatibility: the Sensor card draws its own dark gradient; under a theme it uses the shared card surface like the other
   device cards (without a theme — IniqDash Original — it keeps its own look) */
:where([data-theme]) .sw { background: var(--device-surface); box-shadow: var(--device-shadow); }

/* frosted cards: the device card family and panels (their own radius clips the blur) */
:where([data-theme-blur]) :where(.lw, .cw, .sw, .iq-room, .pr, .iq-act, .ap, .wx, .ca, .mc--primary, .bw__b, .mtabs[data-style="panel"]) {
  -webkit-backdrop-filter: blur(var(--theme-blur)) saturate(1.15);
  backdrop-filter: blur(var(--theme-blur)) saturate(1.15);
}

/* glow: the selected page and pressed primary controls */
:where([data-theme-glow]) .mnav__b[aria-current="page"] { box-shadow: inset 0 0 0 1px var(--accent-line), var(--theme-glow); }
:where([data-theme-glow]) .iqc-btn[data-on="true"]:not([data-style="bare"]) { box-shadow: var(--theme-glow); }

/* ---- the DASHBOARD BACKGROUND (the canvas — and the Theme Studio's preview / thumbnails, which draw it the same way):
   colour or gradient, then the image (fit, position, opacity, blur), then the overlay */
[data-theme-bg] :is(.ed-canvas, .ed-mcanvas, .tst-canvas, .tsg-th__canvas) { isolation: isolate; }
[data-theme-bg] :is(.ed-canvas:not([data-design="popup"]), .ed-mcanvas, .tst-canvas, .tsg-th__canvas) { background-image: var(--theme-bg, none); }
[data-theme-bg-image] :is(.ed-canvas, .ed-mcanvas, .tst-canvas, .tsg-th__canvas)::before,
[data-theme-bg-overlay] :is(.ed-canvas, .ed-mcanvas, .tst-canvas, .tsg-th__canvas)::after {
  content: ""; position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none;
}
[data-theme-bg-image] :is(.ed-canvas, .ed-mcanvas, .tst-canvas, .tsg-th__canvas)::before {
  background-image: var(--theme-bg-image);
  background-size: var(--theme-bg-size, cover);
  background-position: var(--theme-bg-position, center);
  background-repeat: no-repeat;
  background-attachment: var(--theme-bg-attach, scroll);
  opacity: var(--theme-bg-opacity, 1);
  filter: var(--theme-bg-blur, none);
  clip-path: inset(0 round 20px);          /* a blurred image never bleeds past the canvas corners */
}
[data-theme-bg-overlay] :is(.ed-canvas, .ed-mcanvas, .tst-canvas, .tsg-th__canvas)::after { background: var(--theme-bg-overlay); }

/* components/artwork/artwork.css */
/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 * Copyright © 2026 Marcel Rymenhout and IniqDash contributors */
/* IniqArtwork — the shared image component (components/artwork/artwork.js): the picture fills its box */
.iqa { position: relative; width: 100%; height: 100%; overflow: hidden; border-radius: var(--iqa-r, 12px); opacity: var(--iqa-o, 1); }
.iqa__img { display: block; width: 100%; height: 100%; object-fit: cover; }
.iqa[data-fit="contain"] .iqa__img { object-fit: contain; }
.iqa[data-fit="fill"] .iqa__img { object-fit: fill; }
.iqa[data-empty] { background: color-mix(in srgb, var(--surface-tertiary, #26272c) 70%, transparent); box-shadow: inset 0 0 0 1px var(--border-subtle, rgba(255, 255, 255, .08)); }

`;var ti=[{family:"Manrope",src:"assets/fonts/manrope-latin-wght-normal.woff2",descriptors:{style:"normal",weight:"200 800",unicodeRange:"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",display:"swap"}},{family:"Manrope",src:"assets/fonts/manrope-latin-ext-wght-normal.woff2",descriptors:{style:"normal",weight:"200 800",unicodeRange:"U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",display:"swap"}},{family:"Inter",src:"assets/fonts/inter/inter-latin-wght-normal.woff2",descriptors:{style:"normal",weight:"100 900",unicodeRange:"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",display:"swap"}},{family:"Inter",src:"assets/fonts/inter/inter-latin-ext-wght-normal.woff2",descriptors:{style:"normal",weight:"100 900",unicodeRange:"U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",display:"swap"}},{family:"Poppins",src:"assets/fonts/poppins/poppins-latin-400-normal.woff2",descriptors:{style:"normal",weight:"400",display:"swap"}},{family:"Poppins",src:"assets/fonts/poppins/poppins-latin-500-normal.woff2",descriptors:{style:"normal",weight:"500",display:"swap"}},{family:"Poppins",src:"assets/fonts/poppins/poppins-latin-600-normal.woff2",descriptors:{style:"normal",weight:"600",display:"swap"}},{family:"Poppins",src:"assets/fonts/poppins/poppins-latin-700-normal.woff2",descriptors:{style:"normal",weight:"700",display:"swap"}}];var ce=null;function K(){return ce||(ce=new CSSStyleSheet,ce.replaceSync(ei.replaceAll("__IQBASE__",ae)),window.IniqShadowSheet=ce,ti.forEach(l=>{try{let e=new FontFace(l.family,`url("${ae}${l.src}") format("woff2")`,l.descriptors);document.fonts.add(e),e.load().catch(()=>{})}catch{}}),ce)}var he=l=>String(l||"").trim().toLowerCase(),oe=new Map,bt=new Set,ue=null,ii=!1,mt=null,gt=null,xt=()=>{let l=document.querySelector("home-assistant");return l&&l.hass},Ue=async(l,e)=>{let t=l||xt();if(!t||!t.connection)return{ok:!1,error:"server_unreachable"};try{return await t.connection.sendMessagePromise(e)}catch(a){return{ok:!1,error:a&&a.code||"server_unreachable",detail:a&&a.message}}},ye=l=>bt.forEach(e=>{try{e(l)}catch(t){console.error("IniqDash",t)}}),ft=l=>{l&&l.id&&oe.set(l.id,l)},A={get loaded(){return ii},ready(l=xt()){let e=l&&l.connection;return e?(ue&&mt===e||(mt=e,ue=(async()=>{try{let t=await e.sendMessagePromise({type:"iniqdash/popups/list"});if(oe.clear(),(t.popups||[]).forEach(ft),ii=!0,gt)try{gt()}catch{}return gt=await e.subscribeMessage(a=>{a.kind==="saved"?ft(a.entry):a.kind==="deleted"&&oe.delete(a.id),ye(a)},{type:"iniqdash/popups/subscribe"}),e.__iqPopups||(e.__iqPopups=!0,e.addEventListener("ready",()=>{mt===e&&(ue=null,A.ready(xt()||l).then(()=>ye({kind:"reload"})))})),ye({kind:"reload"}),!0}catch{return ue=null,!1}})()),ue):Promise.resolve(!1)},get:l=>oe.get(l),all:()=>[...oe.values()].sort((l,e)=>he(l.config.name).localeCompare(he(e.config.name))),taken:(l,e)=>{let t=he(l);return!!t&&[...oe.values()].some(a=>a.id!==e&&he(a.config.name)===t)},freeName(l,e){let t=String(l||"").trim().slice(0,56)||"Popup";if(!A.taken(t,e))return t;for(let a=2;a<1e3;a++){let n=`${t} ${a}`;if(!A.taken(n,e))return n}return t},byName:l=>{let e=he(l);return e?[...oe.values()].find(t=>he(t.config.name)===e):void 0},on(l){return bt.add(l),()=>bt.delete(l)},async save(l,e,t,a){let n=await Ue(l,{type:"iniqdash/popups/save",...e?{popup_id:e}:{},...a?{revision:a}:{},config:t});return n&&n.ok&&(ft(n.popup),ye({kind:"saved",id:n.popup.id,entry:n.popup})),n},async remove(l,e,{force:t=!1,replace:a=null,unlink:n=!1}={}){let o=await Ue(l,{type:"iniqdash/popups/delete",popup_id:e,force:t,...a?{replace_with:a}:{},...n?{unlink:!0}:{}});return o&&o.ok&&(oe.delete(e),ye({kind:"deleted",id:e})),o},usage:l=>Ue(l,{type:"iniqdash/popups/usage"}),migrate:l=>Ue(l,{type:"iniqdash/popups/migrate"})};window.IniqPopupStore=A;var V=[12,8,6,4,3],ai={small:380,medium:560,large:820},Se=300,ze=1600,se=200,ge=1200,le=l=>Number.isInteger(l.width)?l.width:l.size==="full"?null:ai[l.size]||ai.medium,Ai=["single","tabs","pages"],Ge=/^mdi:[a-z0-9-]{1,64}$/,wt=/^[a-z0-9_]+\.[a-z0-9_]+$/,oi=/^(?!.*\.\.)(\/local\/[A-Za-z0-9._\/%-]+|\/api\/image\/serve\/[A-Za-z0-9._\/-]+|https:\/\/[^\s"'<>()]+|assets\/[A-Za-z0-9._\/-]+)$/,Ce=["left","center","right"],Xe=["card","emphasis","minimal"],Z={roomtile:10,light:8,climate:10,media:6,camera:6,weather:6,calendar:8,chart:6,energy:8,entitylist:6,activity:6,todo:8},Li="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",Ii=/^[a-z][a-z0-9]{1,30}$/,vt=l=>String(l||"").trim().toLowerCase(),yt=8192,ni=l=>l===void 0||!!l&&typeof l=="object"&&!Array.isArray(l)&&JSON.stringify(l).length<=yt;function Ee(l,e){let t=window.IniqLook,a=t&&e?t.clean(e):null;return l.classList.toggle("iqp-look",!!a),t&&t.apply(l,a,a?{theme:"var(--ha-card-background, var(--card-background-color, #fff))"}:{none:!0}),!!a}function fe(l){if(!l||typeof l!="object")throw new Error("Invalid configuration");if(l.name!==void 0&&(typeof l.name!="string"||l.name.length>60))throw new Error("name: up to 60 characters");if(l.icon!==void 0&&l.icon!==""&&(typeof l.icon!="string"||!Ge.test(l.icon)))throw new Error("icon: an mdi: icon");if(l.entity!==void 0&&l.entity!==""&&(typeof l.entity!="string"||!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(l.entity)))throw new Error("entity: an entity id");if(l.size!==void 0&&!["small","medium","large","full"].includes(l.size))throw new Error("size: small, medium, large or full");if(l.width!==void 0&&(!Number.isInteger(l.width)||l.width<Se||l.width>ze))throw new Error(`width: ${Se} to ${ze} (pixels)`);if(l.height!==void 0&&(!Number.isInteger(l.height)||l.height<se||l.height>ge))throw new Error(`height: ${se} to ${ge} (pixels)`);if(l.layout!==void 0&&!Ai.includes(l.layout))throw new Error("layout: single, tabs or pages");if(l.subtitle!==void 0&&(typeof l.subtitle!="string"||l.subtitle.length>80))throw new Error("subtitle: up to 80 characters");if(l.image!==void 0&&l.image!==""&&(typeof l.image!="string"||!oi.test(l.image)))throw new Error("image: /local/…, https://… or assets/…");if(l.hero!==void 0&&!["small","medium","large"].includes(l.hero))throw new Error("hero: small, medium or large");if(l.header!==void 0&&l.header!=="none")throw new Error("header: none (or left out)");if(l.dim!==void 0&&(!Number.isInteger(l.dim)||l.dim<0||l.dim>90))throw new Error("dim: 0 to 90 (%)");if(l.blur!==void 0&&(!Number.isInteger(l.blur)||l.blur<0||l.blur>20))throw new Error("blur: 0 to 20 (pixels)");if(l.outside_close!==void 0&&l.outside_close!==!1)throw new Error("outside_close: false (or left out)");if(l.mobile_position!==void 0&&!["top","center","full"].includes(l.mobile_position))throw new Error("mobile_position: top, center or full (or left out)");if(l.hero_info!==void 0){if(!Array.isArray(l.hero_info)||l.hero_info.length>6)throw new Error("hero_info: a list of up to 6 values");l.hero_info.forEach((e,t)=>{let a=e&&Array.isArray(e.count)&&e.count.length&&e.count.length<=48&&e.count.every(n=>typeof n=="string"&&wt.test(n));if(!e||typeof e!="object"||!a&&(typeof e.entity!="string"||!wt.test(e.entity)))throw new Error(`hero_info[${t}]: an entity, or count: [entity ids]`);if(e.slot!==void 0&&!Ce.includes(e.slot))throw new Error(`hero_info[${t}].slot: left, center or right`);if(e.style!==void 0&&!Xe.includes(e.style))throw new Error(`hero_info[${t}].style: card, emphasis or minimal`);if(e.icon!==void 0&&e.icon!==""&&!Ge.test(e.icon))throw new Error(`hero_info[${t}].icon: an mdi: icon`);if(e.label!==void 0&&(typeof e.label!="string"||e.label.length>40))throw new Error(`hero_info[${t}].label: up to 40 characters`)})}if(!ni(l.tabs_look))throw new Error(`tabs_look: a background (an object, up to ${yt} bytes)`);if(l.pages!==void 0){if(!Array.isArray(l.pages)||l.pages.length>12)throw new Error("pages: a list of up to 12 pages");l.pages.forEach((e,t)=>{if(!e||typeof e!="object")throw new Error(`pages[${t}]: a page`);if(!ni(e.look))throw new Error(`pages[${t}].look: a background (an object, up to ${yt} bytes)`);if(e.cards!==void 0&&(!Array.isArray(e.cards)||e.cards.length>40))throw new Error(`pages[${t}].cards: a list of up to 40 cards`);(e.cards||[]).forEach((a,n)=>{let o=a&&typeof a=="object"&&a.card&&typeof a.card=="object"&&typeof a.card.type=="string",s=a&&typeof a=="object"&&a.widget&&typeof a.widget=="object"&&typeof a.widget.type=="string"&&Ii.test(a.widget.type);if(!o&&!s)throw new Error(`pages[${t}].cards[${n}]: { card: { type, … } } or { widget: { type, … } }`);if(a.rows!==void 0&&(!Number.isInteger(a.rows)||a.rows<1||a.rows>24))throw new Error(`pages[${t}].cards[${n}].rows: 1 to 24`);if(a.columns!==void 0&&!V.includes(a.columns))throw new Error(`pages[${t}].cards[${n}].columns: ${V.join(", ")}`)})})}return l}var Q=l=>{let e=Array.isArray(l.pages)&&l.pages.length?l.pages:[{id:"p1",label:"Page 1",cards:[]}];return l.layout==="tabs"||l.layout==="pages"?e:e.slice(0,1)},$e=l=>Q(l).reduce((e,t)=>e+(t.cards||[]).length,0);function Ke(l){let e=new Set,t=new Set,a=(n,o)=>{if(!(!n||o>8)){if(typeof n=="string"){wt.test(n)&&/^(light|switch|fan|climate|media_player|cover|input_boolean|vacuum|humidifier|water_heater|lock)\./.test(n)&&e.add(n);return}typeof n!="object"||t.has(n)||(t.add(n),(Array.isArray(n)?n:Object.values(n)).forEach(s=>a(s,o+1)))}};return(l.cards||[]).forEach(n=>a(n&&(n.card||n.widget),0)),[...e].slice(0,48)}var U=l=>typeof l=="string"&&oi.test(l)?l.startsWith("assets/")?(window.IniqAssetBase||"")+l:l:null,qe=null;function W(){if(!qe){let l=new URL(import.meta.url);qe=import(new URL(`iniqdash-widgets.js${l.search}`,l).href).then(()=>{if(!window.IniqStandard)throw new Error("the IniqDash widgets did not load");return window.IniqStandard}),qe.catch(()=>{qe=null})}return qe}var _t=null;function Ae(){return _t||(_t=window.loadCardHelpers?window.loadCardHelpers():Promise.reject(new Error("Home Assistant cards are not available here"))),_t}var me=new Set,qt=()=>{let l=document.querySelector("home-assistant");return l&&l.hass};async function Ve(l=qt()){if(!l||!l.connection)return[];let e=location.pathname.split("/")[1]||"lovelace",t;try{t=await l.connection.sendMessagePromise({type:"lovelace/config",url_path:e==="lovelace"?null:e})}catch{return[]}let a=[],n=new Set,o=(s,r)=>{if(!(!s||typeof s!="object"||r>12||n.has(s))){if(n.add(s),Array.isArray(s)){s.forEach(d=>o(d,r+1));return}s.type==="custom:iniqdash-popup"&&typeof s.name=="string"&&s.name.trim()&&a.push(s),Object.values(s).forEach(d=>o(d,r+1))}};return o(t,0),a}function St(l,e){let t=document.createElement("iniqdash-popup");t.dataset.transient="",t.style.cssText="position:fixed;width:0;height:0;overflow:hidden",t.setConfig(l),t.hass=qt(),document.body.append(t);let a=setInterval(()=>{let n=qt();n&&n!==t._hass&&(t.hass=n)},1e3);return t._onClosed=()=>{clearInterval(a),t.remove()},t.open(e),!0}async function ee(l,e){if(typeof l!="string"||!l)return!1;let t=[...me].filter(n=>n._linkId===l&&n._config),a=t.find(n=>n.isConnected)||t[0];return a?(a.open(e),!0):(await A.ready(),A.get(l)?St({type:"custom:iniqdash-popup",popup_id:l},e):(console.warn(`IniqDash: popup ${l} was removed`),ri(),!1))}async function Je(l,e){let t=vt(l);if(!t)return!1;let a=[...me].filter(r=>r._config&&vt(r._config.name)===t),n=a.find(r=>r.isConnected)||a[0];if(n)return n.open(e),!0;await A.ready();let o=A.byName(t);if(o)return ee(o.id,e);let s=(await Ve()).find(r=>vt(r.name)===t);return s?St(s,e):(console.warn(`IniqDash: no popup called "${l}"`),ri(),!1)}function ri(){let l=document.querySelector("home-assistant");l&&l.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:"This popup was removed — choose another one in the card’s settings."},bubbles:!0,composed:!0}))}window.IniqPopups={open:Je,openId:ee,list:Ve,store:A};window.addEventListener("ll-custom",l=>{let e=l.detail;e&&(typeof e.iniqdash_popup_id=="string"?ee(e.iniqdash_popup_id,l.composedPath()[0]):typeof e.iniqdash_popup=="string"&&Je(e.iniqdash_popup,l.composedPath()[0]))});var Mi=`
  :host { display: block; }
  :host([data-hidden]:not([data-open])) { display: none; }
  :host([data-hidden][data-open]) { display: block; width: 0; height: 0; overflow: hidden; }
  .iqp-btn { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; box-sizing: border-box; padding: 10px 12px; border: 0; background: none;
    color: var(--primary-text-color); font: inherit; text-align: left; cursor: pointer; border-radius: var(--ha-card-border-radius, 12px); }
  .iqp-btn:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
  .iqp-ic { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; --mdc-icon-size: 22px;
    color: var(--iqp-c, var(--primary-color)); background: color-mix(in srgb, var(--iqp-c, var(--primary-color)) 18%, transparent); }
  .iqp-ic--pic { width: 44px; height: 44px; border-radius: 12px; background: center / cover no-repeat; }
  .iqp-btn[data-on] { --iqp-c: var(--state-active-color, var(--amber-color, #ffc107)); }
  .iqp-txt { flex: 1; min-width: 0; display: grid; line-height: 1.3; }
  .iqp-nm { font-weight: 500; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .iqp-sub { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .iqp-chev { flex: none; color: var(--secondary-text-color); --mdc-icon-size: 20px; }
  .iqp-ghost { opacity: .6; border: 1px dashed var(--divider-color); }
  .iqp-missing { border: 1px dashed var(--error-color, #db4437); } .iqp-missing .iqp-ic { --iqp-c: var(--error-color, #db4437); } .iqp-missing .iqp-btn { cursor: default; }
  .iqp-wait { min-height: 56px; background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--primary-text-color) 6%, transparent), transparent) 0 0 / 200% 100%; animation: iqp-wait 1.4s linear infinite; }
  @keyframes iqp-wait { to { background-position: -200% 0; } }
  .iqp-inline { margin-top: 16px; }
  .iqp-cap { font-size: 12px; color: var(--secondary-text-color); margin: 0 0 6px 4px; }
  /* wider than the button's own cell (the preview pane is wider than the card): the popup at its own width, up to the pane */
  .iqp-inline { position: relative; z-index: 1; }
  .iqp-inline__panel { position: relative; width: max-content; max-width: none; }
  .iqp-inline__panel .iqp-body { width: min(var(--iqp-w, 560px), var(--iqp-pane, 460px)); }
  .mpop:not([data-bp="mobile"]) { align-items: start; padding-top: max(24px, 8vh); }
  dialog.iqp-layer { position: fixed; inset: 0; width: 100%; height: 100vh; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: transparent; overflow: hidden; }
  dialog.iqp-layer::backdrop { background: transparent; }
  /* the shared popup in Home Assistant's theme (its cards are Home Assistant cards) */
  .mpop { position: absolute; }
  .mpop:not([data-look="iniq"]) .mpop__panel { background: var(--primary-background-color, #fafafa); color: var(--primary-text-color); font-family: var(--ha-font-family-body, Roboto, sans-serif);
    border-radius: var(--ha-dialog-border-radius, 24px); box-shadow: 0 30px 80px -20px rgba(0, 0, 0, .6); }
  .mpop[data-bp="mobile"] .mpop__panel { border-radius: var(--ha-dialog-border-radius, 24px) var(--ha-dialog-border-radius, 24px) 0 0; }
  .mpop[data-size="full"] .mpop__panel { border-radius: 0; }
  .mpop[data-bp="mobile"][data-mpos="top"] .mpop__panel { border-radius: 0 0 var(--ha-dialog-border-radius, 24px) var(--ha-dialog-border-radius, 24px); }
  .mpop[data-bp="mobile"][data-mpos="center"] .mpop__panel { border-radius: var(--ha-dialog-border-radius, 24px); }
  .mpop[data-bp="mobile"][data-mpos="full"] .mpop__panel { border-radius: 0; }
  .mpop[data-bp="mobile"][data-mpos="top"] .mpop__body, .mpop[data-bp="mobile"][data-mpos="center"] .mpop__body { padding-bottom: 16px; }
  .mpop:not([data-look="iniq"]) .mpop__title { margin: 0; font-size: 20px; font-weight: 400; color: var(--primary-text-color); }
  .mpop__icon { --mdc-icon-size: 24px; color: var(--primary-color); display: grid; }
  .mpop:not([data-look="iniq"]) .mpop__btn { color: var(--primary-text-color); background: transparent; }
  .mpop:not([data-look="iniq"]) .mpop__btn:hover { background: var(--secondary-background-color); }
  .mpop:not([data-look="iniq"]) .mpop__btn[data-style] { color: var(--primary-text-color); }
  .iqp-inline__panel[data-look="iniq"] { border-radius: 24px; overflow: hidden; }
  .mpop__body { padding: 8px 16px 16px; }
  .iqp-body { width: var(--iqp-w, 560px); max-width: 100%; display: flex; flex-direction: column; gap: 12px; }
  .mpop[data-size="full"] .iqp-body { width: 100%; }
  .mpop[data-bp="mobile"] .iqp-body { width: 100%; }
  /* a phone: the sheet ends above the gesture bar / home indicator (100dvh above already keeps it out from under the browser toolbar) */
  .mpop[data-bp="mobile"] .mpop__body { padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px)); }
  .iqp-tabs { display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; padding: 2px; }
  .iqp-tab { flex: none; display: inline-flex; align-items: center; gap: 6px; padding: 8px 14px; border-radius: 99px; border: 1px solid var(--divider-color);
    background: none; color: var(--primary-text-color); font: inherit; font-size: 14px; cursor: pointer; --mdc-icon-size: 18px; }
  .iqp-tab[aria-selected="true"] { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
  .iqp-tab:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .iqp-track { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; overscroll-behavior-x: contain; }
  .iqp-track::-webkit-scrollbar, .iqp-tabs::-webkit-scrollbar { display: none; }
  .iqp-page { flex: 0 0 100%; min-width: 0; scroll-snap-align: start; container-type: inline-size; }
  .iqp-page[hidden] { display: none; }
  .iqp-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 8px; align-items: start; }
  .iqp-item { grid-column: span var(--iqp-span, 12); min-width: 0; }
  /* a standard widget fills its cell (as in a standalone grid cell); rows: its height in standalone grid rows */
  .iqp-std { position: relative; color: var(--text-primary); font-family: var(--font); }
  .iqp-std[data-rows] { height: calc(var(--iqp-rows) * 40px + (var(--iqp-rows) - 1) * 12px); }
  .iqp-std__w { position: relative; height: 100%; }
  .iqp-std__w > * { height: 100%; }
  .mtabs { min-width: 0; }
  /* a background on the tab bar or on a tab (IniqLook): room around the content, rounded unless the look sets its own corners */
  .mtabs__bar.iqp-look { --lk-r0: 22px; padding: 6px; margin-bottom: 4px; }
  .iqp-page.iqp-look { --lk-r0: 16px; padding: 12px; box-sizing: border-box; }
  .mpop__hero[hidden] { display: none; }
  @container (max-width: 460px) { .iqp-item[data-span="3"], .iqp-item[data-span="4"] { grid-column: span 6; } .iqp-item[data-span="8"] { grid-column: span 12; } }
  /* EMPTY: the IniqDash look of an empty card (the same as an IniqDash Widget card before its widget is chosen) */
  .iqp-empty { grid-column: 1 / -1; min-height: 132px; border-radius: 16px; flex-wrap: wrap; }
  .iqp-empty__add { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px 9px 12px; border: 0; border-radius: 99px; background: #fff; color: #1e1b4b;
    font: 500 14px/1 var(--ha-font-family-body, Roboto, sans-serif); cursor: pointer; --mdc-icon-size: 18px; }
  .iqp-empty__add ha-icon, .iqp-empty__add span { color: #1e1b4b; }
  .iqp-empty__add:hover { background: #e0e7ff; } .iqp-empty__add:focus-visible { outline: 2px solid #93c5fd; outline-offset: 2px; }
  .iqp-btn--empty { color: #fff; background: radial-gradient(120% 140% at 100% 0%, #3b82f6 0%, transparent 55%), linear-gradient(135deg, #0f172a 0%, #1e1b4b 60%, #312e81 100%); }
  .iqp-btn--empty .iqp-sub, .iqp-btn--empty .iqp-chev { color: rgba(255, 255, 255, .75); }
  .iqp-btn--empty .iqp-ic { --iqp-c: #93c5fd; }
  /* a card with a height (an IniqDash widget card): it fills its cell */
  .iqp-item[data-rows]:not(.iqp-std) { height: calc(var(--iqp-rows) * 40px + (var(--iqp-rows) - 1) * 12px); }
  .iqp-item[data-rows]:not(.iqp-std) > * { display: block; height: 100%; }
  .iqp-dots { display: flex; justify-content: center; gap: 8px; padding: 2px 0 0; }
  .iqp-dot { width: 8px; height: 8px; padding: 0; border: 0; border-radius: 99px; background: var(--divider-color); cursor: pointer; transition: width .2s ease, background .2s ease; }
  .iqp-dot[aria-current="true"] { width: 22px; background: var(--primary-color); }
  .iqp-dot:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }`,Ye=null,zt=()=>(Ye||(Ye=new CSSStyleSheet,Ye.replaceSync(Mi)),Ye),T=(l,e,t={})=>{let a=document.createElement(l);return e&&(a.className=e),Object.entries(t).forEach(([n,o])=>{o!=null&&o!==!1&&a.setAttribute(n,o===!0?"":o)}),a},ke=l=>{let e=document.createElement("ha-icon");return e.setAttribute("icon",l),e};function Et(l){let e=window.innerWidth<600,t=U(l.image),a=l.header==="none";return{title:l.name||"Popup",...l.subtitle?{subtitle:l.subtitle}:{},icon:l.icon&&Ge.test(l.icon)&&!t&&!a?l.icon:void 0,...a?{showTitle:!1,showSubtitle:!1}:{},closeButton:!0,closeStyle:t?"subtle":"bare",closeShape:"circle",closeSize:40,closeIconSize:22,...l.back_button?{backButton:!0,backStyle:t?"subtle":"bare",backShape:"circle",backSize:40,backIconSize:22}:{},...t?{image:Li,hero:l.hero||"medium",overlay:"medium"}:{},...Array.isArray(l.hero_info)&&l.hero_info.length?{heroInfo:l.hero_info.map((n,o)=>({id:`h${o+1}`,...Array.isArray(n.count)&&n.count.length?{count:n.count.slice(0,48)}:{entity:n.entity,value:"state"},...n.label?{label:n.label}:{},...n.icon?{icon:n.icon}:{},slot:Ce.includes(n.slot)?n.slot:"left",style:Xe.includes(n.style)?n.style:"card",...n.style==="emphasis"?{valueSize:"xl"}:{}}))}:{},backdrop:!0,outsideClose:l.outside_close!==!1,...l.mobile_position?{mobilePosition:l.mobile_position}:{},escClose:!1,...Number.isInteger(l.dim)?{backdropDim:l.dim}:{},...Number.isInteger(l.blur)&&l.blur>0?{backdropBlur:l.blur}:{},...Number.isInteger(l.height)&&l.size!=="full"?{size:"custom",custom:{desktop:{w:(le(l)||560)+32,h:l.height}}}:{size:l.size==="full"&&!Number.isInteger(l.width)?"full":"fit"},enter:e?"slide-up":"scale",exit:"fade",speed:"fast"}}function Ni(l){return!!(Array.isArray(l.hero_info)&&l.hero_info.length||Q(l).some(e=>(e.cards||[]).some(t=>t&&t.widget)))}function Ct(l){return!!(l.image||Q(l).some(e=>(e.cards||[]).some(t=>t&&(t.widget||t.card&&t.card.standard))))}function $t(l,e){let t=U(e.image);t&&l&&l.querySelectorAll(".mpop__hero").forEach(a=>{let n=a.querySelector("img");a.hidden=!1,n&&n.getAttribute("src")!==t&&(n.addEventListener("load",()=>{a.hidden=!1}),n.src=t)})}var kt=class extends HTMLElement{constructor(){super(),this._root=this.attachShadow({mode:"open"}),this._root.addEventListener("maison:action",e=>window.IniqActions&&window.IniqActions.handle(e)),this._root.adoptedStyleSheets=[K(),zt()],this._cards=[],this._inlineCards=[]}static getConfigElement(){return document.createElement("iniqdash-popup-editor")}static getStubConfig(){return{name:"Popup",icon:"mdi:card-multiple-outline",layout:"single",size:"medium",pages:[{id:"p1",label:"Page 1",cards:[]}]}}setConfig(e){if(e&&typeof e.popup_id=="string"){if(!/^p[0-9a-f]{12}$/.test(e.popup_id))throw new Error("popup_id: a popup of this Home Assistant");this._linkId=e.popup_id,this._own=null,me.add(this),this._off||(this._off=A.on(t=>{(!t.id||t.id===this._linkId||t.kind==="reload")&&this._resolve()})),this._resolve(),A.loaded||A.ready(this._hass).then(()=>this._resolve());return}this._linkId=null,this._config=fe({...e}),me.add(this),this._drawButton()}_resolve(){if(!this._linkId)return;let e=A.get(this._linkId);if(!e){if(!A.loaded){this._config=null,this._drawState("loading");return}this._config=null,this._drawState("missing");return}let t=`${e.id}:${e.revision}`;if(!(t===this._linkKey&&this._config)){this._linkKey=t;try{this._config=fe({...e.config})}catch(a){this._config=null,this._drawState("invalid",a.message);return}this._btnKey=null,this._inlineKey=null,this._drawButton()}}_drawState(e,t){if(this._btnKey=null,!(this._preview||this._edit)&&!this._transient){this._setShown(!1),this._root.replaceChildren();return}if(this._setShown(!0),e==="loading"){this._root.replaceChildren(T("ha-card","iqp-wait"));return}let a=T("ha-card","iqp-missing",{"data-k":"iqp-missing"}),n=T("div","iqp-btn"),o=T("span","iqp-ic");o.append(ke(e==="missing"?"mdi:card-remove-outline":"mdi:alert-circle-outline"));let s=T("span","iqp-txt"),r=T("span","iqp-nm");r.textContent=e==="missing"?"This popup was removed":"This popup cannot be shown";let d=T("span","iqp-sub");d.textContent=e==="missing"?"Edit this card to choose another popup":t||"",s.append(r,d),n.append(o,s),a.append(n),this._root.replaceChildren(a)}set hass(e){let t=!this._hass;this._hass=e,t&&this._linkId&&!A.loaded&&A.ready(e).then(()=>this._resolve()),e&&window.IniqHA&&window.IniqHA.setHass&&window.IniqHA.setHass(e),[...this._cards,...this._inlineCards||[]].forEach(a=>{try{a.hass=e}catch{}}),this._config&&this._config.entity&&this._drawButton()}get hass(){return this._hass}set preview(e){this._preview=!!e,this._redraw()}get preview(){return!!this._preview}set editMode(e){this._edit=!!e,this._redraw()}_redraw(){this._config?this._drawButton():this._linkId&&(this._linkKey=null,this._resolve())}connectedCallback(){me.add(this),this._linkId&&!this._off&&(this._off=A.on(e=>{(!e.id||e.id===this._linkId||e.kind==="reload")&&this._resolve()}),this._resolve()),this._config&&this._drawButton()}_inDialog(){for(let e=this;e;e=e.parentNode||(e instanceof ShadowRoot?e.host:null))if(e.localName==="hui-dialog-edit-card")return!0;return!1}disconnectedCallback(){me.delete(this),this._off&&(this._off(),this._off=null),this._edListen&&(window.removeEventListener("iniqdash-popup-editor-page",this._edListen),this._edListen=null)}_setShown(e){this._transient||(e?delete this.dataset.hidden:this.dataset.hidden="",this.hidden!==!e&&(this.hidden=!e,this.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:e},bubbles:!0,composed:!0}))))}get _transient(){return this.hasAttribute("data-transient")}get _showButton(){return!!(this._config&&this._config.show_button===!0)}_drawButton(){let e=this._config;if(!e)return;let t=this._preview||this._edit;if(!this._showButton&&!t&&!this._transient){this._setShown(!1),this._root.replaceChildren(...this._layer?[this._layer]:[]),this._btnKey=null;return}this._setShown(!0);let a=e.entity&&this._hass&&this._hass.states[e.entity],n=a&&["on","open","playing","home","unlocked","heat","cool","heat_cool","auto"].includes(a.state),o=$e(e),s=a?this._hass.formatEntityState?this._hass.formatEntityState(a):a.state:`${o} ${o===1?"card":"cards"}`,r=JSON.stringify([e.name,e.icon,e.image,s,n,e.show_button,t]);if(r===this._btnKey&&this._root.querySelector("ha-card")){this._drawInline();return}this._btnKey=r;let d=T("ha-card",this._showButton?"":"iqp-ghost"),c=!o&&this._showButton,p=T("button",`iqp-btn${c?" iqp-btn--empty":""}`,{type:"button","data-k":"iqp-open","aria-haspopup":"dialog","data-on":n||!1,"data-empty":c||!1}),g=T("span","iqp-ic"),x=U(e.image);x?(g.classList.add("iqp-ic--pic"),g.style.backgroundImage=`url("${x.replace(/["\\]/g,"")}")`):g.append(ke(e.icon||"mdi:card-multiple-outline"));let f=T("span","iqp-txt"),q=T("span","iqp-nm");q.textContent=e.name||"Popup";let u=T("span","iqp-sub");u.textContent=this._showButton?c&&!a?"Empty popup":s:o?`${o} ${o===1?"card":"cards"} · shown only while editing`:"Empty popup · shown only while editing",f.append(q,u);let w=ke("mdi:chevron-right");w.classList.add("iqp-chev"),p.append(g,f,w),p.addEventListener("click",()=>this.open(p)),d.append(p),this._root.replaceChildren(d,...this._inline?[this._inline]:[],...this._layer?[this._layer]:[]),this._drawInline()}_drawInline(){let e=this._preview&&this.isConnected&&this._inDialog();if(e&&this._needsStandard()&&!window.IniqStandard){W().then(g=>{this._adopt(g),this._inlineKey=null,this._drawInline()},()=>{});return}if(!e){this._inline&&(this._inline.remove(),this._inline=null,this._inlineCards.forEach(g=>g.remove()),this._inlineCards=[]);return}let t=JSON.stringify(this._config);if(this._inline&&this._inlineKey===t){this._inline.isConnected||this._root.append(this._inline);return}this._inlineKey=t;let a=window.MaisonPopup,n=this._config,o=T("div","iqp-inline",{"data-k":"iqp-inline"}),s=T("div","iqp-cap");s.textContent="The popup (preview)";let r=T("div","mpop__panel iqp-inline__panel");this._iniqLook()&&(r.dataset.look="iniq",o.dataset.look="iniq");let d=a?a.chrome(this._popCfg(),{name:n.name||"Popup",design:!0}):{head:null};d.hero&&(r.append(d.hero),r.classList.add("has-hero")),d.head&&r.append(d.head),d.info&&r.append(d.info),this._hero(r);let c=T("div","mpop__body");(this._inlineCards||[]).forEach(g=>g.remove()),this._inlineCards=[],c.append(this._content(this._inlineCards,{editor:!0,onPage:g=>{g!==this._edPage&&(this._edPage=g,window.dispatchEvent(new CustomEvent("iniqdash-popup-preview-page",{detail:{page:g}})))}})),r.append(c),o.append(s,r),this._inline?this._inline.replaceWith(o):this._root.append(o),this._inline=o;let p=c.firstElementChild;p&&p.__show&&this._edPage&&requestAnimationFrame(()=>p.__show(this._edPage)),this._edListen||(this._edListen=g=>{this._edPage=g.detail.page;let x=this._inline&&this._inline.querySelector(".iqp-body");x&&x.__show&&x.__show(this._edPage)},window.addEventListener("iniqdash-popup-editor-page",this._edListen)),requestAnimationFrame(()=>{let g=this;for(;g&&g.localName!=="hui-section"&&g.localName!=="hui-card-preview";g=g.parentNode||(g instanceof ShadowRoot?g.host:null));let x=g&&g.parentElement?g.parentElement.getBoundingClientRect():null;x&&x.width&&o.style.setProperty("--iqp-pane",`${Math.max(240,Math.floor(x.right-this.getBoundingClientRect().left-40))}px`)})}_popCfg(){return Et(this._config)}_needsStandard(){return Ni(this._config)}_iniqLook(){return Ct(this._config)}_empty(e,t){let a=T("div","iq-empty iqp-empty",{"data-k":"iqp-empty"}),n=T("div"),o=T("b"),s=T("span");if(o.textContent=e==="popup"?"Empty popup":`Nothing on this ${e}`,s.textContent="Add cards with “Add card” in the editor",n.append(o,s),a.append(ke(e==="popup"?"mdi:card-multiple-outline":"mdi:tab-plus"),n),t>=0){let r=T("button","iqp-empty__add",{type:"button","data-k":"iqp-empty-add"}),d=T("span");d.textContent="Add card",r.append(ke("mdi:plus"),d),r.addEventListener("click",()=>window.dispatchEvent(new CustomEvent("iniqdash-popup-add",{detail:{page:t}}))),a.append(r)}return a}_hero(e){$t(e,this._config)}async open(e){let t=this._config;if(!t)return;if(this.hidden&&!this._transient){St(this._linkId?{type:"custom:iniqdash-popup",popup_id:this._linkId}:this._config,e);return}let a=window.MaisonPopup;if(!a)return;if(this._needsStandard())try{let s=await W();this._adopt(s)}catch(s){console.error("IniqDash",s)}if(!this._layer){let s=T("dialog","iqp-layer",{"aria-label":t.name||"Popup","data-iq-live":""});s.addEventListener("cancel",r=>{r.preventDefault(),this._host&&this._host.close("escape")}),this._layer=s}this._root.append(this._layer),this.dataset.open="",this._layer.open||this._layer.showModal();let n=()=>window.innerWidth<600;this._host=a.createHost({layer:this._layer,key:()=>n()?"mobile":"desktop",viewport:()=>({w:window.innerWidth,h:window.innerHeight}),build:()=>this._content(),onChange:s=>{s===null&&this._closed(e)},run:()=>{}}),this._host.open({id:"popup",name:t.name||"Popup",config:this._popCfg()});let o=this._layer.querySelector(".mpop__panel");o&&(o.dataset.k="iqp-panel",this._hero(o),this._iniqLook()&&(o.closest(".mpop").dataset.look="iniq"))}_closed(e){let t=this._cards;this._cards=[],setTimeout(()=>{this._layer&&this._layer.open&&!this._layer.querySelector(".mpop:not(.is-leaving)")&&(this._layer.close(),delete this.dataset.open),t.forEach(a=>a.remove()),e&&e.isConnected&&e.focus&&e.focus({preventScroll:!0}),this._onClosed&&this._onClosed()},260)}close(){this._host&&this._host.close("api")}_content(e=this._cards,{editor:t=!1,onPage:a=null}={}){let n=this._config,o=Q(n),s=o.length>1?n.layout:"single",r=T("div","iqp-body",{"data-layout":s}),d=le(n);d&&r.style.setProperty("--iqp-w",`${d}px`);let c=o.map((p,g)=>{let x=T("section","iqp-page",{"data-page":p.id||`p${g+1}`,"aria-label":p.label||`Page ${g+1}`}),f=T("div","iqp-grid");x.append(f),p.look&&Ee(x,p.look);let q=(p.cards||[]).filter(u=>u&&(u.card||u.widget));return q.length||f.append(this._empty(s==="single"?"popup":s==="tabs"?"tab":"page",-1)),q.forEach(u=>{let w=V.includes(u.columns)?u.columns:12,m=T("div","iqp-item",{"data-span":w});m.style.setProperty("--iqp-span",w);let b=u.card&&u.card.type==="custom:iniqdash-widget"&&u.card.standard&&u.card.standard.type,h=u.rows||(u.widget?Z[u.widget.type]||4:b?u.card.rows||Z[b]||4:0);h&&(m.dataset.rows=h,m.style.setProperty("--iqp-rows",h)),f.append(m),u.widget?this._widget(m,u.widget):this._place(m,u.card,e)}),x});if(s==="tabs"&&window.MaisonTabs){let p=o.map((f,q)=>f.id||`p${q+1}`),g={};c.forEach((f,q)=>{f.hidden=!1,g[p[q]]=f});let x=window.MaisonTabs.create({id:"iqp",style:"bare",align:"start",look:{shape:"pill",active:"filled",distribute:"content"},tabs:o.map((f,q)=>({id:p[q],label:f.label||`Tab ${q+1}`,...f.icon&&Ge.test(f.icon)?{icon:f.icon}:{},...f.badge?{badgeCount:Ke(f)}:{}})),panes:g,onSelect:(f,q)=>{a&&q&&q.source!=="api"&&a(p.indexOf(f))}});if(x.dataset.k="iqp-tabs",n.tabs_look){let f=x.querySelector(".mtabs__bar");f&&(Ee(f,n.tabs_look),f.dataset.k="iqp-tabbar")}x.querySelectorAll('[role="tab"]').forEach(f=>{f.dataset.k="iqp-tab"}),r.append(x),r.__show=f=>{let q=p[Math.max(0,Math.min(p.length-1,f))];x.tabs&&x.tabs.select(q)}}else if(s==="pages"){let p=T("div","iqp-track",{"data-k":"iqp-track"});p.append(...c);let g=T("div","iqp-dots",{role:"group","aria-label":"Pages"}),x=o.map((v,k)=>{let $=T("button","iqp-dot",{type:"button","data-k":"iqp-dot","aria-label":v.label||`Page ${k+1}`});return $.addEventListener("click",()=>m(k)),$});g.append(...x);let f=()=>Math.round(p.scrollLeft/Math.max(1,p.clientWidth)),q=()=>{let v=f();x.forEach((k,$)=>k.setAttribute("aria-current",String(v===$))),a&&u&&a(v)},u=!1,w=()=>{u=!0};["pointerdown","wheel","touchstart","keydown"].forEach(v=>p.addEventListener(v,w,{passive:!0})),g.addEventListener("click",w,{capture:!0});let m=v=>{let k=Math.max(0,Math.min(o.length-1,v));p.scrollTo({left:k*p.clientWidth,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})};p.addEventListener("scroll",()=>{cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(q)},{passive:!0}),p.tabIndex=0,p.addEventListener("keydown",v=>{v.target===p&&(v.key==="ArrowRight"||v.key==="ArrowLeft")&&(v.preventDefault(),m(f()+(v.key==="ArrowRight"?1:-1)))});let b=null,h=0,y=v=>{Math.abs(v.clientX-b)>6&&(p.style.scrollSnapType="none",p.scrollLeft=h-(v.clientX-b))},_=v=>{if(window.removeEventListener("pointermove",y),window.removeEventListener("pointerup",_),window.removeEventListener("pointercancel",_),b===null)return;let k=v.clientX-b;if(b=null,p.style.scrollSnapType="",Math.abs(k)>6){let E=M=>{M.stopPropagation(),M.preventDefault()};p.addEventListener("click",E,{capture:!0,once:!0}),setTimeout(()=>p.removeEventListener("click",E,{capture:!0}),60)}let $=p.clientWidth||1,C=Math.round(h/$);m(Math.abs(k)>Math.max(36,$*.12)?C+(k<0?1:-1):C)};p.addEventListener("pointerdown",v=>{v.pointerType!=="mouse"||v.button!==0||v.composedPath().some(k=>k.matches&&k.matches("input,select,textarea,ha-slider,ha-control-slider,ha-control-circular-slider,[role=slider],.stw__stage"))||(b=v.clientX,h=p.scrollLeft,window.addEventListener("pointermove",y),window.addEventListener("pointerup",_),window.addEventListener("pointercancel",_))}),r.append(p,g),requestAnimationFrame(q),r.__show=v=>{u=!1,p.scrollLeft=Math.max(0,Math.min(o.length-1,v))*p.clientWidth,q()}}else r.append(...c);return r}_place(e,t,a){Ae().then(n=>{let o=n.createCardElement(t);o.hass=this._hass,e.dataset.rows&&o.setAttribute("data-fill",""),o.addEventListener("ll-rebuild",s=>{s.stopPropagation();let r=n.createCardElement(t);r.hass=this._hass,e.dataset.rows&&r.setAttribute("data-fill","");let d=a.indexOf(o);d>=0&&(a[d]=r),o.replaceWith(r)},{once:!0}),e.append(o),a.push(o)}).catch(n=>{let o=T("p","iq-error");o.textContent=`IniqDash: ${n.message||n}`,e.append(o)})}_adopt(e){e&&!this._root.adoptedStyleSheets.includes(e.sheet)&&(this._root.adoptedStyleSheets=[...this._root.adoptedStyleSheets,e.sheet])}_widget(e,t){e.classList.add("iqp-std"),e.dataset.widget=t.type,W().then(a=>{this._adopt(a);let{type:n,...o}=t;if(a.unlinked(n,o)){let d=this._empty("popup",-1);d.querySelector("b").textContent=`IniqDash ${a.name(n)}`,d.querySelector("span").textContent="Choose an entity in the card editor",e.append(d);return}let s=a.build(n,o),r=T("div","iqp-std__w");r.append(s),e.append(r)}).catch(a=>{let n=T("p","iq-error");n.textContent=`IniqDash: ${a.message||a}`,e.append(n)})}getCardSize(){return this._showButton?1:0}getGridOptions(){return{columns:6,rows:1,min_columns:3,min_rows:1}}};customElements.get("iniqdash-popup")||customElements.define("iniqdash-popup",kt);var Pi=()=>{let l=document.querySelector("home-assistant");return l&&l.hass},Ze=l=>{let e=document.querySelector("home-assistant");e&&e.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:l},bubbles:!0,composed:!0}))},Ti=l=>{try{let e=new URL(String(l||""),location.href);return/^https?:$/.test(e.protocol)?e.href:""}catch{return""}};function si(l,e){if(!l||typeof l.type!="string")return!1;if(l.type==="popup")return typeof l.popup=="string"&&l.popup?(ee(l.popup,e),!0):(Ze("Choose a popup for this button in its settings."),!1);if(l.type==="navigate"){let t=typeof l.page=="string"?l.page:"";return t.startsWith("/")?(history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}})),!0):(Ze("Choose a page for this button in its settings."),!1)}if(l.type==="ha"){let t=window.IniqHA;return!l.entity||!t||!t.call?(Ze("Choose a device for this button in its settings."),!1):(t.call(l.entity,"toggle").catch(()=>{}),!0)}if(l.type==="url"){let t=Ti(l.url);return t?(window.open(t,"_blank","noopener"),!0):(Ze("Enter a web address (https://…) for this button."),!1)}return!1}function Le(l){!l||l.__iqActions||(l.__iqActions=!0,l.addEventListener("maison:action",li))}function li(l){let e=l.detail||{};if(e.handled)return;e.handled=!0,l.stopPropagation();let t=si(e.action,l.composedPath()[0]);typeof e.respond=="function"&&e.respond(t)}var At=null;async function Di(l){let e=l&&l.connection;if(!e)return[];let t=[],a=[];try{a=await e.sendMessagePromise({type:"lovelace/dashboards/list"})}catch{a=[]}let n=[{url_path:null,title:"Overview"},...a];for(let o of n){let s=null;try{s=await e.sendMessagePromise({type:"lovelace/config",url_path:o.url_path,force:!1})}catch{s=null}let r=s&&Array.isArray(s.views)?s.views:[],d=`/${o.url_path||"lovelace"}`;r.forEach((c,p)=>t.push({id:`${d}/${c.path||p}`,name:`${o.title||o.url_path} · ${c.title||c.path||`View ${p+1}`}`}))}return t}function di(){let l=window.MaisonRegistry;if(!l)return;let e=A.all().map(t=>({id:t.id,name:String(t.config&&t.config.name||"Popup")}));l.context={...l.context||{},pages:l.context&&l.context.pages||[],popups:e,freePlacement:!1}}async function Ie(l=Pi()){l&&(await A.ready(l),di(),At||(At=Di(l).then(e=>{let t=window.MaisonRegistry;return t&&(t.context={...t.context||{},pages:e}),e})),await At)}A.on(()=>di());window.IniqActions={run:si,listen:Le,handle:li,readContext:Ie};var Oi=':host{position:fixed;inset:0;display:block;pointer-events:none;z-index:6}.iqf{position:fixed;pointer-events:none;box-sizing:border-box}.iqf>*{pointer-events:auto}.iqf[data-place=bottom]{left:var(--iqf-l,0px);right:var(--iqf-r,0px);bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;justify-content:center;padding:0 16px}.iqf[data-place=bottom]>.iq-std{width:min(100%,720px);height:auto}.iqf[data-place*="-"]{width:76px;height:76px}.iqf[data-place*="-"]>.iq-std{width:100%;height:100%}.iqf[data-place*="-"]>.iq-std>*{width:100%;height:100%}.iqf[data-place^="bottom-"]{bottom:calc(22px + var(--iniq-bar-h,0px) + env(safe-area-inset-bottom,0px))}.iqf[data-place$="-right"]{right:calc(var(--iqf-r,0px) + 22px)}.iqf[data-place$="-left"]{left:calc(var(--iqf-l,0px) + 22px)}.iqf[data-place^="top-"]{top:calc(var(--iqf-t,56px) + 16px)}@media (max-width:600px){.iqf[data-place*="-"]{width:64px;height:64px}}',Ri=/^(hui-sections-view|hui-masonry-view|hui-panel-view|hui-sidebar-view)$/;function pi(l){for(let e=l;e;e=e.parentNode||e.host)if(e.localName&&Ri.test(e.localName))return e;return null}function ci(l){if(l._preview||l.editMode)return!0;for(let e=l;e;e=e.parentNode||e.host)if(e.localName&&/^(hui-dialog-edit-card|hui-card-preview|hui-card-picker|iniqdash-popup-studio|hui-card-edit-mode|hui-section-edit-mode)$/.test(e.localName)||e.localName==="iniqdash-popup")return!0;return/[?&]edit=1\b/.test(location.search)}function et(l,e){return l==="bottombar"&&e.float!==!1?"bottom":l==="radial"&&e.float?["bottom-right","bottom-left","top-right","top-left"].includes(e.corner)?e.corner:"bottom-right":null}var Qe=class{constructor(e){this.card=e,this.host=null}show(e,t,a=[]){if(!this.host){this.host=document.createElement("iniqdash-float-layer");let d=this.host.attachShadow({mode:"open"});Le(d),document.body.append(this.host)}let n=this.host.shadowRoot;n.adoptedStyleSheets=[K(),...a];let o=document.createElement("style");o.textContent=Oi;let s=document.createElement("div");s.className="iqf",s.dataset.place=t,s.dataset.k="iq-float",s.append(e),n.replaceChildren(o,s),this.place=t,this.box=s,this._cell(!1);let r=()=>{if(!this.host)return;let d=this._view||pi(this.card),c=d?d.getBoundingClientRect():{left:0,right:window.innerWidth,top:56};if(this.host.style.setProperty("--iqf-l",`${Math.max(0,Math.round(c.left))}px`),this.host.style.setProperty("--iqf-r",`${Math.max(0,Math.round(window.innerWidth-c.right))}px`),this.host.style.setProperty("--iqf-t",`${Math.max(0,Math.round(c.top))}px`),t==="bottom"){let p=Math.max(60,Math.ceil(s.getBoundingClientRect().height))+14;document.documentElement.style.setProperty("--iniq-bar-h",`${p}px`),d&&(this._view=d,d.style.setProperty("padding-bottom",`calc(${p+16}px + env(safe-area-inset-bottom, 0px))`))}};requestAnimationFrame(r),this._ro&&this._ro.disconnect(),this._ro=new ResizeObserver(r),this._ro.observe(s);{let d=pi(this.card);d&&this._ro.observe(d)}this._rs||(this._rs=r,window.addEventListener("resize",r))}hide(){this._ro&&(this._ro.disconnect(),this._ro=null),this._rs&&(window.removeEventListener("resize",this._rs),this._rs=null),this.host&&(this.host.remove(),this.host=null),this.place==="bottom"&&document.documentElement.style.removeProperty("--iniq-bar-h"),this._view&&(this._view.style.removeProperty("padding-bottom"),this._view=null),this.place=null,this.box=null,this._cell(!0)}get active(){return!!this.host}_cell(e){let t=this.card,a=t.parentElement&&t.parentElement.localName==="hui-card"?t.parentElement:null,n=a&&a.parentElement,o=n&&n!==document.body&&n.childElementCount===1?n:a;!e&&o&&(this._c=o,o.style.setProperty("display","none")),e&&this._c&&(this._c.style.removeProperty("display"),this._c=null)}};var J=["assets/img/library/rooms/attic.webp","assets/img/library/rooms/basement-lounge.webp","assets/img/library/rooms/bathroom.webp","assets/img/library/rooms/boys-bedroom.webp","assets/img/library/rooms/covered-patio.webp","assets/img/library/rooms/dining-room.webp","assets/img/library/rooms/entrance.webp","assets/img/library/rooms/garage.webp","assets/img/library/rooms/girls-bedroom.webp","assets/img/library/rooms/guest-bedroom.webp","assets/img/library/rooms/hallway.webp","assets/img/library/rooms/home-gym.webp","assets/img/library/rooms/kitchen.webp","assets/img/library/rooms/laundry.webp","assets/img/library/rooms/library.webp","assets/img/library/rooms/living-room.webp","assets/img/library/rooms/music-room.webp","assets/img/library/rooms/office.webp","assets/img/library/rooms/pantry.webp","assets/img/library/rooms/parents-bedroom.webp","assets/img/library/rooms/playroom.webp","assets/img/library/rooms/shower-room.webp","assets/img/library/rooms/staircase.webp","assets/img/library/rooms/study.webp","assets/img/library/rooms/toilet.webp","assets/img/library/rooms/walk-in-closet.webp"];var hi=[{version:"0.4.0-beta.2",items:["Room tile: with no temperature, humidity or lights chosen it shows only the room's name and picture, never sample values.","Room spotlight: the Events button sits with the room tabs, so the events are always one tap away.","Shortcuts, page tabs and quick actions: a Buttons list in their settings. Add, rename, reorder and remove buttons (up to 8) and choose the page or popup each one opens."]},{version:"0.4.0-beta.1",items:["Popups in Widget Studio: the Popups button makes, edits, moves and deletes them next to your widgets.","A Popups page: after your first popup, keep every popup on a page of its own in the sidebar. Your dashboards stay as they are, and any widget opens a popup with a tap.","Add a popup to a dashboard, or move its button to another page — one popup or all of them at once.","The popup editor previews Desktop, Tablet and Phone, with a width you can drag, and a line where the screen ends.","A popup can have a fixed height; its widgets scroll inside it.","A smaller download: icons come from Home Assistant itself, pictures are fetched when first used, and dashboards keep working offline."]},{version:"0.3.0-alpha.3",items:["The bottom bar is an IniqDash widget: choose it on the start page. Its buttons open a popup, a page or a web address, or switch a device — with an entrance animation.","Radial menu: the ring opens properly, it can stay in a corner of the screen, and the background is optional.","Every simple widget starts at a sensible size in the grid and fills its cell.","One dark editor for every IniqDash widget, with the same sections in the same order.","New popups start with a short Create step: name, layout, size and header."]},{version:"0.3.0-alpha.2",items:["Popups are stored on their own: rename or change one, and every card and tap that opens it follows.","The popup editor has an Add widget window with categories, ready-made popup designs and Start over."]}],ui=l=>(hi.find(e=>e.version===l)||hi[0]).items;var ji=l=>(Object.keys(l).forEach(e=>(l[e]===void 0||l[e]==="")&&delete l[e]),l),be=l=>({type:l,...window.MaisonRegistry&&window.MaisonRegistry.starter?window.MaisonRegistry.starter(l):{},...l==="roomtile"?{variant:"active",actions:[]}:{}});function Lt(l){let e=window.IniqStandard,t=e?e.name(l.type):l.type,a=l.entity||(Array.isArray(l.actions)&&l.actions.length?`${l.actions.length} devices`:"");return{iq:!0,icon:"mdi:view-dashboard-variant-outline",title:l.name||t,sub:`IniqDash ${t}${a?` · ${a}`:""}`}}var Fi="--primary-text-color:#eceef2;--secondary-text-color:#a3a7b3;--disabled-text-color:#6b7080;--primary-background-color:#0f1115;--secondary-background-color:#1b1e25;--card-background-color:#16181e;--ha-card-background:#16181e;--divider-color:rgba(255,255,255,.10);--mdc-text-field-fill-color:#1f232b;--mdc-text-field-ink-color:#eceef2;--mdc-text-field-label-ink-color:#a3a7b3;--mdc-text-field-idle-line-color:rgba(255,255,255,.28);--mdc-text-field-hover-line-color:#eceef2;--mdc-select-fill-color:#1f232b;--mdc-select-ink-color:#eceef2;--mdc-select-label-ink-color:#a3a7b3;--mdc-select-idle-line-color:rgba(255,255,255,.28);--mdc-theme-surface:#1b1e25;--mdc-theme-text-primary-on-background:#eceef2;--input-fill-color:#1f232b;--input-ink-color:#eceef2;--input-label-ink-color:#a3a7b3;--input-idle-line-color:rgba(255,255,255,.28);--input-hover-line-color:#eceef2;--code-editor-background-color:#0f1115;--codemirror-property:#93c5fd;--mdc-checkbox-unchecked-color:#a3a7b3;--ha-color-fill-neutral-quiet-resting:#1f232b;--ha-color-form-background:#1f232b;--ha-color-form-background-hover:#262b34;--ha-color-form-background-disabled:#16181e;--ha-color-border-neutral-loud:rgba(255,255,255,.28);--ha-color-border-neutral-quiet:rgba(255,255,255,.12);--ha-color-fill-neutral-quiet-hover:#262b34;--ha-color-fill-primary-quiet-resting:rgba(3,169,244,.16);--ha-color-fill-primary-quiet-hover:rgba(3,169,244,.24);--ha-color-surface-default:#1b1e25;--ha-color-on-neutral-normal:#eceef2;--ha-color-text-primary:#eceef2;--ha-color-text-secondary:#a3a7b3;--ha-color-neutral-60:#a3a7b3;color-scheme:dark;",xe=`:host{display:block}.iqed>*{min-width:0}.iqed select{max-width:100%;box-sizing:border-box}.iqed{${Fi}padding:12px;border-radius:16px;background:var(--bg-page,#0f1115);color:var(--text-primary,#eceef2);font-family:var(--font);display:grid;gap:12px}.iqed-top{display:flex;align-items:center;gap:12px;padding:10px 10px 10px 12px;border-radius:14px;background:rgba(255,255,255,.04);box-shadow:0 0 0 1px rgba(255,255,255,.07) inset}.iqed-top__ic{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:rgba(255,255,255,.06);color:var(--accent,#f97316)}.iqed-top__ic svg{width:22px;height:22px}.iqed-top__t{flex:1;min-width:0;display:grid;gap:2px}.iqed-top__t b{font-size:15px;font-weight:600}.iqed-top__t small{font-size:12px;color:var(--text-muted,#a3a7b3);overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.iqed-btn{flex:none;display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:13px;font-weight:600;padding:8px 14px;border-radius:99px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:var(--text-primary,#eceef2);cursor:pointer}.iqed-btn:hover{background:rgba(255,255,255,.09)}.iqed-btn:focus-visible{outline:2px solid var(--accent,#f97316);outline-offset:2px}.iqed-adv{border-radius:14px;box-shadow:0 0 0 1px rgba(255,255,255,.07) inset}.iqed-adv>summary{list-style:none;cursor:pointer;display:grid;gap:2px;padding:10px 36px 10px 12px;position:relative}.iqed-adv>summary::-webkit-details-marker{display:none}.iqed-adv>summary b{font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}.iqed-adv>summary small{font-size:11.5px;color:var(--text-muted,#a3a7b3)}.iqed-adv>summary::after{content:"";position:absolute;right:16px;top:50%;width:7px;height:7px;border:solid #a3a7b3;border-width:0 2px 2px 0;transform:translateY(-70%) rotate(45deg)}.iqed-adv[open]>summary::after{transform:translateY(-30%) rotate(-135deg)}.iqed-adv>div{padding:0 12px 12px}`;function Me({glyph:l="",icon:e="",title:t,sub:a="",onChange:n=null,extra:o=[]}){let s=i("span",{class:"iqed-top__ic"});return l?s.innerHTML=/^\s*<svg/.test(l)?l:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${l}</svg>`:e&&s.append(i("ha-icon",{icon:e})),i("div",{class:"iqed-top","data-k":"iq-kind"},[s,i("span",{class:"iqed-top__t"},[i("b",{text:t}),...a?[i("small",{text:a})]:[]]),...o,...n?[i("button",{type:"button",class:"iqed-btn","data-k":"iq-change",onclick:n},[i("ha-icon",{icon:"mdi:swap-horizontal",style:"--mdc-icon-size:16px"}),i("span",{text:"Change"})])]:[]])}function Hi(l,e,t,a,n=!1){return i("details",{class:"iqed-adv","data-k":l,...n?{open:!0}:{}},[i("summary",{},[i("b",{text:e}),...t?[i("small",{text:t})]:[]]),i("div",{},a)])}function tt({hass:l,widget:e,rows:t,onType:a,onChange:n,top:o=null,showRows:s=!0}){let r=i("div",{"data-k":"iq-std-editor"}),d=[],c=window.IniqStandard;if(!c)return r.append(i("span",{class:"hint",text:"Loading the IniqDash widgets…"})),W().then(()=>n(e,t,!0),I=>r.replaceChildren(i("span",{class:"hint",text:`The IniqDash widgets could not be loaded: ${I.message||I}`}))),{el:r,forms:d};let p=e,g=p.type,x=c.links(g),f=c.domains(g),q=g==="roomtile",u=window.MaisonRegistry,w=window.MaisonForm,m=w&&u&&(u.schemaOf?u.schemaOf(g):u.TYPES[g]),b=c.info?c.info(g):{label:c.name(g),description:"",glyph:""},h=i("div",{class:"iq-std-all","data-k":"iq-std-all"}),y=h.attachShadow({mode:"open"});y.adoptedStyleSheets=[K(),c.sheet,...c.formSheet?[c.formSheet]:[]];let _=i("div",{class:"iqed iq-std-panel"});if(y.append(i("style",{text:xe}),_),r.append(h),o!==!1&&_.append(Me({glyph:b.glyph,icon:"mdi:view-dashboard-variant-outline",title:o&&o.title||b.label,sub:o&&o.sub||b.description,onChange:o&&o.onChange})),a){let I=i("select",{"aria-label":"Widget","data-k":"iq-std-type"});c.types().map(L=>[L,c.name(L)]).sort((L,z)=>L[1].localeCompare(z[1])).forEach(([L,z])=>I.append(i("option",{value:L,text:z,selected:L===g}))),I.addEventListener("change",()=>a(I.value)),_.append(i("label",{class:"ef-field"},[i("span",{class:"ef-label",text:"Widget"}),I]))}if(!(m&&Array.isArray(m.fields)&&m.fields.length))return _.append(i("p",{text:"This widget has no settings."})),{el:r,forms:d};let v=I=>m.fields.some(L=>L&&L.key===I),k=[];!q&&x==="one"&&!v("entity")&&k.push({key:"entity",type:"entity",label:"Entity",group:"data",domains:f&&f.length?f:null,clear:"None"}),v("name")||k.push({key:"name",type:"text",label:"Name",group:"identity",optional:!0,...x!=="none"?{placeholder:"The entity’s own name"}:{}}),s&&k.push({key:"__rows",type:"number",label:"Height in rows",group:"layout",integer:!0,min:1,max:24,optional:!0,placeholder:"Automatic",help:"Dashboards with a sections view: drag the card’s size, or use its Layout tab."});let $=(m.groups||w.groupsOf(m)).map(I=>I[0]==="data"&&/demo/i.test(I[1]||"")?["data","Lists & values","Extra entities, lists and values this widget uses"]:I);!$.some(I=>I[0]==="data")&&[...m.fields,...k].some(I=>I&&I.group==="data")&&$.push(["data","Lists & values","Extra entities, lists and values this widget uses"]),s&&!$.some(I=>I[0]==="layout")&&$.push(["layout","Size","How tall the card is"]),!$.some(I=>I[0]==="identity")&&k.some(I=>I.group==="identity")&&$.unshift(["identity","Identity","What is this?"]);let C={...m,accordion:!0,groups:$,fields:[...k.filter(I=>I.group==="identity"),...k.filter(I=>I.key==="entity"),...m.fields,...k.filter(I=>I.key==="__rows")]},E=p,M=t;try{let I=S=>{let R;try{R={...S,...u.fullConfig(g,S)}}catch{R={...S}}return!S.name&&x!=="none"&&(R.name=""),R.__rows=M,R},L=new Set(C.fields.filter(S=>S&&/^entit(y|ies)$/.test(S.type)).map(S=>S.key)),z=S=>{let R=I(S.variant?{variant:S.variant}:{}),P={},j=(S.variant||"")!==(E.variant||""),D=j?I(E.variant?{variant:E.variant}:{}):null,ie=(O,zi)=>JSON.stringify(O)===JSON.stringify(zi);return Object.keys(S).forEach(O=>{if(O!=="__rows"){if(O==="type"||O==="variant"||L.has(O)||O==="name"&&x!=="none"){S[O]!==void 0&&S[O]!==""&&(P[O]=S[O]);return}ie(S[O],R[O])||j&&ie(S[O],D[O])&&!(O in E)||(P[O]=S[O])}}),P},N=w.create({type:C,config:I(E),onChange:S=>{let R=Number.isInteger(S.__rows)&&S.__rows>0?S.__rows:void 0,P=ji(z(S)),j=(P.entity||void 0)!==(E.entity||void 0)||(P.variant||"")!==(E.variant||"");q&&(P.actions=P.actions||[]),E={...P,type:g},M=R,n(E,M,j)}});N.el.dataset.k="iq-std-shared",_.append(N.el)}catch(I){_.append(document.createTextNode(`The settings could not be shown: ${I.message||I}`))}if(customElements.get("ha-yaml-editor")){let I=document.createElement("ha-yaml-editor");I.hass=l,I.defaultValue=p,I.dataset.k="iq-std-yaml",I.addEventListener("value-changed",z=>{z.stopPropagation();let N=z.detail&&z.detail.value;z.detail&&z.detail.isValid===!1||N&&typeof N=="object"&&typeof N.type=="string"&&N.type===g&&(E=N,n(N,M,!1))}),d.push(I);let L=_.querySelector('section[data-section="advanced"]');L?L.append(i("details",{class:"ef-group ef-group--acc","data-group":"yaml","data-k":"iq-std-adv"},[i("summary",{class:"ef-acc__h"},[i("span",{class:"ef-acc__t",text:"YAML"}),i("span",{class:"ef-acc__hint",text:"Every setting as YAML — copy it to another card, or paste one"})]),I])):_.append(Hi("iq-std-adv","Advanced","Every setting as YAML — copy it to another card, or paste one",[I]))}return{el:r,forms:d}}function it({look:l,onChange:e,k:t="iq-look-editor"}){let a=i("div",{"data-k":t}),n=window.IniqStandard,o=window.MaisonForm,s=window.IniqLook;if(!n||!o||!s)return a.append(i("span",{class:"hint",text:"Loading the background settings…"})),W().then(()=>a.replaceChildren(it({look:l,onChange:e,k:`${t}-in`})),g=>a.replaceChildren(i("span",{class:"hint",text:`The background settings could not be loaded: ${g.message||g}`}))),a;let r=i("div",{class:"iq-std-all"}),d=r.attachShadow({mode:"open"});d.adoptedStyleSheets=[K(),n.sheet,...n.formSheet?[n.formSheet]:[]];let c=i("div",{class:"iqed iq-std-panel"});d.append(i("style",{text:xe}),c);let p=s.fields("look",{group:"look"}).filter(g=>!/\.(font|fontScale|fontWeight|muted|icon|textWidgets)$/.test(g.key));try{let g=o.create({type:{fields:p,groups:[["look","",""]]},config:{look:{...l&&typeof l=="object"?l:{}}},onChange:x=>{let f=s.clean(x&&x.look);e(f&&Object.keys(f).length?f:void 0)}});g.el.dataset.k="iq-look-form",c.append(g.el)}catch(g){c.append(document.createTextNode(`The background settings could not be shown: ${g.message||g}`))}return a.append(r),a}var st=window.IniqStudioLibrary,mi={3:"¼",4:"⅓",6:"½",8:"⅔",12:"Full"},Bi={12:"full width",8:"two thirds",6:"half",4:"one third",3:"one quarter"},Ne=8,at=52,Wi=390,re={desk:{w:1280,h:800,label:"Desktop",icon:"mdi:monitor"},tablet:{w:820,h:1180,label:"Tablet",icon:"mdi:tablet"},phone:{w:Wi,h:844,label:"Phone",icon:"mdi:cellphone"}},gi=600,It=320,Ui=44,fi=34,Tt=l=>String(l||"").replace(/^custom:/,"").replace(/[-_]/g," ").replace(/^./,e=>e.toUpperCase()),Yi=0,rt=()=>`k${(++Yi).toString(36)}`,Mt=()=>`p${Date.now().toString(36)}${Math.floor(Math.random()*1296).toString(36)}`,Pe=l=>(Object.keys(l).forEach(e=>l[e]===void 0&&delete l[e]),l);function Nt(l){let e=structuredClone(l),t=Array.isArray(e.pages)&&e.pages.length?e.pages:[{id:"p1",label:"Page 1",cards:[]}];return e.pages=t.map((a,n)=>({...a,id:a.id||`p${n+1}`,cards:(a.cards||[]).filter(o=>o&&(o.card||o.widget)).map(o=>({...o,__id:rt()}))})),e}function ve(l){let e=structuredClone(l);return e.pages=e.pages.map(t=>Pe({...t,cards:t.cards.map(({__id:a,...n})=>n)})),Pe(e)}function nt(l,e){if(l.widget)return Lt(l.widget);let t=l.card||{};if(t.type==="custom:iniqdash-widget"&&t.standard&&t.standard.type){let s=Lt(t.standard);return{...s,title:t.standard.entity&&e&&e.states[t.standard.entity]&&e.states[t.standard.entity].attributes.friendly_name||s.title}}if(t.type==="custom:iniqdash-widget"){let s=t.widget&&st&&st.get(t.widget);return{iq:!0,icon:"mdi:widgets",title:(s?s.definition.meta&&s.definition.meta.name||t.widget:t.detached&&t.definition&&t.definition.meta?t.definition.meta.name:t.design&&G.includes(t.design)?ne(t.design).name:null)||"Widget Studio widget",sub:t.design?"Example design":"Your design"}}let a=t.entity||(Array.isArray(t.entities)&&t.entities.length?typeof t.entities[0]=="string"?t.entities[0]:t.entities[0].entity:null),n=a&&e&&e.states[a],o=n&&n.attributes&&n.attributes.friendly_name;return{iq:!1,icon:n&&n.attributes.icon||"mdi:card-outline",title:t.title||t.name||o||Tt(t.type),sub:`${Tt(t.type)} card · Home Assistant`}}var bi=["roomtile","light","climate","media","switch","sensor","camera","cover","fan","lock","weather","person"],Gi=new Set(["roomtile","media","chart","energy","entitylist","activity","calendar","todo","weather"]),Xi=[{t:"tile",name:"Tile",cols:6,make:l=>({type:"tile",entity:l.one(["light","switch","fan","cover","climate","media_player","lock","sensor"])})},{t:"entities",name:"Entities",cols:6,make:l=>({type:"entities",entities:l.many(["light","switch","sensor","binary_sensor","climate"],3)})},{t:"button",name:"Button",cols:4,make:l=>({type:"button",entity:l.one(["light","switch","scene","script","fan"]),show_state:!0})},{t:"gauge",name:"Gauge",cols:4,make:l=>({type:"gauge",entity:l.numeric()})},{t:"history-graph",name:"History graph",cols:12,make:l=>({type:"history-graph",hours_to_show:24,entities:[l.numeric()]})},{t:"glance",name:"Glance",cols:12,make:l=>({type:"glance",entities:l.many(["light","switch","sensor","binary_sensor","lock","cover"],4)})},{t:"markdown",name:"Text",cols:12,make:()=>({type:"markdown",content:`### A title
A few words about this room.`})}],Ki=`
:host{position:fixed;z-index:9;--panel:var(--card-background-color,#fff);--panel2:var(--secondary-background-color,#f3f4f6);--line:var(--divider-color,#e1e4e9);
  --ink:var(--primary-text-color,#15171b);--mute:var(--secondary-text-color,#5d6470);--acc:var(--primary-color,#1769e0);--acc-soft:color-mix(in srgb,var(--acc) 14%,transparent);
  --danger:var(--error-color,#c62828);--stage:color-mix(in srgb,var(--primary-text-color,#000) 10%,var(--primary-background-color,#eef0f3))}
dialog.iqs-studio{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:var(--stage);color:var(--ink);
  font:14px/1.45 var(--ha-font-family-body,Roboto,system-ui,sans-serif);overflow:hidden}
dialog.iqs-studio::backdrop{background:rgba(0,0,0,.45)}
*{box-sizing:border-box}
button,input,select,textarea{font:inherit;color:inherit}button{cursor:pointer}
.iqs-app{display:grid;grid-template-columns:minmax(0,1fr) 360px;grid-template-rows:56px minmax(0,1fr);height:100%}
.iqs-top{grid-column:1/-1;display:flex;align-items:center;gap:10px;padding:0 16px;background:var(--panel);border-bottom:1px solid var(--line)}
.iqs-top .iqs-ttl{display:flex;align-items:center;gap:10px;font-weight:500;font-size:16px;min-width:0}.iqs-top .iqs-ttl span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.iqs-top .iqs-ttl small{font-weight:400;color:var(--mute);font-size:13px}.iqs-top .iqs-ttl ha-icon{color:var(--acc);--mdc-icon-size:22px}
.iqs-top .iqs-sp{flex:1}
.iqs-ib{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:10px;border:0;background:none;color:var(--ink);--mdc-icon-size:20px;flex:none}
.iqs-ib:hover:not(:disabled){background:var(--panel2)}.iqs-ib:disabled{opacity:.35;cursor:default}
.iqs-seg{display:inline-flex;padding:3px;border-radius:10px;background:color-mix(in srgb,var(--ink) 7%,var(--panel));border:1px solid color-mix(in srgb,var(--ink) 16%,transparent)}
.iqs-seg button{border:0;background:none;padding:6px 10px;border-radius:7px;display:inline-flex;gap:6px;align-items:center;justify-content:center;color:var(--mute);--mdc-icon-size:18px;white-space:nowrap}
.iqs-seg button[aria-pressed=true]{background:var(--panel);color:var(--acc);box-shadow:0 1px 3px rgba(0,0,0,.2),0 0 0 1.5px var(--acc);font-weight:600}
.iqs-seg button:hover:not([aria-pressed=true]){color:var(--ink)}
.iqs-btn{display:inline-flex;align-items:center;gap:6px;height:38px;padding:0 16px;border-radius:10px;border:1px solid var(--line);background:var(--panel);font-weight:500;--mdc-icon-size:18px;white-space:nowrap}
.iqs-btn:hover{background:var(--panel2)}.iqs-btn.iqs-pri{background:var(--acc);border-color:var(--acc);color:var(--text-primary-color,#fff)}.iqs-btn.iqs-pri:hover{filter:brightness(1.08)}
.iqs-btn.iqs-danger{color:var(--danger)}.iqs-btn:disabled{opacity:.4;cursor:default}
:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.iqs-q{width:100%;height:38px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);padding:0 12px;font-size:14px}
.iqs-pnone{color:var(--mute);font-size:13px;margin:8px 2px}
/* the stage and the popup */
.iqs-stage{position:relative;overflow:auto;background:var(--stage);display:grid;grid-template-rows:1fr auto;min-height:0}
.iqs-dash{position:relative;padding:32px 24px 24px;display:flex;justify-content:center;align-items:flex-start;min-width:0;
  background:repeating-linear-gradient(0deg,transparent 0 63px,rgba(127,127,127,.07) 63px 64px),repeating-linear-gradient(90deg,transparent 0 63px,rgba(127,127,127,.07) 63px 64px)}
.iqs-devwrap{display:flex;flex-direction:column;align-items:center;gap:10px;min-width:0;max-width:100%}
.iqs-devlabel{display:flex;align-items:center;gap:7px;font-size:12.5px;color:var(--mute);--mdc-icon-size:16px;white-space:nowrap}
.iqs-devreset{border:0;background:none;color:var(--acc);font:inherit;font-weight:600;cursor:pointer;padding:0 4px}
.iqs-device{position:relative;box-sizing:content-box;border:10px solid #15171c;border-radius:22px;background:#15171c;box-shadow:0 0 0 1px rgba(127,127,127,.28),0 24px 60px -24px rgba(0,0,0,.6);flex:none}
.iqs-device--desk{border-width:28px 8px 8px;border-radius:12px}
.iqs-device--desk::before{content:"";position:absolute;top:-18px;left:6px;width:42px;height:8px;background:radial-gradient(circle,rgba(255,255,255,.35) 3px,transparent 3.5px) 0 0/14px 8px repeat-x}
.iqs-device--tablet{border-width:16px;border-radius:32px}
.iqs-device--phone,.iqs-device--narrow{border-width:12px;border-radius:46px}
.iqs-device--phone::before{content:"";position:absolute;top:10px;left:50%;width:92px;height:26px;margin-left:-46px;border-radius:14px;background:#15171c;z-index:8}
.iqs-screen{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;border-radius:5px;
  background:linear-gradient(rgba(10,12,16,.42),rgba(10,12,16,.42)),repeating-linear-gradient(0deg,transparent 0 47px,rgba(127,127,127,.12) 47px 48px),var(--primary-background-color,#eef0f3)}
.iqs-device--tablet .iqs-screen{border-radius:16px}.iqs-device--phone .iqs-screen,.iqs-device--narrow .iqs-screen{border-radius:34px}
.iqs-screen--narrow{padding:0}.iqs-screen--bottom{justify-content:flex-end}.iqs-screen--top{justify-content:flex-start}.iqs-screen--center{padding:12px}
.iqs-screen--bottom .iqs-cvpanel{border-radius:24px 24px 0 0!important}.iqs-screen--top .iqs-cvpanel{border-radius:0 0 24px 24px!important}
.iqs-screen--full .iqs-cvpanel{border-radius:0!important}.iqs-screen--center .iqs-cvpanel{border-radius:24px!important}
.iqs-screen--narrow .iqs-cvpanel{box-shadow:0 -10px 40px -10px rgba(0,0,0,.4)}
.iqs-safe{position:absolute;left:0;right:0;pointer-events:none;z-index:7;background:repeating-linear-gradient(135deg,rgba(245,158,11,.22) 0 6px,transparent 6px 12px);border-radius:inherit}
.iqs-safe--top{top:0;height:var(--safe-top);border-bottom-left-radius:0;border-bottom-right-radius:0}
.iqs-safe--bottom{height:var(--safe-bottom);border-top-left-radius:0;border-top-right-radius:0}
.iqs-safe--bottom::after{content:"";position:absolute;left:50%;bottom:9px;width:128px;height:5px;margin-left:-64px;border-radius:3px;background:rgba(20,22,28,.55)}
.iqs-fold{position:absolute;left:-6px;right:-6px;height:0;border-top:2px dashed var(--acc);z-index:8;pointer-events:none}
.iqs-fold span{position:absolute;right:10px;top:5px;font-size:11px;line-height:1.5;background:var(--acc);color:#fff;padding:1px 9px;border-radius:999px;white-space:nowrap}
.iqs-devgrip{position:absolute;top:50%;right:-26px;width:12px;height:64px;margin-top:-32px;border-radius:7px;background:color-mix(in srgb,var(--ink) 30%,transparent);cursor:ew-resize;touch-action:none;z-index:9}
.iqs-devgrip:hover,.iqs-devgrip:active{background:var(--acc)}
.iqs-cvpanel{position:relative;max-width:100%;transition:width .2s ease;box-shadow:0 30px 80px -20px rgba(0,0,0,.55),0 0 0 1px rgba(127,127,127,.15)}
.iqs-cvpanel.iqs-cvpanel--ha{background:var(--primary-background-color,#fafafa);color:var(--primary-text-color);border-radius:var(--ha-dialog-border-radius,24px)}
.iqs-cvpanel .iqp-body,.iqs-cvpanel.iqp-inline__panel .iqp-body{width:100%}
/* the canvas grows with the content — unless the popup has a FIXED height: then it is that high and its body scrolls (no scrollbar) */
.iqs-cvpanel:not(.iqs-cvpanel--fixed),.iqs-cvpanel:not(.iqs-cvpanel--fixed) .mpop__body{max-height:none!important;overflow:visible!important;height:auto!important}
.iqs-cvpanel--fixed{overflow:visible!important}.iqs-cvpanel--fixed,.iqs-cvpanel--fixed>.mpop__body{max-height:none!important}.iqs-cvpanel--fixed>.mpop__body{overflow:auto!important;border-bottom-left-radius:inherit;border-bottom-right-radius:inherit}
.iqs-cvpanel .mpop__hero,.iqs-cvpanel .mpop__head,.iqs-cvpanel .mpop__info{cursor:pointer}
.iqs-cvpanel .mpop__btn{pointer-events:none}
.iqs-cvpanel [data-hsel]{outline:2px solid var(--acc);outline-offset:-3px}
.iqs-cvpanel .mpop__head[data-hsel]{outline-offset:-2px;border-radius:14px}
.iqs-cvpanel .mtabs [role=tab]{touch-action:none;user-select:none}
.iqs-cvpanel .mtabs [role=tab].iqs-tsel{outline:2px solid var(--acc);outline-offset:3px}
.iqs-cvpanel .mtabs [role=tab].iqs-drop{outline:2px dashed var(--acc);outline-offset:3px}
.iqs-cvpanel .mtabs [role=tab] input{width:10ch;border:0;background:transparent;font:inherit;color:inherit;outline:none;padding:0}
/* "+ Tab": a tab button like the others (the tabs' own look: .mtabs__tab), only fainter */
.iqs-tadd.mtabs__tab{flex:none;opacity:.62;--mdc-icon-size:18px;align-self:center}.iqs-tadd.mtabs__tab:hover{opacity:1}
.iqs-cvpanel .iqp-grid{position:relative;min-height:120px}
.iqs-cvpanel .iqp-grid.iqs-guides::before{content:"";position:absolute;inset:-4px;pointer-events:none;border-radius:12px;z-index:0;
  background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--acc) 12%,transparent) 0 calc((100% - ${11*Ne}px)/12),transparent 0 calc((100% - ${11*Ne}px)/12 + ${Ne}px))}
.iqs-cvitem{position:relative;min-height:48px}
.iqs-cvpanel .iqs-cvitem.iqs-cvitem>.iqs-ov{position:absolute;inset:0;z-index:3;display:block;height:auto;pointer-events:none}
.iqs-ov>*{pointer-events:auto}
.iqs-ov>.iqs-shield{position:absolute;inset:0;z-index:3;border-radius:var(--ha-card-border-radius,12px);cursor:grab;touch-action:none}
.iqs-cvitem:hover .iqs-shield{box-shadow:0 0 0 1.5px color-mix(in srgb,var(--acc) 60%,transparent)}
.iqs-cvitem.iqs-sel .iqs-shield{box-shadow:0 0 0 2px var(--acc)}
.iqs-cvitem.iqs-ph{opacity:.3}.iqs-cvitem.iqs-ph .iqs-shield{box-shadow:0 0 0 2px var(--acc)}
.iqs-cvitem .iqs-rz{position:absolute;z-index:5;display:none;background:var(--acc);border:2px solid var(--panel)}
.iqs-cvitem.iqs-sel .iqs-rz{display:block}
.iqs-rz.iqs-rz-e{right:-6px;top:50%;width:11px;height:36px;margin-top:-18px;border-radius:6px;cursor:ew-resize}
.iqs-rz.iqs-rz-s{bottom:-6px;left:50%;height:11px;width:36px;margin-left:-18px;border-radius:6px;cursor:ns-resize}
.iqs-rz.iqs-rz-se{right:-7px;bottom:-7px;width:15px;height:15px;border-radius:50%;cursor:nwse-resize}
.iqs-tb{position:absolute;z-index:6;top:-46px;right:0;display:none;gap:2px;padding:3px;border-radius:11px;background:#2b2e36;box-shadow:0 8px 20px rgba(0,0,0,.35)}
.iqs-cvitem.iqs-sel .iqs-tb{display:flex}
.iqs-tb button{width:34px;height:34px;border:0;border-radius:8px;background:none;color:#e6e8ee;display:grid;place-items:center;--mdc-icon-size:18px}
.iqs-tb button:hover{background:#3a3e48}
.iqs-szl{position:absolute;z-index:7;left:50%;top:50%;transform:translate(-50%,-50%);padding:5px 11px;border-radius:8px;background:var(--acc);color:#fff;font-weight:600;font-size:13px;display:none;white-space:nowrap}
.iqs-cvitem.iqs-rs .iqs-szl{display:block}
.iqs-cvempty{grid-column:1/-1;min-height:140px;border:1.5px dashed color-mix(in srgb,currentColor 30%,transparent);border-radius:18px;display:grid;place-items:center;text-align:center;
  padding:16px;font-size:13px;opacity:.85}
/* the buttons of an empty popup stay readable on a picture or a dark popup (they do not take the popup's text colour) */
.iqs-emptyacts .iqs-btn:not(.iqs-pri){background:#fff;color:#15171b;border:1px solid rgba(0,0,0,.12);box-shadow:0 2px 10px -4px rgba(0,0,0,.35)}
.iqs-emptyacts .iqs-btn:not(.iqs-pri) ha-icon{color:#15171b}
.iqs-cvempty b{display:block;font-size:15px;margin-bottom:2px}.iqs-emptyacts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px}
.iqs-float{position:fixed;z-index:50;pointer-events:none;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:14px;background:var(--panel);color:var(--ink);
  box-shadow:0 18px 40px rgba(0,0,0,.35),0 0 0 2px var(--acc);transform:rotate(1.5deg);font-weight:500;--mdc-icon-size:20px;max-width:260px;white-space:nowrap;overflow:hidden}
.iqs-float ha-icon{color:var(--acc)}
.iqs-hint{display:flex;flex-wrap:wrap;gap:6px 16px;justify-content:center;padding:10px 16px 16px;color:var(--mute);font-size:12.5px}
.iqs-hint kbd{font:600 11px var(--ha-font-family-body,Roboto,sans-serif);padding:1px 6px;border-radius:5px;border:1px solid var(--line);background:var(--panel)}
/* the settings panel */
.iqs-insp{background:var(--panel);border-left:1px solid var(--line);overflow:auto;padding:16px 16px 28px;min-height:0}
.iqs-ihead{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.iqs-ihead .iqs-sw{flex:none;width:38px;height:38px;border-radius:10px;display:grid;place-items:center;background:var(--acc-soft);color:var(--acc);--mdc-icon-size:20px}
.iqs-ihead b{font-size:16px;font-weight:500;display:block}.iqs-ihead small{display:block;color:var(--mute);font-size:12.5px}
.iqs-fld{display:grid;gap:6px;margin:14px 0}
.iqs-fld>span{font-size:12.5px;font-weight:500;color:var(--mute)}
.iqs-fld input[type=text],.iqs-fld select,.iqs-fld textarea{height:40px;border-radius:10px;border:1px solid color-mix(in srgb,var(--ink) 22%,transparent);background:color-mix(in srgb,var(--ink) 3%,var(--panel));color:var(--ink);padding:0 12px;font-size:14px;width:100%;box-sizing:border-box}
.iqs-fld input[type=text]:focus,.iqs-fld select:focus,.iqs-fld textarea:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px var(--acc-soft)}
.iqs-fld textarea{height:150px;padding:10px;font:12px/1.4 ui-monospace,monospace}
.iqs-fld .iqs-seg{display:flex;width:100%}.iqs-fld .iqs-seg button{flex:1;padding:7px 4px}
.iqs-chk{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:14px 0;font-size:14px;cursor:pointer}
.iqs-sw2{appearance:none;width:40px;height:24px;border-radius:24px;background:var(--line);position:relative;cursor:pointer;flex:none;margin:0}
.iqs-sw2::after{content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s;box-shadow:0 1px 2px rgba(0,0,0,.3)}
.iqs-sw2:checked{background:var(--acc)}.iqs-sw2:checked::after{left:19px}
.iqs-step{display:flex;align-items:center;gap:6px}.iqs-step button{width:38px;height:38px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);font-size:18px}
.iqs-step output{min-width:7ch;text-align:center;font-weight:500}.iqs-step .iqs-link{margin-left:auto}
.iqs-link{border:0;background:none;color:var(--acc);padding:6px 4px;font-weight:500}
.iqs-pics{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.iqs-pics button{height:46px;border-radius:9px;border:2px solid transparent;padding:0;background:var(--panel2) center/cover no-repeat;color:var(--mute);font-size:11px}
.iqs-pics button[aria-pressed=true]{border-color:var(--acc);box-shadow:0 0 0 2px var(--acc-soft)}
.iqs-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:16px;padding-top:16px;border-top:1px solid var(--line)}
.iqs-gal{display:grid;gap:8px;margin:10px 0 6px}.iqs-gitem{display:flex;gap:10px;align-items:center;width:100%;padding:8px;border:1px solid var(--line);border-radius:12px;background:var(--panel2);color:inherit;font:inherit;text-align:left;cursor:pointer}.iqs-gitem:hover{border-color:var(--primary-color)}.iqs-gitem img,.iqs-gitem ha-icon{flex:none;width:64px;height:44px;border-radius:8px;object-fit:cover}.iqs-gitem span{display:grid;gap:2px;min-width:0}.iqs-gitem small{color:var(--mute);font-size:12px;line-height:1.3}
.iqs-tip{margin-top:18px;padding:10px 12px;border-radius:10px;background:var(--panel2);color:var(--mute);font-size:12.5px}
.iqs-sect{margin:18px 0 0;padding-top:4px;border-top:1px solid var(--line)}
.iqs-ihead-acts{margin-left:auto;display:flex;gap:4px;flex:none}.iqs-ihead>div{min-width:0;flex:1}
.iqs-back-home{display:inline-flex;align-items:center;gap:6px;margin:0 0 6px;--mdc-icon-size:16px}
.iqs-home-t{margin:14px 2px 12px;color:var(--mute);font-size:13.5px}
.iqs-bigbtn{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;padding:14px;margin:0 0 10px;border-radius:14px;cursor:pointer;background:var(--field,rgba(255,255,255,.04));border:1px solid var(--line)}
.iqs-bigbtn:hover{border-color:var(--acc)}.iqs-bigbtn:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.iqs-bigbtn .iqs-sw{flex:none;width:38px;height:38px;border-radius:10px;display:grid;place-items:center;background:var(--acc-soft);color:var(--acc);--mdc-icon-size:20px}
.iqs-bigbtn>span:nth-child(2){flex:1;min-width:0}.iqs-bigbtn b{display:block;font-weight:500;font-size:15px}.iqs-bigbtn small{display:block;color:var(--mute);font-size:12.5px;margin-top:2px}
.iqs-bigbtn>ha-icon{color:var(--mute)}
.iqs-modal.iqs-modal--sheet{place-items:stretch end;padding:12px;background:rgba(10,12,16,.18)}
.iqs-mbox.iqs-mbox--sheet{width:min(460px,100%);height:100%;grid-template-rows:auto minmax(0,1fr) auto;animation:iqs-slide .18s ease}
@keyframes iqs-slide{from{transform:translateX(24px);opacity:0}}
.iqs-sheet-body{padding:6px 16px 20px;scrollbar-width:none}.iqs-sheet-body::-webkit-scrollbar{display:none}
.iqs-acc{border:1px solid var(--line);border-radius:14px;margin:0 0 10px;background:var(--field,rgba(255,255,255,.03))}
.iqs-acc>summary{list-style:none;display:flex;align-items:center;gap:12px;padding:12px 14px;cursor:pointer;border-radius:14px}.iqs-acc>summary::-webkit-details-marker{display:none}
.iqs-acc>summary:focus-visible{outline:2px solid var(--acc);outline-offset:-2px}
.iqs-acc .iqs-sw{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:var(--acc-soft);color:var(--acc);--mdc-icon-size:19px}
.iqs-acc-t{flex:1;min-width:0}.iqs-acc-t b{display:block;font-weight:500;font-size:14.5px}.iqs-acc-t small{display:block;color:var(--mute);font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.iqs-acc-chev{color:var(--mute);transition:rotate .15s ease}.iqs-acc[open] .iqs-acc-chev{rotate:180deg}
.iqs-acc-b{padding:2px 14px 14px}.iqs-acc[open]{border-color:color-mix(in srgb,var(--acc) 45%,var(--line))}
.iqs-taken-del{margin-top:8px;display:flex;height:34px;font-size:13px}.iqs-taken{margin:-4px 0 10px;padding:8px 12px;border-radius:10px;font-size:13px;line-height:1.35;color:var(--error-color,#db4437);background:color-mix(in srgb,var(--error-color,#db4437) 12%,transparent)}.iqs-taken[hidden]{display:none}
.iqs-behind-pv{position:relative;height:96px;border-radius:12px;overflow:hidden;margin:4px 0 12px;background:#1b1e26}
.iqs-behind-dash{position:absolute;inset:10px;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.iqs-behind-dash i{border-radius:8px;background:linear-gradient(135deg,#f6a23a,#5b8def)}
.iqs-behind-dash i:nth-child(2){background:linear-gradient(135deg,#43c59e,#2d6cdf)}.iqs-behind-dash i:nth-child(3){background:#e8e8ea}.iqs-behind-dash i:nth-child(4){background:linear-gradient(135deg,#ff6f61,#f7c548)}
.iqs-behind-back{position:absolute;inset:0}.iqs-behind-pop{position:absolute;left:30%;right:30%;top:22%;bottom:22%;border-radius:10px;background:#2a2d36;box-shadow:0 8px 24px rgba(0,0,0,.5)}
.iqs-acc--hl{border-color:color-mix(in srgb,var(--acc) 55%,var(--line));background:color-mix(in srgb,var(--acc) 7%,transparent)}
@media (prefers-reduced-motion:reduce){.iqs-mbox--sheet{animation:none}.iqs-acc-chev{transition:none}}
.iqs-hv{border:1px solid var(--line);border-radius:12px;padding:8px 8px 4px 12px;margin:0 0 8px}
.iqs-hv .iqs-hh{display:flex;align-items:center;justify-content:space-between;font-size:13px;color:var(--mute)}
.iqs-err{color:var(--danger);font-size:13px;margin:6px 0}
.iqs-sheet{position:absolute;inset:0;z-index:20;background:var(--panel);display:flex;flex-direction:column}
.iqs-sheet .iqs-sh{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid var(--line);font-weight:500}
.iqs-sheet .iqs-sb{flex:1;overflow:auto;padding:12px}
/* the tab panel: the full width of the popup; the tabs at their own size from the left, "+ Tab" right after the last one. Tabs that do not
   fit scroll sideways (no scroll bar: a soft fade at the edge that has more), "+ Tab" then stays at the right end */
.iqs-trow{display:flex;align-items:center;gap:var(--mtabs-tabGap,8px);width:100%;min-width:0}
.iqs-trow>.mtabs__bar{flex:0 1 auto;min-width:0;scrollbar-width:none}.iqs-trow>.mtabs__bar::-webkit-scrollbar{display:none}
.iqs-trow[data-over="r"]>.mtabs__bar{-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent)}
.iqs-trow[data-over="l"]>.mtabs__bar{-webkit-mask-image:linear-gradient(90deg,transparent,#000 36px);mask-image:linear-gradient(90deg,transparent,#000 36px)}
.iqs-trow[data-over="lr"]>.mtabs__bar{-webkit-mask-image:linear-gradient(90deg,transparent,#000 36px,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(90deg,transparent,#000 36px,#000 calc(100% - 36px),transparent)}
.iqs-addw ha-icon{--mdc-icon-size:20px}
.iqs-danger-zone{margin-top:22px;padding-top:14px;border-top:1px solid var(--line)}
.iqs-danger-zone h3{margin:0 2px 8px}
/* the dialogs of the editor: Add a widget · Choose a popup design */
.iqs-modal{position:fixed;inset:0;z-index:40;display:grid;place-items:center;padding:24px;background:rgba(10,12,16,.5);animation:iqs-fade .14s ease}
@keyframes iqs-fade{from{opacity:0}}
.iqs-mbox{width:min(1100px,100%);height:min(780px,100%);display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;background:var(--panel);color:var(--ink);
  border-radius:22px;box-shadow:0 40px 100px -20px rgba(0,0,0,.6),0 0 0 1px rgba(127,127,127,.18);overflow:hidden}
.iqs-mbox--design{grid-template-rows:auto minmax(0,1fr) auto}
.iqs-mh{display:flex;align-items:center;gap:12px;padding:18px 20px 12px}
.iqs-mh .iqs-mt{flex:1;min-width:0}.iqs-mh h2{margin:0;font-size:20px;font-weight:500}.iqs-mh p{margin:2px 0 0;color:var(--mute);font-size:13px}
.iqs-mh .iqs-q{max-width:320px}
.iqs-mtabs{display:flex;gap:2px;padding:0 16px;border-bottom:1px solid var(--line)}
.iqs-mtabs button{border:0;background:none;padding:11px 14px;font-weight:500;color:var(--mute);border-bottom:2px solid transparent;display:inline-flex;gap:8px;align-items:center;--mdc-icon-size:18px;margin-bottom:-1px}
.iqs-mtabs button[aria-selected=true]{color:var(--acc);border-bottom-color:var(--acc)}
.iqs-mtabs button small{font-weight:400;opacity:.8}
.iqs-mbody{display:grid;grid-template-columns:210px minmax(0,1fr);min-height:0}
.iqs-cats{border-right:1px solid var(--line);padding:12px 10px;overflow:auto;display:flex;flex-direction:column;gap:2px}
.iqs-cats button{border:0;background:none;text-align:left;padding:8px 12px;border-radius:10px;display:flex;justify-content:space-between;gap:8px;color:var(--ink)}
.iqs-cats button:hover{background:var(--panel2)}.iqs-cats button small{color:var(--mute)}
.iqs-cats button[aria-pressed=true]{background:var(--acc-soft);color:var(--acc);font-weight:500}.iqs-cats button[aria-pressed=true] small{color:inherit}
.iqs-mlist{overflow:auto;padding:16px 20px 28px;min-height:0}
.iqs-mlist h3{margin:18px 2px 10px;font-size:12px;font-weight:500;color:var(--mute);letter-spacing:.02em;text-transform:uppercase}.iqs-mlist h3:first-child{margin-top:0}
.iqs-mgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.iqs-mitem{display:flex;flex-direction:column;padding:0;border-radius:14px;border:1px solid var(--line);background:var(--panel2);text-align:left;overflow:hidden;min-width:0;transition:border-color .12s,box-shadow .12s,transform .12s}
.iqs-mitem:hover,.iqs-mitem:focus-visible{border-color:var(--acc);box-shadow:0 0 0 3px var(--acc-soft);transform:translateY(-1px);outline:0}
.iqs-mitem>span{padding:10px 12px 12px;display:grid;gap:2px;min-width:0}
.iqs-mitem b{font-size:14px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.iqs-mitem small{color:var(--mute);font-size:12px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.iqs-mini{height:120px;overflow:hidden;background:var(--primary-background-color,#fafafa);position:relative;pointer-events:none;flex:none}
.iqs-mini>*{position:absolute;left:50%;top:10px;width:320px;transform:translateX(-50%) scale(.62);transform-origin:50% 0}
.iqs-mini>.iqs-pv-ha{width:280px;transform:translateX(-50%) scale(.7)}
.iqs-mini--icon{display:grid;place-items:center;color:var(--acc);--mdc-icon-size:40px}.iqs-mini--icon>*{position:static;width:auto;transform:none}
.iqs-mf{display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;padding:12px 20px;border-top:1px solid var(--line);background:var(--panel)}
.iqs-mf .iqs-sp{flex:1}
.iqs-mbox--create{width:min(720px,100%);grid-template-rows:auto minmax(0,1fr) auto}
.iqs-ctiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.iqs-ctiles button{position:relative;display:grid;gap:8px;padding:10px 10px 12px;border-radius:14px;border:1.5px solid color-mix(in srgb,var(--ink) 20%,transparent);background:color-mix(in srgb,var(--ink) 3%,var(--panel));color:var(--ink);text-align:left;font:inherit;cursor:pointer}
.iqs-ctiles button:hover{border-color:color-mix(in srgb,var(--ink) 40%,transparent)}
.iqs-ctiles button[aria-pressed=true]{border-color:var(--acc);background:color-mix(in srgb,var(--acc) 7%,var(--panel));box-shadow:0 0 0 3px var(--acc-soft)}
/* a round selector on every tile (one of them is chosen) */
.iqs-ctiles button::after{content:"";position:absolute;top:16px;right:16px;width:18px;height:18px;border-radius:50%;box-sizing:border-box;border:2px solid color-mix(in srgb,var(--ink) 45%,transparent);background:var(--panel)}
.iqs-ctiles button[aria-pressed=true]::after{border:5px solid var(--acc)}
.iqs-ctiles b{font-size:14px;font-weight:500}.iqs-ctiles small{color:var(--mute);font-size:12px;line-height:1.3}
.iqs-cpic{height:64px;border-radius:9px;background:color-mix(in srgb,var(--ink) 6%,var(--panel));border:1px solid color-mix(in srgb,var(--ink) 14%,transparent);position:relative;overflow:hidden;background-size:cover;background-position:center}
.iqs-cpic i{position:absolute;border-radius:4px;background:color-mix(in srgb,var(--ink) 22%,transparent)}
.iqs-cpic i.a{background:var(--acc)}
.iqs-prz{position:absolute;z-index:6;background:var(--acc);opacity:0;transition:opacity .15s;touch-action:none}
.iqs-cvpanel:hover>.iqs-prz{opacity:.9}
.iqs-prz-e{right:-7px;top:50%;width:12px;height:56px;margin-top:-28px;border-radius:7px;cursor:ew-resize}
.iqs-prz-s{bottom:-7px;left:50%;height:12px;width:56px;margin-left:-28px;border-radius:7px;cursor:ns-resize}
.iqs-prz-se{right:-8px;bottom:-8px;width:16px;height:16px;border-radius:50%;cursor:nwse-resize}
.iqs-prz-tip{position:absolute;right:14px;bottom:14px;z-index:7;padding:4px 10px;border-radius:999px;background:rgba(0,0,0,.75);color:#fff;font-size:12px;font-variant-numeric:tabular-nums}
.iqs-cvpanel--fixed{display:flex;flex-direction:column}.iqs-cvpanel--fixed>.mpop__body{flex:1;min-height:0;overflow:auto}
/* no scrollbars in the canvas (they came and went as a card was selected): wheel, trackpad and touch still scroll */
.iqs-stage,.iqs-cvpanel .mpop__body,.iqs-cvpanel .iqp-track,.iqs-cvpanel .iqp-page{scrollbar-width:none}.iqs-stage::-webkit-scrollbar,.iqs-cvpanel .mpop__body::-webkit-scrollbar,.iqs-cvpanel .iqp-track::-webkit-scrollbar,.iqs-cvpanel .iqp-page::-webkit-scrollbar{display:none}
.iqs-range{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center}.iqs-range input[type=range]{width:100%;accent-color:var(--acc)}
.iqs-num{display:flex;align-items:center;gap:4px;color:var(--mute);font-size:13px}
.iqs-num input{width:78px;height:36px;box-sizing:border-box;border-radius:9px;border:1px solid color-mix(in srgb,var(--ink) 22%,transparent);background:var(--panel);color:var(--ink);padding:0 8px;font:inherit;font-size:14px;text-align:right}
.iqs-ctab{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;margin:0 0 10px;padding:10px 10px 10px 12px;border-radius:14px;
  border:1.5px solid color-mix(in srgb,var(--ink) 14%,transparent);background:color-mix(in srgb,var(--ink) 3%,var(--panel))}
.iqs-ctab>ha-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--acc-soft);color:var(--acc);--mdc-icon-size:22px}
.iqs-ctab input{width:100%;height:42px;box-sizing:border-box;border-radius:10px;border:1px solid color-mix(in srgb,var(--ink) 22%,transparent);background:var(--panel);color:var(--ink);
  padding:0 12px;font:inherit;font-size:15px}
.iqs-ctab input:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px var(--acc-soft)}
.iqs-ctab .iqs-ib{color:var(--mute)}.iqs-ctab .iqs-ib:hover:not([disabled]){color:#d33}
@media(max-width:560px){.iqs-ctiles{grid-template-columns:1fr}.iqs-cpic{height:48px}}
.iqs-to{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:13px;color:var(--mute)}
.iqs-chip{height:32px;padding:0 12px;border-radius:99px;border:1px solid var(--line);background:var(--panel2);font-size:13px;color:var(--ink)}
.iqs-chip[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--text-primary-color,#fff);font-weight:500}
.iqs-again{display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--mute);cursor:pointer}
.iqs-done{font-size:13px;color:var(--acc);font-weight:500}
.iqs-dgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}
.iqs-ditem{display:flex;flex-direction:column;padding:0;border-radius:16px;border:1px solid var(--line);background:var(--panel2);text-align:left;overflow:hidden;min-height:250px;transition:border-color .12s,box-shadow .12s,transform .12s}
.iqs-ditem:hover,.iqs-ditem:focus-visible,.iqs-ditem.iqs-over{border-color:var(--acc);box-shadow:0 0 0 3px var(--acc-soft);transform:translateY(-1px);outline:0}
.iqs-ditem .iqs-dpic{height:150px;flex:none;background:var(--primary-background-color,#eee) center/cover no-repeat;display:grid;place-items:center;color:var(--acc);--mdc-icon-size:44px}
.iqs-ditem>span{padding:12px 14px 14px;display:grid;gap:4px}
.iqs-ditem b{font-size:15px;font-weight:500}.iqs-ditem small{color:var(--mute);font-size:12.5px;line-height:1.4}
.iqs-ditem em{font-style:normal;font-size:12px;color:var(--acc);font-weight:500}
.iqs-ditem--file{border-style:dashed;background:none}
.iqs-ditem--file .iqs-dpic{background:var(--acc-soft)}
.iqs-paste{margin-top:18px}.iqs-paste summary{cursor:pointer;color:var(--mute);font-size:13px;padding:6px 2px}
.iqs-paste textarea{width:100%;height:140px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);padding:10px;font:12px/1.4 ui-monospace,monospace;margin:8px 0}
@media(max-width:1200px){.iqs-app{grid-template-columns:minmax(0,1fr) 320px}}
@media(max-width:900px){
  .iqs-app{grid-template-columns:1fr;grid-template-rows:56px auto auto auto;height:auto;min-height:100%}
  dialog.iqs-studio{overflow:auto}
  .iqs-stage{order:1;overflow:visible}
  .iqs-insp{order:3;border:0;border-top:1px solid var(--line);overflow:visible;position:relative}
  .iqs-top .iqs-addw span{display:none}.iqs-top .iqs-addw{padding:0 10px}
  .iqs-modal{padding:0}.iqs-mbox{width:100%;height:100%;max-height:none;border-radius:0}
  .iqs-mbody{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr)}
  .iqs-cats{flex-direction:row;overflow-x:auto;border-right:0;border-bottom:1px solid var(--line);padding:8px 12px;scrollbar-width:none}
  .iqs-cats button{white-space:nowrap;flex:none}.iqs-cats button small{display:none}
  .iqs-mtabs{overflow-x:auto;scrollbar-width:none}.iqs-mtabs button{flex:none;white-space:nowrap}
  .iqs-mgrid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}.iqs-mlist{padding:12px}
  .iqs-dgrid{grid-template-columns:1fr}
  .iqs-top .iqs-hide-s{display:none}.iqs-top{position:sticky;top:0;z-index:30;padding:0 10px;gap:4px}
  .iqs-dash{padding:16px 10px}.iqs-hint{display:none}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}`,Y=(l,e,t)=>i("label",{class:"iqs-fld",...t?{"data-k":t}:{}},[i("span",{text:l}),e]),te=(l,e,t,a)=>i("div",{class:"iqs-seg",role:"group",...a?{"data-k":a}:{}},l.map(([n,o,s])=>i("button",{type:"button","data-v":n,"aria-pressed":String(String(n)===String(e)),...s?{title:s,"aria-label":s}:{},onclick:()=>t(n)},typeof o=="string"?document.createTextNode(o):o))),ot=(l,e,t,a)=>{let n=i("input",{class:"iqs-sw2",type:"checkbox",...a?{"data-k":a}:{}});return n.checked=!!e,n.addEventListener("change",()=>t(n.checked)),i("label",{class:"iqs-chk"},[i("span",{text:l}),n])},Pt=(l,e,t)=>i("div",{class:"iqs-ihead"},[i("span",{class:"iqs-sw"},i("ha-icon",{icon:l})),i("div",{},[i("b",{text:e}),i("small",{text:t})])]),Dt=class extends HTMLElement{constructor(){super(),this._root=this.attachShadow({mode:"open"}),this._root.adoptedStyleSheets=[K(),zt()],this._cells=new Map,this._sel={kind:"popup"},this._page=0,this._view="desk",this._hist=[],this._fut=[],this._forms=[]}set hass(e){let t=!this._hass&&e;this._hass=e,e&&window.IniqHA&&window.IniqHA.setHass&&window.IniqHA.setHass(e),t&&Ie(e).then(()=>{this._sel&&this._sel.id&&this.isConnected&&this._inspect()}),this._cells.forEach(a=>{if(a.card)try{a.card.hass=e}catch{}}),this._forms.forEach(a=>{a.hass=e}),this._ced&&(this._ced.el.hass=e)}get hass(){return this._hass}start({config:e,hass:t,lovelace:a,onSave:n,onClose:o,onDelete:s,fresh:r=!1,popupId:d=null,cardSettings:c=!1}){return this._popupId=d,this._cardSettings=c,this._why="cancel",this._lovelace=a,this._onSave=n,this._onClose=o,this._onDelete=s,this.S=Nt(fe({...e})),this._orig=B(ve(this.S)),this.hass=t,this._build(),this._dlg.showModal(),this.render(),r&&this._createOpen(),Xt(t,this._dlg,{onClose:()=>this._cancel()}),W().then(p=>{this._root.adoptedStyleSheets.includes(p.sheet)||(this._root.adoptedStyleSheets=[...this._root.adoptedStyleSheets,p.sheet]),this._std=p,this.render(),this._modal&&this._modal.redraw&&this._modal.redraw()},()=>{}),this}_build(){let e=i("dialog",{class:"iqs-studio","aria-label":"Popup editor","data-k":"iqs"});e.addEventListener("cancel",n=>{if(n.preventDefault(),!this._drag){if(this._modal){this._closeModal();return}this._sel.kind!=="popup"&&(this._sel={kind:"popup"},this.render())}}),this._name=i("span",{"data-k":"iqs-name"}),this._undoB=i("button",{type:"button",class:"iqs-ib",title:"Undo (Ctrl+Z)","aria-label":"Undo","data-k":"iqs-undo",onclick:()=>this._undo()},i("ha-icon",{icon:"mdi:undo"})),this._redoB=i("button",{type:"button",class:"iqs-ib",title:"Redo (Ctrl+Shift+Z)","aria-label":"Redo","data-k":"iqs-redo",onclick:()=>this._redo()},i("ha-icon",{icon:"mdi:redo"})),this._againB=i("button",{type:"button",class:"iqs-ib",title:"Start again","aria-label":"Start again","data-k":"iqs-reset",onclick:()=>this._startOver()},i("ha-icon",{icon:"mdi:restart"})),this._viewSeg=i("div",{class:"iqs-seg iqs-hide-s",role:"group","aria-label":"Preview width"});let t=i("header",{class:"iqs-top"},[i("div",{class:"iqs-ttl"},[i("ha-icon",{icon:"mdi:card-multiple-outline"}),this._name,i("small",{class:"iqs-hide-s",text:"Popup"})]),i("button",{type:"button",class:"iqs-btn iqs-addw","data-k":"iqs-add-open",title:"Add a widget or card",onclick:()=>this._addOpen()},[i("ha-icon",{icon:"mdi:plus"}),i("span",{text:"Add widget"})]),i("button",{type:"button",class:"iqs-btn iqs-addw","data-k":"iqs-popup-settings",title:"Popup settings: layout, size, look, button",onclick:()=>this._sheetOpen("popup")},[i("ha-icon",{icon:"mdi:tune-variant"}),i("span",{text:"Popup settings"})]),i("button",{type:"button",class:"iqs-btn iqs-addw","data-k":"iqs-header-settings",title:"Header settings: picture, title, sensor values",onclick:()=>this._sheetOpen("header")},[i("ha-icon",{icon:"mdi:page-layout-header"}),i("span",{text:"Header settings"})]),i("span",{class:"iqs-sp"}),this._viewSeg,this._undoB,this._redoB,this._againB,...this._cardSettings?[i("button",{type:"button",class:"iqs-btn","data-k":"iqs-card-settings",title:"This card in Home Assistant: which popup it opens, visibility, layout",onclick:()=>this._cancel("card")},[i("ha-icon",{icon:"mdi:cog-outline"}),i("span",{class:"iqs-hide-s",text:"Card settings"})])]:[],i("button",{type:"button",class:"iqs-btn","data-k":"iqs-cancel",onclick:()=>this._cancel()},i("span",{text:"Cancel"})),i("button",{type:"button",class:"iqs-btn iqs-pri","data-k":"iqs-save",onclick:()=>this._save()},i("span",{text:"Save"}))]);this._dash=i("div",{class:"iqs-dash","data-k":"iqs-stage"});let a=i("main",{class:"iqs-stage"},[this._dash,i("div",{class:"iqs-hint","data-k":"iqs-hint"},[i("span",{text:"Drag a card to move it"}),i("span",{text:"Drag its blue handles to resize"}),i("span",{text:"Click anything to edit it"}),i("span",{},[i("kbd",{text:"Del"}),document.createTextNode(" removes")]),i("span",{},[i("kbd",{text:"Ctrl"}),document.createTextNode("+"),i("kbd",{text:"Z"}),document.createTextNode(" undoes")])])]);this._insp=i("aside",{class:"iqs-insp","aria-label":"Settings","data-k":"iqs-settings"}),this._app=i("div",{class:"iqs-app"},[t,a,this._insp]),e.append(this._app),this._root.replaceChildren(i("style",{text:Ki}),e),this._dlg=e,e.addEventListener("pointerdown",n=>this._down(n)),this._mv=n=>this._move(n),this._upH=n=>this._up(n),this._keyH=n=>{this._dlg&&this._dlg.open&&this._key(n)},window.addEventListener("keydown",this._keyH),e.addEventListener("click",n=>{(n.target===this._dash||n.target.classList.contains("iqs-dash"))&&(this._sel={kind:"popup"},this.render())})}_mobile(e){e==="set"&&this._app&&matchMedia("(max-width:900px)").matches&&requestAnimationFrame(()=>this._insp.scrollIntoView({block:"start",behavior:"smooth"}))}_pages(){return this.S.pages}_multi(){return this.S.layout==="tabs"||this.S.layout==="pages"}_cur(){let e=this._pages();return this._page=this._multi()?Math.max(0,Math.min(e.length-1,this._page)):0,e[this._page]}_word(){return this.S.layout==="tabs"?"tab":this.S.layout==="pages"?"page":"popup"}_find(e){for(let t of this._pages()){let a=t.cards.findIndex(n=>n.__id===e);if(a>=0)return{p:t,i:a,x:t.cards[a]}}return null}_snap(){return JSON.stringify(this.S)}_change(e,{merge:t=null,canvas:a=!0,insp:n=!0}={}){let o=this._snap();if(e(),o!==this._snap()){let s=Date.now();t&&this._lastMerge===t&&s-this._lastAt<1500||(this._hist.push(o),this._hist.length>100&&this._hist.shift()),this._fut.length=0,this._lastMerge=t,this._lastAt=s}a&&this._canvas(),n&&this._inspect(),this._buttons()}_undo(){this._hist.length&&(this._fut.push(this._snap()),this.S=JSON.parse(this._hist.pop()),this._lastMerge=null,this._fix(),this.render())}_redo(){this._fut.length&&(this._hist.push(this._snap()),this.S=JSON.parse(this._fut.pop()),this._lastMerge=null,this._fix(),this.render())}_fix(){this._sel.kind==="card"&&!this._find(this._sel.id)&&(this._sel={kind:"popup"}),this._ced=null}_buttons(){this._undoB.disabled=!this._hist.length,this._redoB.disabled=!this._fut.length}render(){this._name.textContent=this.S.name||"Popup",this._viewSeg.replaceChildren(...Object.entries(re).map(([e,t])=>[e,t.icon,t.label]).map(([e,t,a])=>i("button",{type:"button","aria-pressed":String(this._view===e),"data-k":`iqs-view-${e}`,onclick:()=>{this._view=e,this._devW=null,this.render()}},[i("ha-icon",{icon:t}),i("span",{text:a})]))),this._canvas(),this._inspect(),this._buttons()}_width(){return le(this.S)}_device(){let e=re[this._view]||re.desk,t=Math.max(It,(this._dash&&this._dash.clientWidth||1e3)-48),a=Math.round(Math.min(t,this._devW||e.w));return{kind:this._view in re?this._view:"desk",w:a,h:e.h,preset:!this._devW,label:this._devW?`${a} px wide`:`${e.label} · ${a} × ${e.h}`,narrow:a<gi}}_frame(e,t,a){let n=i("div",{class:`iqs-screen${t.narrow?` iqs-screen--narrow iqs-screen--${a}`:""}`,"data-k":"iqs-screen"},[e]);n.style.minHeight=`${t.h}px`;let o=i("div",{class:"iqs-devlabel","data-k":"iqs-device-label"},[i("ha-icon",{icon:(re[t.kind]||re.desk).icon}),i("span",{text:t.label}),...t.preset?[]:[i("button",{type:"button",class:"iqs-devreset","data-k":"iqs-device-reset",text:`Back to ${(re[t.kind]||re.desk).label}`,onclick:()=>{this._devW=null,this._canvas()}})]]),s=i("div",{class:"iqs-fold","data-k":"iqs-fold","aria-hidden":"true"},[i("span",{text:"Bottom of the screen · below this the popup scrolls"})]);s.style.top=`${t.h}px`;let r=[n,s];(t.kind==="phone"||t.narrow)&&r.push(i("div",{class:"iqs-safe iqs-safe--top",title:"Status bar (safe area)","aria-hidden":"true"}),(()=>{let p=i("div",{class:"iqs-safe iqs-safe--bottom",title:"Home bar (safe area)","aria-hidden":"true"});return p.style.top=`${t.h-fi}px`,p})());let d=i("div",{class:"iqs-devgrip","data-k":"iqs-device-rz",role:"separator","aria-label":"Drag to try another screen width",title:"Drag to try another screen width"});r.push(d);let c=i("div",{class:`iqs-device iqs-device--${t.kind}${t.narrow?" iqs-device--narrow":""}`,"data-k":"iqs-device","data-w":String(t.w)},r);return c.style.width=`${t.w}px`,c.style.setProperty("--safe-top",`${Ui}px`),c.style.setProperty("--safe-bottom",`${fi}px`),d.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),d.setPointerCapture(p.pointerId);let g=p.clientX,x=t.w,f=Math.max(It,this._dash.clientWidth-48),q=i("div",{class:"iqs-prz-tip"});c.append(q);let u=x,w=b=>{u=Math.round(Math.max(It,Math.min(f,x+(b.clientX-g)*2))),c.style.width=`${u}px`,q.textContent=`${u} px${u<gi?" · phone layout":""}`},m=()=>{d.removeEventListener("pointermove",w),d.removeEventListener("pointerup",m),d.removeEventListener("pointercancel",m),q.remove(),u!==x&&(this._devW=u,this._canvas())};d.addEventListener("pointermove",w),d.addEventListener("pointerup",m),d.addEventListener("pointercancel",m)}),requestAnimationFrame(()=>{s.hidden=n.scrollHeight<=t.h+1}),i("div",{class:"iqs-devwrap"},[o,c])}_watchStage(){if(this._stageRO||!window.ResizeObserver||!this._dash)return;let e=this._dash.clientWidth;this._stageRO=new ResizeObserver(()=>{let t=this._dash.clientWidth;Math.abs(t-e)<8||(e=t,cancelAnimationFrame(this._stageRaf),this._stageRaf=requestAnimationFrame(()=>{this._dlg&&this._dlg.open&&this._panel&&this._canvas()}))}),this._stageRO.observe(this._dash)}_sizeHandles(e){let t=this.S,a=(n,o)=>{let s=i("div",{class:`iqs-prz iqs-prz-${n}`,"data-k":`iqs-popup-rz-${n}`,title:o,role:"separator","aria-label":o});return s.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),s.setPointerCapture(r.pointerId);let d=e.getBoundingClientRect(),c=r.clientX,p=r.clientY,g=le(t)||Math.round(d.width-32),x=Number.isInteger(t.height)?t.height:Math.round(d.height),f=i("div",{class:"iqs-prz-tip"});e.append(f);let q=w=>{let m=n==="s"?null:Math.max(Se,Math.min(ze,Math.round((g+(w.clientX-c)*2)/10)*10)),b=n==="e"?null:Math.max(se,Math.min(ge,Math.round((x+(w.clientY-p))/10)*10));m&&(e.style.width=`${m+32}px`,this._dragW=m),b&&(e.classList.add("iqs-cvpanel--fixed"),e.style.height=`${b}px`,this._dragH=b),f.textContent=`${m||g} × ${b||(Number.isInteger(t.height)?t.height:"auto")}`},u=()=>{s.removeEventListener("pointermove",q),s.removeEventListener("pointerup",u),s.removeEventListener("pointercancel",u),f.remove();let w=this._dragW,m=this._dragH;this._dragW=this._dragH=null,(w||m)&&this._change(()=>{w&&(t.width=w),m&&(t.height=m),t.size==="full"&&delete t.size},{merge:"psize"})};s.addEventListener("pointermove",q),s.addEventListener("pointerup",u),s.addEventListener("pointercancel",u)}),s};e.append(a("e","Drag to change the width"),a("s","Drag to change the height"),a("se","Drag to change the size"))}_canvas(){let e=this.S,t=ve(e),a=window.MaisonPopup,n=this._pages(),o=this._cur(),s=this._multi();this._name.textContent=e.name||"Popup";let r=i("div",{class:"mpop__panel iqp-inline__panel iqs-cvpanel","data-k":"iqs-popup"});Ct(t)?r.dataset.look="iniq":r.classList.add("iqs-cvpanel--ha");let d=this._device(),c=this._narrow=d.narrow,p=e.mobile_position||"bottom",g=this._width();if(c)r.style.width=`${p==="center"?d.w-24:d.w}px`,r.dataset.mpos=p,p==="full"&&(r.style.height=`${d.h}px`,r.classList.add("iqs-cvpanel--fixed"));else{r.style.width=`${Math.min(g?g+32:d.w-32,d.w-32)}px`;let b=g?Number.isInteger(e.height)?e.height:null:d.h-32;b&&(r.style.height=`${Math.min(b,Math.max(se,d.h-32))}px`,r.classList.add("iqs-cvpanel--fixed"))}let x=a?a.chrome(Et(t),{name:e.name||"Popup",design:!0}):{},f=[x.hero,x.head,x.info].filter(Boolean);x.hero&&r.classList.add("has-hero"),f.forEach(b=>{b.dataset.k=b.dataset.k||"iqs-header",this._sel.kind==="header"&&(b.dataset.hsel=""),b.addEventListener("click",h=>{h.stopPropagation(),this._sel={kind:"header"},this.render(),this._sheetOpen("header")}),r.append(b)}),x.head&&(x.head.setAttribute("role","button"),x.head.tabIndex=0,x.head.setAttribute("aria-label","Header: picture, title and values"),x.head.dataset.k="iqs-header"),$t(r,t);let q=i("div",{class:"mpop__body"}),u=i("div",{class:"iqp-body","data-layout":s?e.layout:"single"}),w=i("section",{class:"iqp-page","data-page":o.id}),m=i("div",{class:"iqp-grid","data-k":"iqs-grid","aria-label":`Cards of ${o.label||"the popup"}`});if(w.append(m),o.look&&Ee(w,o.look),s&&window.MaisonTabs){let b=n.map(v=>v.id),h=window.MaisonTabs.create({id:"iqs",style:"bare",align:"start",editing:!0,active:o.id,look:{shape:"pill",active:"filled",distribute:"content"},tabs:n.map((v,k)=>({id:v.id,label:v.label||`${e.layout==="tabs"?"Tab":"Page"} ${k+1}`,...e.layout==="tabs"&&v.icon?{icon:v.icon}:{},...v.badge&&e.layout==="tabs"?{badgeCount:Ke(v)}:{}})),panes:{[o.id]:w},onSelect:(v,k)=>{k&&k.source==="api"||this._tabDragged||(this._page=b.indexOf(v),this._sel={kind:"tab"},this.render())}});h.dataset.k="iqs-tabs",h.querySelectorAll('[role="tab"]').forEach((v,k)=>{v.dataset.k="iqs-tab",v.dataset.i=k,this._sel.kind==="tab"&&k===this._page&&v.classList.add("iqs-tsel"),v.addEventListener("dblclick",()=>this._rename(v,k)),v.addEventListener("click",()=>{!this._tabDragged&&k===this._page&&this._sel.kind!=="tab"&&(this._sel={kind:"tab"},this.render(),this._mobile("set"))})});let y=h.querySelector(".mtabs__bar");y&&e.layout==="tabs"&&e.tabs_look&&Ee(y,e.tabs_look);let _=i("div",{class:"iqs-trow"});if(y&&(y.replaceWith(_),_.append(y)),y&&n.length<12&&_.append(i("button",{type:"button",class:"mtabs__tab iqs-tadd","data-k":"iqs-tab-add",title:`Add a ${this._word()}`,onclick:v=>{v.stopPropagation(),this._addTab()}},[i("ha-icon",{icon:"mdi:plus"}),i("span",{text:e.layout==="tabs"?"Tab":"Page"})])),u.append(h),y){y.addEventListener("wheel",k=>{Math.abs(k.deltaY)>Math.abs(k.deltaX)&&y.scrollWidth>y.clientWidth&&(k.preventDefault(),y.scrollLeft+=k.deltaY)},{passive:!1});let v=()=>{let k=y.scrollLeft>2,$=y.scrollLeft+y.clientWidth<y.scrollWidth-2;k||$?_.dataset.over=`${k?"l":""}${$?"r":""}`:delete _.dataset.over};y.addEventListener("scroll",v,{passive:!0}),new ResizeObserver(v).observe(y),requestAnimationFrame(()=>{let k=y.querySelectorAll('[role="tab"]')[this._page];if(k){let $=k.getBoundingClientRect().left-y.getBoundingClientRect().left+y.scrollLeft;y.scrollLeft=Math.max(0,$-(y.clientWidth-k.offsetWidth)/2)}})}}else u.append(w);q.append(u),r.append(q),this._grid=m,this._fillGrid(!1),c||this._sizeHandles(r),this._dash.replaceChildren(this._frame(r,d,p)),this._panel=r,this._watchStage()}_fillGrid(e=!0){let t=this._grid;if(!t)return;let a=e?new Map([...t.querySelectorAll(".iqs-cvitem")].map(d=>[d.dataset.id,d.getBoundingClientRect()])):null,n=this._cur(),o=this._word(),s=n.cards.map(d=>this._cell(d));n.cards.length||s.push(i("div",{class:"iqs-cvempty","data-k":"iqs-empty"},i("div",{},[i("b",{text:o==="popup"?"This popup is empty":`This ${o} is empty`}),document.createTextNode("Add widgets and cards to it."),i("div",{class:"iqs-emptyacts"},[i("button",{type:"button",class:"iqs-btn iqs-pri","data-k":"iqs-empty-add",onclick:()=>this._addOpen(this._page)},[i("ha-icon",{icon:"mdi:plus"}),i("span",{text:"Add widget"})]),...this._pages().every(d=>!d.cards.length)?[i("button",{type:"button",class:"iqs-btn","data-k":"iqs-start-design",onclick:()=>this._designOpen()},[i("ha-icon",{icon:"mdi:palette-swatch-outline"}),i("span",{text:"Start from a popup design"})])]:[]])]))),t.replaceChildren(...s);let r=new Set(this._pages().flatMap(d=>d.cards.map(c=>c.__id)));[...this._cells.keys()].forEach(d=>{r.has(d)||this._cells.delete(d)}),a&&s.forEach(d=>{let c=a.get(d.dataset.id);if(!c||this._drag&&this._drag.id===d.dataset.id)return;let p=d.getBoundingClientRect(),g=c.left-p.left,x=c.top-p.top;(g||x)&&d.animate([{transform:`translate(${g}px,${x}px)`},{transform:"none"}],{duration:180,easing:"cubic-bezier(.2,.8,.2,1)"})})}_rowsOf(e){let t=e.card&&e.card.type==="custom:iniqdash-widget"&&e.card.standard&&e.card.standard.type;return e.rows||(e.widget?Z[e.widget.type]||4:t?e.card.rows||Z[t]||4:0)}_cell(e){let t=B(e.card||{widget:e.widget}),a=this._cells.get(e.__id);if(!a||a.sig!==t){let r=i("div",{class:"iqp-item iqs-cvitem","data-id":e.__id,"data-k":"iqs-card"});a={cell:r,sig:t,card:null},this._cells.set(e.__id,a),e.widget?this._legacy(r,e.widget):Ae().then(c=>{let p=c.createCardElement(e.card);p.hass=this._hass,p.inert=!0,r.dataset.rows&&p.setAttribute("data-fill",""),p.addEventListener("ll-rebuild",g=>{g.stopPropagation(),this._cells.get(e.__id)===a&&(a.sig=null,this._fillGrid(!1))},{once:!0}),r.prepend(p),a.card=p}).catch(c=>r.prepend(i("p",{class:"iq-error",text:`IniqDash: ${c.message||c}`})));let d=nt(e,this._hass);r.setAttribute("aria-label",`${d.title}: ${d.sub}`),r.append(i("div",{class:"iqs-ov"},[i("div",{class:"iqs-shield",tabindex:"0",role:"button","aria-label":`${d.title} — select to edit`}),i("div",{class:"iqs-tb","data-k":"iqs-card-tools"},[i("button",{type:"button",title:"Settings","aria-label":"Settings","data-a":"set","data-k":"iqs-card-settings"},i("ha-icon",{icon:"mdi:cog-outline"})),i("button",{type:"button",title:"Duplicate","aria-label":"Duplicate","data-a":"dup","data-k":"iqs-card-dup"},i("ha-icon",{icon:"mdi:content-copy"})),i("button",{type:"button",title:"Remove","aria-label":"Remove","data-a":"del","data-k":"iqs-card-del"},i("ha-icon",{icon:"mdi:delete-outline"}))]),i("span",{class:"iqs-rz iqs-rz-e","data-rz":"e","data-k":"iqs-rz-e"}),i("span",{class:"iqs-rz iqs-rz-s","data-rz":"s","data-k":"iqs-rz-s"}),i("span",{class:"iqs-rz iqs-rz-se","data-rz":"se","data-k":"iqs-rz-se"}),i("span",{class:"iqs-szl"})])),r.querySelector(".iqs-shield").addEventListener("focus",()=>{!this._drag&&!(this._sel.kind==="card"&&this._sel.id===e.__id)&&(this._sel={kind:"card",id:e.__id},this._marks(),this._inspect())}),r.querySelector(".iqs-tb").addEventListener("click",c=>{let p=c.target.closest("[data-a]");p&&(c.stopPropagation(),this._act(p.dataset.a,e.__id))})}let n=a.cell,o=V.includes(e.columns)?e.columns:12,s=this._rowsOf(e);return n.dataset.span=o,n.style.setProperty("--iqp-span",o),s?(n.dataset.rows=s,n.style.setProperty("--iqp-rows",s),a.card&&a.card.setAttribute("data-fill","")):(delete n.dataset.rows,n.style.removeProperty("--iqp-rows"),a.card&&a.card.removeAttribute("data-fill")),n.classList.toggle("iqs-sel",this._sel.kind==="card"&&this._sel.id===e.__id),n.classList.toggle("iqs-ph",!!this._drag&&this._drag.id===e.__id&&(this._drag.mode==="card"||this._drag.mode==="new")),n}_reveal(e){requestAnimationFrame(()=>{let t=this._cells.get(e);t&&t.cell.isConnected&&t.cell.scrollIntoView({block:"nearest",behavior:"smooth"})})}_marks(){this._grid&&this._grid.querySelectorAll(".iqs-cvitem").forEach(e=>e.classList.toggle("iqs-sel",this._sel.kind==="card"&&this._sel.id===e.dataset.id))}_legacy(e,t){e.classList.add("iqp-std"),e.dataset.widget=t.type,W().then(a=>{let{type:n,...o}=t;if(a.unlinked(n,o)){e.prepend(i("div",{class:"iqs-cvempty"},i("div",{},[i("b",{text:`IniqDash ${a.name(n)}`}),document.createTextNode("Choose its entity in the settings")])));return}let s=i("div",{class:"iqp-std__w"});s.append(a.build(n,o)),e.prepend(s)}).catch(a=>e.prepend(i("p",{class:"iq-error",text:`IniqDash: ${a.message||a}`})))}_act(e,t){let a=this._find(t);if(a){if(e==="set"){this._sel={kind:"card",id:t},this._marks(),this._inspect(),this._mobile("set");let n=this._insp.querySelector('[data-k="iqs-card-editor"]');n&&n.scrollIntoView({block:"start",behavior:"smooth"});return}e==="dup"&&this._change(()=>{if(a.p.cards.length>=40)return;let n={...structuredClone(a.x),__id:rt()};a.p.cards.splice(a.i+1,0,n),this._sel={kind:"card",id:n.__id}}),e==="del"&&(this._change(()=>{a.p.cards.splice(a.i,1),this._sel={kind:"popup"},this._ced=null}),this._dlg.focus())}}_addTab(){this._change(()=>{let e=this.S.layout==="tabs"?"Tab":"Page";this.S.pages.push({id:Mt(),label:`${e} ${this.S.pages.length+1}`,cards:[]}),this._page=this.S.pages.length-1,this._sel={kind:"tab"}})}_rename(e,t){let a=e.querySelector(".mtabs__label");if(!a||e.querySelector("input"))return;let n=i("input",{"aria-label":`Name of this ${this._word()}`,"data-k":"iqs-tab-rename"});n.value=a.textContent,a.replaceWith(n),n.focus(),n.select(),["pointerdown","click","keydown"].forEach(r=>n.addEventListener(r,d=>d.stopPropagation()));let o=!1,s=r=>{if(o)return;o=!0;let d=n.value.trim().slice(0,40);r&&d&&d!==this.S.pages[t].label?this._change(()=>{this.S.pages[t].label=d}):this._canvas()};n.addEventListener("keydown",r=>{r.key==="Enter"&&(r.preventDefault(),s(!0)),r.key==="Escape"&&(r.preventDefault(),s(!1))}),n.addEventListener("blur",()=>s(!0))}_add(e,t=null,a=null){a!==null&&a!==this._page&&(this._page=a,this._sel={kind:"popup"},this.render());let n=this._cur();if(n.cards.length>=40)return alert("A tab holds up to 40 cards."),null;let o={...e,__id:rt()};return this._change(()=>{n.cards.splice(t===null?n.cards.length:t,0,o),this._sel={kind:"card",id:o.__id},this._ced=null}),this._reveal(o.__id),o}_down(e){if(e.button!==0||this._drag)return;let t=e.target;if(t.closest(".iqs-tb")||t.closest("input,textarea,select"))return;let a=t.closest(".iqs-rz"),n=t.closest(".iqs-cvitem"),o=t.closest(".iqs-pitem"),s=t.closest('.iqs-cvpanel [role="tab"]'),r={x:e.clientX,y:e.clientY,before:this._snap()};if(a&&n){let d=this._find(n.dataset.id),c=this._grid.getBoundingClientRect(),p=n.getBoundingClientRect();this._drag={...r,mode:"rz",dir:a.dataset.rz,id:n.dataset.id,cols:d.x.columns||12,rows:d.x.rows||Math.max(1,Math.round((p.height+12)/at)),colW:(c.width-11*Ne)/12,cell:n},n.classList.add("iqs-rs"),e.preventDefault()}else if(n)this._drag={...r,mode:"card?",id:n.dataset.id,cell:n},e.preventDefault();else if(o&&o.__item)this._drag={...r,mode:"new?",item:o.__item,el:o},e.preventDefault();else if(s&&!s.querySelector("input"))this._drag={...r,mode:"tab?",i:Number(s.dataset.i)};else return;window.addEventListener("pointermove",this._mv),window.addEventListener("pointerup",this._upH),window.addEventListener("pointercancel",this._upH)}_float(e,t){let a=i("div",{class:"iqs-float","data-k":"iqs-float"},[i("ha-icon",{icon:e}),i("span",{text:t})]);return this._dlg.append(a),a}_tabAt(e,t){let a=this._root.elementFromPoint(e,t);return a&&a.closest&&a.closest('.iqs-cvpanel [role="tab"]')}_insertAt(e,t,a){let n=this._grid;if(!n)return null;let o=n.getBoundingClientRect();if(e<o.left-40||e>o.right+40||t<o.top-40||t>o.bottom+80)return null;let s=this._cur().cards,r=s.length,d=1/0;return n.querySelectorAll(".iqs-cvitem").forEach(c=>{if(c.dataset.id===a)return;let p=c.getBoundingClientRect(),g=p.left+p.width/2,x=p.top+p.height/2,f=Math.hypot((e-g)/2,t-x);if(f<d){d=f;let q=s.findIndex(u=>u.__id===c.dataset.id);r=t<p.top+p.height*.25||t<p.bottom&&e<g?q:q+1}}),r}_move(e){let t=this._drag;if(!t)return;let a=Math.hypot(e.clientX-t.x,e.clientY-t.y)>5;if(t.mode==="rz"){let n=this._find(t.id);if(!n)return;let o=e.clientX-t.x,s=e.clientY-t.y;if(t.dir!=="s"){let d=t.cols+o/(t.colW+Ne);n.x.columns=V.reduce((c,p)=>Math.abs(p-d)<Math.abs(c-d)?p:c,12)}t.dir!=="e"&&(n.x.rows=Math.max(1,Math.min(24,Math.round(t.rows+s/at)))),this._fillGrid(!1);let r=this._cells.get(t.id);r&&(r.cell.classList.add("iqs-rs"),r.cell.querySelector(".iqs-szl").textContent=`${mi[n.x.columns||12]} · ${n.x.rows?`${n.x.rows} rows`:"auto"}`);return}if(t.mode==="card?"&&a){let n=this._find(t.id);if(!n){this._drag=null;return}let o=nt(n.x,this._hass);t.mode="card",t.f=this._float(o.icon,o.title),this._sel={kind:"card",id:t.id},this._grid.classList.add("iqs-guides"),this._fillGrid(!1)}if(t.mode==="new?"&&a&&(t.mode="new",t.f=this._float(t.item.icon,t.item.name),this._grid&&this._grid.classList.add("iqs-guides")),t.mode==="tab?"&&a&&(t.mode="tab"),t.f&&(t.f.style.left=`${e.clientX+12}px`,t.f.style.top=`${e.clientY+8}px`),t.mode==="card"){this._root.querySelectorAll('[role="tab"].iqs-drop').forEach(d=>d.classList.remove("iqs-drop"));let n=this._tabAt(e.clientX,e.clientY);if(n&&Number(n.dataset.i)!==this._page){n.classList.add("iqs-drop"),t.toTab=Number(n.dataset.i);return}t.toTab=null;let o=this._cur().cards,s=o.findIndex(d=>d.__id===t.id),r=this._insertAt(e.clientX,e.clientY,t.id);if(r!==null&&s!==-1){let d=r>s?r-1:r;if(d!==s){let[c]=o.splice(s,1);o.splice(d,0,c),this._fillGrid()}}}if(t.mode==="new"){let n=this._cur().cards,o=this._insertAt(e.clientX,e.clientY,t.id);if(o===null){if(t.id){let d=n.findIndex(c=>c.__id===t.id);d>=0&&n.splice(d,1),t.id=null,this._fillGrid()}return}if(!t.id){if(n.length>=40)return;let d={...t.item.entry(),__id:rt()};t.id=d.__id,n.splice(o,0,d),this._fillGrid();return}let s=n.findIndex(d=>d.__id===t.id),r=o>s?o-1:o;if(r!==s){let[d]=n.splice(s,1);n.splice(r,0,d),this._fillGrid()}}if(t.mode==="tab"){let n=this._tabAt(e.clientX,e.clientY);if(n&&Number(n.dataset.i)!==t.i){let o=Number(n.dataset.i),s=this.S.pages,[r]=s.splice(t.i,1);s.splice(o,0,r),this._page===t.i&&(this._page=o),t.i=o,this._canvas()}}}_up(){let e=this._drag;if(this._drag=null,window.removeEventListener("pointermove",this._mv),window.removeEventListener("pointerup",this._upH),window.removeEventListener("pointercancel",this._upH),!e)return;e.f&&e.f.remove(),this._root.querySelectorAll('[role="tab"].iqs-drop').forEach(a=>a.classList.remove("iqs-drop")),this._grid&&this._grid.classList.remove("iqs-guides");let t=()=>{e.before!==this._snap()&&(this._hist.push(e.before),this._fut.length=0,this._lastMerge=null),this.render()};if(e.mode==="rz"){e.cell.classList.remove("iqs-rs"),t();return}if(e.mode==="card?"){this._sel={kind:"card",id:e.id},this._marks(),this._inspect();let a=e.cell.querySelector(".iqs-shield");a&&a.focus({preventScroll:!0});return}if(e.mode==="card"){if(e.toTab!==null&&e.toTab!==void 0){let a=this._find(e.id),n=this.S.pages[e.toTab];a&&n.cards.length<40&&(a.p.cards.splice(a.i,1),n.cards.push(a.x),this._page=e.toTab)}t();return}if(e.mode==="new?"){this._add(e.item.entry()),this.render();return}if(e.mode==="new"){e.id&&(this._sel={kind:"card",id:e.id},this._ced=null),t();return}e.mode==="tab"&&(this._tabDragged=!0,setTimeout(()=>{this._tabDragged=!1},0),t())}_key(e){if(this._modal&&!this._modal.sheet)return;let t=e.composedPath().some(s=>s.localName&&/^(input|textarea|select)$/.test(s.localName))||e.composedPath().some(s=>s===this._insp||this._modal&&s===this._modal.el);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&!t){e.preventDefault(),e.shiftKey?this._redo():this._undo();return}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="y"&&!t){e.preventDefault(),this._redo();return}if(t||this._sel.kind!=="card")return;let a=this._find(this._sel.id);if(!a)return;if(e.key==="Delete"||e.key==="Backspace"){e.preventDefault(),this._act("del",a.x.__id);return}if(!/^Arrow(Left|Right|Up|Down)$/.test(e.key))return;e.preventDefault();let n=a.x.__id;this._change(()=>{if(e.shiftKey){let s=V.slice().reverse(),r=s.indexOf(a.x.columns||12);e.key==="ArrowRight"&&(a.x.columns=s[Math.min(s.length-1,r+1)]),e.key==="ArrowLeft"&&(a.x.columns=s[Math.max(0,r-1)]);let d=a.x.rows||this._rowsOf(a.x)||Math.max(1,Math.round((this._cells.get(n).cell.getBoundingClientRect().height+12)/at));e.key==="ArrowDown"&&(a.x.rows=Math.min(24,d+1)),e.key==="ArrowUp"&&(a.x.rows=Math.max(1,d-1))}else{let s=/Left|Up/.test(e.key)?Math.max(0,a.i-1):Math.min(a.p.cards.length-1,a.i+1);a.p.cards.splice(a.i,1),a.p.cards.splice(s,0,a.x)}},{insp:!1}),this._inspect();let o=this._cells.get(n);o&&o.cell.querySelector(".iqs-shield").focus({preventScroll:!0})}_picker(){let e=Object.keys(this._hass&&this._hass.states||{}).sort(),t=new Set(this._pages().flatMap(o=>Ke(o))),a=o=>e.filter(s=>!o||o.includes(s.split(".")[0])),n=o=>{for(let s of o||[null]){let r=a(s?[s]:null),d=r.find(c=>!t.has(c))||r[0];if(d)return d}return e[0]};return{one:n,many:(o,s)=>{let r=a(o);return(r.length?r:e).slice(0,s)},numeric:()=>e.find(o=>o.startsWith("sensor.")&&this._hass.states[o].attributes.unit_of_measurement&&!Number.isNaN(Number(this._hass.states[o].state)))||n(["sensor"])}}_items(){let e=this._std,t=[];if(e){let n=e.types();[...bi.filter(s=>n.includes(s)),...n.filter(s=>!bi.includes(s)).sort((s,r)=>e.name(s).localeCompare(e.name(r)))].forEach(s=>{let r=e.info(s);t.push({tab:"simple",cat:r.group||"Other",key:`s:${s}`,name:r.label,desc:r.description||"",find:`${r.label} ${r.group} ${r.description} ${s}`,draw:d=>{let c=document.createElement("iniqdash-widget");c.demo=!0,c.inert=!0,c.setConfig({type:"custom:iniqdash-widget",standard:be(s)}),c.hass=this._hass,d.append(c)},entry:()=>{let d=be(s);if(e.links(s)==="one"){let c=e.domains(s);if(c&&c.length){let p=this._picker().one(c);p&&c.includes(p.split(".")[0])&&(d.entity=p)}}return{columns:Gi.has(s)?12:6,card:{type:"custom:iniqdash-widget",standard:d}}}})})}return(st?st.list().slice().sort((n,o)=>String(o.updated||"").localeCompare(String(n.updated||""))):[]).forEach(n=>{let o=n.definition.meta&&n.definition.meta.name||"Untitled";t.push({tab:"animated",cat:"Your designs",key:`w:${n.id}`,name:o,desc:"Your own design",find:`${o} your design`,draw:s=>{let r=document.createElement("iniqdash-widget");r.inert=!0,r.setConfig({type:"custom:iniqdash-widget",widget:n.id}),r.hass=this._hass,s.append(r)},entry:()=>({columns:6,card:{type:"custom:iniqdash-widget",widget:n.id}})})}),G.forEach(n=>{let o=ne(n),s=o.category?Tt(o.category):"Examples";t.push({tab:"animated",cat:s,key:`d:${n}`,name:o.name,desc:`Example · ${s}`,find:`${o.name} ${o.category} example`,draw:r=>{let d=document.createElement("iniqdash-widget");d.inert=!0,d.setConfig({type:"custom:iniqdash-widget",design:n}),d.hass=this._hass,r.append(d)},entry:()=>({columns:6,card:{type:"custom:iniqdash-widget",design:n}})})}),Xi.forEach(n=>t.push({tab:"ha",cat:"Cards",key:`h:${n.t}`,name:n.name,desc:`Home Assistant's ${n.name.toLowerCase()} card`,find:`${n.name} ${n.t} home assistant card`,draw:o=>Ae().then(s=>{let r=n.make(this._picker()),d=()=>{let c=s.createCardElement(r);return c.hass=this._hass,c.inert=!0,c.classList.add("iqs-pv-ha"),c.addEventListener("ll-rebuild",p=>{p.stopPropagation(),c.replaceWith(d())},{once:!0}),c};o.append(d())}),entry:()=>({columns:n.cols,card:n.make(this._picker())})})),t.push({tab:"ha",cat:"Cards",key:"h:*",name:"Any other card…",desc:"Every card Home Assistant has, and the custom cards you installed",icon:"mdi:card-plus-outline",find:"other card any home assistant thermostat picture map custom",iconOnly:!0,any:!0}),t}_closeModal(){if(!this._modal)return;this._io&&(this._io.disconnect(),this._io=null);let e=this._modal;this._modal=null,e.el.remove(),e.sheet&&this._sel.kind==="header"&&(this._sel={kind:"popup"},this._canvas(),this._inspect()),e.back&&e.back.isConnected&&e.back.focus({preventScroll:!0})}_modalShell(e,t){this._closeModal();let a=i("div",{class:"iqs-modal","data-k":"iqs-modal"},e);return a.addEventListener("pointerdown",n=>{n.target===a&&this._closeModal()}),this._dlg.append(a),this._modal={el:a,back:t},this._modal}_addOpen(e=null){let t=this._root.activeElement,a=[["simple","mdi:view-dashboard-variant-outline","Simple widgets"],["animated","mdi:animation-play-outline","Animated widgets"],["ha","mdi:home-assistant","Home Assistant cards"]],n={tab:this._addTabSel||"simple",cat:"all",target:e===null?this._page:e},o=i("input",{class:"iqs-q",type:"search",placeholder:"Search all widgets and cards","aria-label":"Search all widgets and cards","data-k":"iqs-search"}),s=i("div",{class:"iqs-mtabs",role:"tablist","aria-label":"Kinds"}),r=i("nav",{class:"iqs-cats","aria-label":"Categories","data-k":"iqs-cats"}),d=i("div",{class:"iqs-mlist","data-k":"iqs-palette"}),c=i("input",{type:"checkbox","data-k":"iqs-add-again"}),p=i("span",{class:"iqs-done",role:"status","data-k":"iqs-add-done"}),g=i("div",{class:"iqs-to","data-k":"iqs-add-to"}),x=i("button",{type:"button",class:"iqs-ib","aria-label":"Close",title:"Close (Esc)","data-k":"iqs-add-close",onclick:()=>this._closeModal()},i("ha-icon",{icon:"mdi:close"})),f=i("div",{class:"iqs-mbox",role:"dialog","aria-modal":"true","aria-label":"Add a widget","data-k":"iqs-add"},[i("div",{class:"iqs-mh"},[i("div",{class:"iqs-mt"},[i("h2",{text:"Add a widget"}),i("p",{text:"Click one to add it. It gets one of your devices; change it in its settings."})]),o,x]),s,i("div",{class:"iqs-mbody"},[r,d]),i("div",{class:"iqs-mf"},[g,i("span",{class:"iqs-sp"}),p,i("label",{class:"iqs-again"},[c,i("span",{text:"Keep open to add more"})])])]),q=_=>{let v=i("div",{class:`iqs-mini${_.iconOnly?" iqs-mini--icon":""}`,"aria-hidden":"true"},_.iconOnly?i("ha-icon",{icon:_.icon}):[]);return _.iconOnly||(v.__draw=()=>_.draw(v),this._io.observe(v)),i("button",{type:"button",class:"iqs-mitem","data-k":"iqs-add-item","data-key":_.key,title:_.name,onclick:()=>h(_)},[v,i("span",{},[i("b",{text:_.name}),i("small",{text:_.desc})])])},u=_=>i("div",{class:"iqs-mgrid"},_.map(q)),w=_=>{let v=this._pages()[_];return v&&v.label||`${this._word()==="tab"?"Tab":"Page"} ${_+1}`},m=()=>{let _=this._pages();if(!this._multi()||_.length<2){g.replaceChildren(document.createTextNode(this._multi()?`Adding to "${w(0)}"`:"Adding to the popup"));return}g.replaceChildren(i("span",{text:`Add to which ${this._word()}?`}),..._.map((v,k)=>i("button",{type:"button",class:"iqs-chip","aria-pressed":String(k===n.target),"data-k":"iqs-add-target","data-i":k,onclick:()=>{n.target=k,m()}},document.createTextNode(w(k)))))},b=()=>{this._io&&this._io.disconnect(),this._io=new IntersectionObserver($=>$.forEach(C=>{if(C.isIntersecting){this._io.unobserve(C.target);try{C.target.__draw()}catch{}}}),{root:d,rootMargin:"300px"});let _=this._items(),v=o.value.trim().toLowerCase();s.replaceChildren(...a.map(([$,C,E])=>i("button",{type:"button",role:"tab","aria-selected":String(!v&&$===n.tab),"data-k":`iqs-add-tab-${$}`,onclick:()=>{n.tab=$,this._addTabSel=$,n.cat="all",o.value="",b()}},[i("ha-icon",{icon:C}),i("span",{text:E}),i("small",{text:String(_.filter(M=>M.tab===$).length)})])));let k=[];if(v){r.hidden=!0;let $=_.filter(C=>C.find.toLowerCase().includes(v));a.forEach(([C,,E])=>{let M=$.filter(I=>I.tab===C);M.length&&k.push(i("h3",{text:E}),u(M))}),$.length||k.push(i("p",{class:"iqs-pnone",text:`Nothing matches "${o.value.trim()}".`}))}else{r.hidden=!1;let $=_.filter(E=>E.tab===n.tab),C=[...new Set($.map(E=>E.cat))];n.tab==="simple"&&C.sort((E,M)=>(E==="Other")-(M==="Other")||E.localeCompare(M)),C.includes(n.cat)||(n.cat="all"),r.replaceChildren(...[["all","All",$.length],...C.map(E=>[E,E,$.filter(M=>M.cat===E).length])].map(([E,M,I])=>i("button",{type:"button","aria-pressed":String(E===n.cat),"data-k":"iqs-cat","data-cat":E,onclick:()=>{n.cat=E,b(),d.scrollTop=0}},[i("span",{text:M}),i("small",{text:String(I)})]))),n.cat==="all"&&C.length>1?C.forEach(E=>k.push(i("h3",{text:E}),u($.filter(M=>M.cat===E)))):$.length&&k.push(u(n.cat==="all"?$:$.filter(E=>E.cat===n.cat))),!this._std&&n.tab==="simple"?k.unshift(i("p",{class:"iqs-pnone",text:"Loading the widgets…"})):$.length||k.push(i("p",{class:"iqs-pnone",text:n.tab==="animated"?"No animated widgets yet. Make one in Widget Studio.":"Nothing here."}))}d.replaceChildren(...k),m()},h=_=>{let v=Math.min(n.target,this._pages().length-1);if(_.any){this._closeModal(),this._anyCard(v);return}this._add(_.entry(),null,v)&&(c.checked?(p.textContent=`${_.name} added to ${this._multi()?`"${w(v)}"`:"the popup"}`,clearTimeout(this._doneT),this._doneT=setTimeout(()=>{p.textContent=""},2600)):this._closeModal())};o.addEventListener("input",()=>b()),o.addEventListener("keydown",_=>{if(_.key==="Enter"){let v=d.querySelector(".iqs-mitem");v&&(_.preventDefault(),v.click())}});let y=this._modalShell(f,t);y.redraw=b,b(),requestAnimationFrame(()=>o.focus({preventScroll:!0}))}async _anyCard(e=null){if(!await this._hui()){alert("Home Assistant's card picker is not available here.");return}let t=document.createElement("hui-card-picker");t.hass=this._hass,t.lovelace=this._lovelace;let a=()=>n.remove();t.addEventListener("config-changed",o=>{o.stopPropagation();let s=o.detail&&o.detail.config;!s||!s.type||(a(),this._add({columns:12,card:s},null,e),this._mobile("set"))});let n=i("div",{class:"iqs-sheet","data-k":"iqs-any-card"},[i("div",{class:"iqs-sh"},[i("span",{text:"Choose a Home Assistant card"}),i("button",{type:"button",class:"iqs-ib","aria-label":"Close",onclick:a},i("ha-icon",{icon:"mdi:close"}))]),i("div",{class:"iqs-sb"},t)]);this._dlg.querySelector(".iqs-stage").append(n)}async _hui(){if(customElements.get("hui-card-element-editor")&&customElements.get("hui-card-picker"))return!0;try{(await Ae()).createCardElement({type:"vertical-stack",cards:[]}),await customElements.whenDefined("hui-vertical-stack-card"),await customElements.get("hui-vertical-stack-card").getConfigElement(),await Promise.race([Promise.all([customElements.whenDefined("hui-card-element-editor"),customElements.whenDefined("hui-card-picker")]),new Promise(t=>setTimeout(t,4e3))])}catch{}return!!(customElements.get("hui-card-element-editor")&&customElements.get("hui-card-picker"))}_form(e,t,a,n,o){let s=document.createElement("ha-form");return s.hass=this._hass,s.schema=e,s.data=t,s.computeLabel=r=>a[r.name]||r.name,o&&(s.dataset.k=o),s.addEventListener("value-changed",r=>{r.stopPropagation(),n(r.detail.value||{})}),this._forms.push(s),s}_inspect(){let e=this._insp,t=this._sel;this._forms=[];let a;t.kind==="card"&&this._find(t.id)?a=this._inspCard():t.kind==="tab"&&this._multi()?a=this._inspTab():(t.kind!=="header"&&(this._sel={kind:"popup"}),a=this._inspHome()),e.dataset.sel=this._sel.kind;let n=e.querySelector('[data-k="iqs-card-editor"]');e.replaceChildren(...a),n&&e.contains(n),this._modal&&this._modal.sheet&&this._sheetFill()}_inspHome(){let e=this._pages().reduce((o,s)=>o+s.cards.length,0),t=this.S,a=(o,s,r,d,c)=>i("button",{type:"button",class:"iqs-bigbtn","data-k":o,onclick:()=>this._sheetOpen(c)},[i("span",{class:"iqs-sw"},i("ha-icon",{icon:s})),i("span",{},[i("b",{text:r}),i("small",{text:d})]),i("ha-icon",{icon:"mdi:chevron-right"})]),n=Array.isArray(t.hero_info)?t.hero_info.length:0;return[Pt("mdi:card-multiple-outline",t.name||"Popup",`${e} card${e===1?"":"s"}${this._multi()?` · ${this._pages().length} ${this._word()}s`:""}`),i("p",{class:"iqs-home-t",text:"Click a card in the popup to edit it."}),a("iqs-home-popup","mdi:tune-variant","Popup settings","Name, layout, size, look and the dashboard button","popup"),a("iqs-home-header","mdi:page-layout-header","Header settings",`Picture, title and sensor values${n?` · ${n} shown`:""}`,"header"),i("button",{type:"button",class:"iqs-btn","data-k":"iqs-home-add",style:"width:100%;justify-content:center;margin-top:6px",onclick:()=>this._addOpen(this._page)},[i("ha-icon",{icon:"mdi:plus"}),i("span",{text:"Add widget"})])]}_sheetOpen(e){let t=this._root.activeElement,a=i("div",{class:"iqs-mlist iqs-sheet-body"}),n=e==="header"?"Header settings":"Popup settings",o=i("div",{class:"iqs-mbox iqs-mbox--sheet",role:"dialog","aria-modal":"true","aria-label":n,"data-k":`iqs-sheet-${e}`},[i("div",{class:"iqs-mh"},[i("div",{class:"iqs-mt"},[i("h2",{text:n}),i("p",{text:e==="header"?"The top of the popup: a picture, the title, and values from your sensors.":"How the popup looks and behaves. Changes show in the popup straight away."})]),i("button",{type:"button",class:"iqs-ib","aria-label":"Close",title:"Close (Esc)","data-k":"iqs-sheet-close",onclick:()=>this._closeModal()},i("ha-icon",{icon:"mdi:close"}))]),a,i("div",{class:"iqs-mf"},[i("span",{class:"iqs-sp"}),i("button",{type:"button",class:"iqs-btn iqs-pri","data-k":"iqs-sheet-done",onclick:()=>this._closeModal()},i("span",{text:"Done"}))])]),s=this._modalShell(o,t);s.el.classList.add("iqs-modal--sheet"),s.sheet=e,s.body=a,(this._sheetSect===void 0||this._sheetKind!==e)&&(this._sheetSect=e==="header"?"pic":"basics"),this._sheetKind=e,this._sheetFill(),requestAnimationFrame(()=>{let r=o.querySelector("summary");r&&r.focus({preventScroll:!0})})}_sheetFill(){let e=this._modal;if(!e||!e.sheet)return;let t=e.body.scrollTop;e.body.replaceChildren(...e.sheet==="header"?this._inspHeader():this._inspPopup()),e.body.scrollTop=t,this._behindPreview()}_behindPreview(){let e=this._modal;if(!e||!e.el)return;let t=e.el.querySelector(".iqs-behind-back");if(!t)return;let a=this.S,n=Number.isInteger(a.blur)?a.blur:0,o=Number.isInteger(a.dim)?a.dim:66;t.style.background=`rgba(4, 4, 6, ${o/100})`,t.style.backdropFilter=t.style.webkitBackdropFilter=n?`blur(${Math.max(1,Math.round(n/2))}px)`:"none"}_acc(e,t,a,n,o,s){let r=i("details",{class:"iqs-acc","data-k":s||`iqs-acc-${e}`},[i("summary",{},[i("span",{class:"iqs-sw"},i("ha-icon",{icon:t})),i("span",{class:"iqs-acc-t"},[i("b",{text:a}),i("small",{text:n})]),i("ha-icon",{class:"iqs-acc-chev",icon:"mdi:chevron-down"})]),i("div",{class:"iqs-acc-b"},o)]);return r.open=this._sheetSect===e,r.addEventListener("toggle",()=>{r.open?(this._sheetSect=e,r.parentElement&&r.parentElement.querySelectorAll(":scope > details.iqs-acc").forEach(d=>{d!==r&&(d.open=!1)})):this._sheetSect===e&&(this._sheetSect=null)}),r}_inspCard(){let e=this._find(this._sel.id),t=e.x,a=nt(t,this._hass),n=this._multi(),o=t.__id,s=(x,f)=>this._change(()=>x(this._find(o).x),{merge:f,insp:!1}),r=t.rows,d=i("output",{"data-k":"iqs-height",text:r?`${r} rows`:"Automatic"}),c=x=>{let f=this._cells.get(o),q=t.rows||this._rowsOf(t)||(f?Math.max(1,Math.round((f.cell.getBoundingClientRect().height+12)/at)):4);s(u=>{u.rows=Math.max(1,Math.min(24,q+x))}),this._inspect()},p=[Pt(a.icon,a.title,`${a.sub}${n?` · on "${e.p.label}"`:""}`),Y("Width",te(V.slice().reverse().map(x=>[x,mi[x],`Width: ${Bi[x]}`]),t.columns||12,x=>{s(f=>{f.columns=Number(x)}),this._inspect()},"iqs-width")),i("div",{class:"iqs-fld"},[i("span",{text:"Height"}),i("div",{class:"iqs-step"},[i("button",{type:"button","aria-label":"Lower","data-k":"iqs-lower",onclick:()=>c(-1)},document.createTextNode("−")),d,i("button",{type:"button","aria-label":"Taller","data-k":"iqs-taller",onclick:()=>c(1)},document.createTextNode("+")),...r?[i("button",{type:"button",class:"iqs-link","data-k":"iqs-auto-height",onclick:()=>{s(x=>{delete x.rows}),this._inspect()}},document.createTextNode("Automatic"))]:[]])])];if(n&&this._pages().length>1){let x=i("select",{"data-k":"iqs-move-to","aria-label":`Move to another ${this._word()}`});this._pages().forEach((f,q)=>{let u=i("option",{value:q,text:f.label||`${this._word()} ${q+1}`});f===e.p&&(u.selected=!0),x.append(u)}),x.addEventListener("change",()=>{let f=Number(x.value);this._change(()=>{let q=this._find(o);!q||this.S.pages[f].cards.length>=40||(q.p.cards.splice(q.i,1),this.S.pages[f].cards.push(q.x),this._page=f)}),this.render()}),p.push(Y(this.S.layout==="tabs"?"Tab":"Page",x))}p[0].append(i("span",{class:"iqs-ihead-acts"},[i("button",{type:"button",class:"iqs-ib","data-k":"iqs-dup",title:"Duplicate","aria-label":"Duplicate",onclick:()=>this._act("dup",o)},i("ha-icon",{icon:"mdi:content-copy"})),i("button",{type:"button",class:"iqs-ib iqs-danger","data-k":"iqs-del",title:"Remove","aria-label":"Remove",onclick:()=>this._act("del",o)},i("ha-icon",{icon:"mdi:delete-outline"}))])),p.splice(1,0,i("button",{type:"button",class:"iqs-link iqs-back-home","data-k":"iqs-back-popup",onclick:()=>{this._sel={kind:"popup"},this.render()}},[i("ha-icon",{icon:"mdi:arrow-left"}),document.createTextNode("All settings")]));let g=i("div",{class:"iqs-sect","data-k":"iqs-card-editor"},i("h3",{text:"Settings of this card"}));if(t.widget){let x=tt({hass:this._hass,widget:t.widget,rows:t.rows,top:!1,showRows:!1,onChange:(f,q,u)=>{this._change(()=>{let w=this._find(o).x;w.widget=f,q===void 0?delete w.rows:w.rows=q},{merge:`w:${o}`,insp:!!u})}});this._forms.push(...x.forms),g.append(x.el)}else{if(!this._ced||this._ced.id!==o){let x=document.createElement(customElements.get("hui-card-element-editor")?"hui-card-element-editor":"ha-yaml-editor");this._ced={id:o,el:x};let f=x.localName==="hui-card-element-editor";x.hass=this._hass,f?(x.lovelace=this._lovelace,x.value=t.card):x.defaultValue=t.card;let q=u=>{if(!u||typeof u!="object"||!u.type)return;this._change(()=>{let m=this._find(o);m&&(m.x.card=u)},{merge:`c:${o}`,insp:!1});let w=this._insp.querySelector(".iqs-ihead");if(w){let m=nt(this._find(o).x,this._hass);w.querySelector("b").textContent=m.title}};x.addEventListener("config-changed",u=>{u.stopPropagation(),q(u.detail&&u.detail.config)}),x.addEventListener("value-changed",u=>{u.stopPropagation(),f||q(u.detail&&u.detail.value)}),x.addEventListener("GUImode-changed",u=>u.stopPropagation()),f||this._hui().then(u=>{u&&this._ced&&this._ced.id===o&&this._sel.id===o&&(this._ced=null,this._inspect())})}g.append(this._ced.el)}return p.push(g),p}_inspTab(){let e=this._cur(),t=this._page,a=this._word(),n=a==="tab"?"Tab":"Page",o=this._pages(),s=i("input",{type:"text","data-k":"iqs-tab-name",maxlength:"40"});s.value=e.label||"",s.addEventListener("input",()=>{this._change(()=>{this.S.pages[t].label=s.value.slice(0,40)||void 0},{merge:`t:${t}`,insp:!1})});let r=[Pt(a==="tab"?"mdi:tab":"mdi:gesture-swipe-horizontal",`${n}: ${e.label||`${n} ${t+1}`}`,`${e.cards.length} card${e.cards.length===1?"":"s"}`),Y("Name",s)];a==="tab"&&(r.push(this._form([{name:"icon",selector:{icon:{}}}],{icon:e.icon||""},{icon:"Icon"},c=>this._change(()=>{this.S.pages[t].icon=c.icon||void 0},{merge:`ti:${t}`,insp:!1}),"iqs-tab-icon")),r.push(ot("Show how many of its devices are on",!!e.badge,c=>this._change(()=>{this.S.pages[t].badge=c||void 0},{insp:!1}),"iqs-tab-badge"))),r.push(i("div",{class:"iqs-sect","data-k":"iqs-tab-look"},[i("h3",{text:`Background of this ${a}`}),it({look:e.look,k:"iqs-tab-look-ed",onChange:c=>this._change(()=>{c?this.S.pages[t].look=c:delete this.S.pages[t].look},{merge:`tl:${t}`,insp:!1})})]));let d=c=>this._change(()=>{let p=this.S.pages,g=t+c;[p[t],p[g]]=[p[g],p[t]],this._page=g});return r.push(i("div",{class:"iqs-acts"},[i("button",{type:"button",class:"iqs-btn",disabled:t===0,"aria-label":"Move left",title:"Move left",onclick:()=>d(-1)},i("ha-icon",{icon:"mdi:arrow-left"})),i("button",{type:"button",class:"iqs-btn",disabled:t===o.length-1,"aria-label":"Move right",title:"Move right",onclick:()=>d(1)},i("ha-icon",{icon:"mdi:arrow-right"})),i("button",{type:"button",class:"iqs-btn iqs-danger","data-k":"iqs-tab-del",disabled:o.length<2,onclick:()=>{e.cards.length&&!confirm(`Remove "${e.label||n}" and its ${e.cards.length} card${e.cards.length===1?"":"s"}?`)||this._change(()=>{this.S.pages.splice(t,1),this._page=Math.max(0,t-1),this._sel={kind:"popup"}})}},[i("ha-icon",{icon:"mdi:delete-outline"}),i("span",{text:`Remove ${a}`})])])),r.push(i("p",{class:"iqs-tip",text:`Drag ${a}s to change their order. Double-click one to rename it. Drop a card on a ${a} to move it there.`})),r}_inspHeader(){let e=this.S,t=(u,w,m=!1)=>this._change(u,{merge:w,insp:m}),a=u=>u.split("/").pop().replace(/\.\w+$/,"").replace(/-/g," ").replace(/^./,w=>w.toUpperCase()),n=i("div",{class:"iqs-pics",role:"group","aria-label":"Picture","data-k":"iqs-pics"},[i("button",{type:"button","aria-pressed":String(!e.image),"data-v":"",title:"No picture",onclick:()=>t(()=>{delete e.image},null,!0)},document.createTextNode("None")),...J.map(u=>{let w=i("button",{type:"button","aria-pressed":String(e.image===u),"data-v":u,title:a(u),"aria-label":a(u),onclick:()=>t(()=>{e.image=u},null,!0)}),m=U(u);return m&&(w.style.backgroundImage=`url("${m.replace(/["\\]/g,"")}")`),w})]),o=i("input",{type:"text","data-k":"iqs-own-pic",placeholder:"/local/my-room.jpg or https://…"});o.value=e.image&&!J.includes(e.image)?e.image:"";let s=i("div",{class:"iqs-err",role:"alert"});o.addEventListener("change",()=>{let u=o.value.trim();if(s.textContent="",!!u){if(!U(u)){s.textContent="A picture in Home Assistant's www folder (/local/…) or an https:// address.";return}t(()=>{e.image=u},null,!0)}});let r=i("input",{type:"text","data-k":"iqs-subtitle",maxlength:"80"});r.value=e.subtitle||"",r.addEventListener("input",()=>t(()=>{e.subtitle=r.value||void 0},"sub"));let d=[i("div",{class:"iqs-fld"},[i("span",{text:"Picture"}),n]),Y("Or your own picture",o),s];e.image&&d.push(Y("Picture height",te([["small","Small"],["medium","Medium"],["large","Large"]],e.hero||"medium",u=>t(()=>{e.hero=u==="medium"?void 0:u},null,!0),"iqs-hero")));let c=[ot("Show the title",e.header!=="none",u=>t(()=>{e.header=u?void 0:"none"},null,!0),"iqs-show-title"),Y("Subtitle",r),ot("Back button",!!e.back_button,u=>t(()=>{e.back_button=u||void 0}),"iqs-back")],p=Array.isArray(e.hero_info)?e.hero_info:[],g=(u,w)=>t(()=>{e.hero_info=u.length?u:void 0},w?null:"hv",w),x=i("div",{"data-k":"iqs-values"},[i("p",{class:"iqs-tip",style:"margin-top:0",text:"Show live readings in the header: a temperature, the humidity, how many lights are on… Each one is a sensor or device you choose."})]);p.forEach((u,w)=>{let m=Array.isArray(u.count),b=this._form([{name:"kind",selector:{select:{mode:"dropdown",options:[{value:"entity",label:"An entity's state"},{value:"count",label:"How many are on"}]}}},m?{name:"count",selector:{entity:{multiple:!0}}}:{name:"entity",selector:{entity:{}}},{type:"grid",name:"",schema:[{name:"label",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{type:"grid",name:"",schema:[{name:"slot",selector:{select:{mode:"dropdown",options:Ce.map(h=>({value:h,label:{left:"Left",center:"Centre",right:"Right"}[h]}))}}},{name:"style",selector:{select:{mode:"dropdown",options:Xe.map(h=>({value:h,label:{card:"Card",emphasis:"Large",minimal:"Plain"}[h]}))}}}]}],{kind:m?"count":"entity",entity:u.entity||"",count:u.count||[],label:u.label||"",icon:u.icon||"",slot:u.slot||"left",style:u.style||"card"},{kind:"Shows",entity:"Entity",count:"Devices counted",label:"Label",icon:"Icon",slot:"Place",style:"Look"},h=>{let y=Pe({...h.kind==="count"?{count:(h.count||[]).slice(0,48)}:{entity:h.entity||""},label:h.label||void 0,icon:h.icon||void 0,slot:h.slot||"left",style:h.style||"card"}),_=[...p];_[w]=y,g(_.filter(v=>Array.isArray(v.count)?v.count.length:v.entity),h.kind==="count"!==m)});x.append(i("div",{class:"iqs-hv","data-k":"iqs-value"},[i("div",{class:"iqs-hh"},[i("span",{text:`Value ${w+1}`}),i("button",{type:"button",class:"iqs-ib","aria-label":"Remove",title:"Remove",onclick:()=>g(p.filter((h,y)=>y!==w),!0)},i("ha-icon",{icon:"mdi:delete-outline"}))]),b]))}),this._heroDraft?x.append(i("div",{class:"iqs-hv","data-k":"iqs-value-new"},this._form([{name:"entity",selector:{entity:{}}}],{entity:""},{entity:"Entity of the new value"},u=>{if(!u.entity)return;this._heroDraft=!1;let w=Ce[Math.min(2,p.length)];g([...p,{entity:u.entity,slot:w,style:w==="center"?"emphasis":"card"}],!0)}))):p.length<6&&x.append(i("button",{type:"button",class:"iqs-btn","data-k":"iqs-value-add",onclick:()=>{this._heroDraft=!0,this._inspect()}},[i("ha-icon",{icon:"mdi:plus"}),i("span",{text:"Add a value"})])),x.append(i("p",{class:"iqs-tip",text:`A value shows an entity's state — or how many of several devices are on (e.g. lights: "1/2").`}));let f=e.image?J.includes(e.image)?a(e.image):"Your own picture":"No picture",q=this._acc("vals","mdi:thermometer","Sensor values",p.length?`${p.length} shown in the header · up to 6`:"Temperature, humidity, lights on… in the header",[x],"iqs-acc-vals");return q.classList.add("iqs-acc--hl"),[this._acc("pic","mdi:image-outline","Picture",f,d,"iqs-acc-pic"),this._acc("title","mdi:format-title","Title",`${e.header==="none"?"Hidden":"Shown"}${e.subtitle?" · with subtitle":""}${e.back_button?" · Back button":""}`,c,"iqs-acc-title"),q]}_inspPopup(){let e=this.S,t=i("input",{type:"text","data-k":"iqs-popup-name",maxlength:"60"});t.value=e.name||"";let a=i("div",{class:"iqs-taken","data-k":"iqs-name-taken",role:"alert"}),n=()=>{let m=this._takenFill(a,t.value,n);return t.setAttribute("aria-invalid",String(m)),m};n(),t.addEventListener("input",()=>{this._change(()=>{e.name=t.value.slice(0,60)||void 0},{merge:"name",insp:!1}),n()});let o=m=>this._change(()=>{let b=m==="single"?void 0:m;if((b||"single")===(e.layout||"single"))return;e.layout=b;let h=b==="tabs"?"Tab":"Page";e.pages.forEach(y=>{/^(Page|Tab) \d+$/.test(y.label||"")&&(y.label=y.label.replace(/^\w+/,h))}),b&&e.pages.length<2&&e.pages.push({id:Mt(),label:`${h} 2`,cards:[]}),b||(this._page=0)}),s=(Number.isInteger(e.width)?"Custom size":{small:"Small",large:"Large",full:"Full"}[e.size]||"Medium")+(Number.isInteger(e.height)&&e.size!=="full"?`, ${e.height} px high`:""),r=[Y("Name",t),a,Y("Layout",te([["single","One page"],["tabs","Tabs"],["pages","Swipe"]],e.layout||"single",o,"iqs-layout")),Y("Size",te([["small","Small"],["medium","Medium"],["large","Large"],["full","Full"],["custom","Custom"]],Number.isInteger(e.width)?"custom":e.size||"medium",m=>this._change(()=>{if(m==="custom"){e.width=le(e)||1e3,e.size==="full"&&(e.size=void 0);return}delete e.width,m==="full"&&delete e.height,e.size=m==="medium"?void 0:m}),"iqs-size")),...Number.isInteger(e.width)?this._customSize(e):e.size==="full"?[]:this._heightFields(e),Y("On a phone",te([["bottom","Bottom"],["top","Top"],["center","Centred"],["full","Full screen"]],e.mobile_position||"bottom",m=>this._change(()=>{m==="bottom"?delete e.mobile_position:e.mobile_position=m}),"iqs-mpos")),i("p",{class:"iqs-tip",text:"Where the popup sits on a phone, always the full width of the screen. Tablets and computers use the size above."})],d=e.layout==="tabs"&&this._multi()?[this._acc("tabbar","mdi:tab","Tab bar background",e.tabs_look?"Your own look":"As the theme",[i("div",{"data-k":"iqs-tabbar-look"},it({look:e.tabs_look,k:"iqs-tabbar-look-ed",onChange:m=>this._change(()=>{m?e.tabs_look=m:delete e.tabs_look},{merge:"tbl",insp:!1})}))],"iqs-acc-tabbar")]:[],c=[ot("Show a button on the dashboard",e.show_button===!0,m=>this._change(()=>{e.show_button=m?!0:void 0},{insp:!1}),"iqs-show-button"),this._form([{type:"grid",name:"",schema:[{name:"icon",selector:{icon:{}}},{name:"entity",selector:{entity:{}}}]}],{icon:e.icon||"",entity:e.entity||""},{icon:"Button icon",entity:"Button shows (optional)"},m=>this._change(()=>{e.icon=m.icon||void 0,e.entity=m.entity||void 0},{merge:"btn",insp:!1}),"iqs-button"),i("p",{class:"iqs-tip",text:"Any widget or card can open this popup: choose it in that card's Tap setting. The button only shows while you edit the dashboard, unless you turn it on."})],p=[i("div",{class:"iqs-acts",style:"margin-top:4px"},[i("button",{type:"button",class:"iqs-btn","data-k":"iqs-import",onclick:()=>this._designOpen()},[i("ha-icon",{icon:"mdi:import"}),i("span",{text:"Import…"})]),i("button",{type:"button",class:"iqs-btn","data-k":"iqs-export",onclick:()=>this._export()},[i("ha-icon",{icon:"mdi:export"}),i("span",{text:"Export"})])]),i("p",{class:"iqs-tip",text:"Import replaces this popup with a ready-made design or a file (Undo brings yours back). Export saves it as a file."})],g=(m,b,h,y,_,v,k)=>{let $=i("input",{type:"range",min:String(h),max:String(y),step:String(_),"data-k":`${m}-range`,"aria-label":m});$.value=String(b);let C=i("input",{type:"number",min:String(h),max:String(y),step:String(_),"data-k":m});C.value=String(b);let E=M=>{M=Math.max(h,Math.min(y,Math.round(Number(M)||0))),$.value=C.value=String(M),this._change(()=>k(M),{merge:m,insp:!1}),this._behindPreview()};return $.addEventListener("input",()=>{C.value=$.value,E($.value)}),C.addEventListener("change",()=>E(C.value)),i("div",{class:"iqs-range"},[$,i("label",{class:"iqs-num"},[C,i("span",{text:v})])])},x=Number.isInteger(e.blur)?e.blur:0,f=Number.isInteger(e.dim)?e.dim:66,q=[i("div",{class:"iqs-behind-pv","data-k":"iqs-behind-pv","aria-hidden":"true"},[i("div",{class:"iqs-behind-dash"},[i("i"),i("i"),i("i"),i("i")]),i("div",{class:"iqs-behind-back"}),i("div",{class:"iqs-behind-pop"})]),Y("Blur",te([["0","None"],["4","Light"],["10","Medium"],["18","Strong"]],String([0,4,10,18].includes(x)?x:""),m=>{this._change(()=>{let b=Number(m);b?e.blur=b:delete e.blur}),this._behindPreview()},"iqs-blur")),g("iqs-blur-px",x,0,20,1,"px",m=>{m?e.blur=m:delete e.blur}),i("div",{class:"iqs-fld"},[i("span",{text:"Darkening"}),g("iqs-dim",f,0,90,5,"%",m=>{m===66?delete e.dim:e.dim=m})]),Y("Closes",te([["outside","Click outside or X"],["x","Only with X"]],e.outside_close===!1?"x":"outside",m=>this._change(()=>{m==="x"?e.outside_close=!1:delete e.outside_close}),"iqs-outside")),i("p",{class:"iqs-tip",text:"Escape on a keyboard and Back on a phone always close it too, so nobody gets stuck."})],u=`${x?`Blur ${x} px`:"No blur"} · ${f} % darker · ${e.outside_close===!1?"only X closes":"click outside closes"}`;return[this._acc("basics","mdi:shape-outline","Name, layout and size",`${{tabs:"Tabs",pages:"Swipe pages"}[e.layout]||"One page"} · ${s} · phone: ${{top:"top",center:"centred",full:"full screen"}[e.mobile_position]||"bottom"}`,r,"iqs-acc-basics"),this._acc("behind","mdi:blur","Behind the popup",u,q,"iqs-acc-behind"),...d,this._acc("button","mdi:gesture-tap-button","Button on the dashboard",e.show_button?"Always shown":"Only while editing",c,"iqs-acc-button"),this._acc("files","mdi:file-swap-outline","Designs and files","Import a design · Export",p,"iqs-acc-files"),...this._onDelete?[i("div",{class:"iqs-danger-zone"},[i("div",{class:"iqs-acts",style:"margin:0;padding:0;border:0"},[i("button",{type:"button",class:"iqs-btn iqs-danger","data-k":"iqs-delete",onclick:()=>this._delete()},[i("ha-icon",{icon:"mdi:trash-can-outline"}),i("span",{text:"Delete popup"})])])])]:[]]}_designOpen(){let e=this._root.activeElement,t=this._pages().every(f=>!f.cards.length),a=i("div",{class:"iqs-err",role:"alert","data-k":"iqs-import-err"}),n=(f,q)=>{a.textContent="";let u;try{u=JSON.parse(f)}catch(b){a.textContent=`Not valid JSON: ${b.message}`;return}if(!u||typeof u!="object"||Array.isArray(u)){a.textContent="Not a popup configuration.";return}if(u.type!==void 0&&u.type!=="custom:iniqdash-popup"){a.textContent=`This is a "${u.type}" card, not an IniqDash popup.`;return}q&&this._fillEntities(u);let w={...u,type:"custom:iniqdash-popup"};try{fe({...w})}catch(b){a.textContent=`Not imported: ${b.message}`;return}let m=window.IniqPopupStore;m&&m.freeName&&this._nameTaken(w.name)&&(w.name=m.freeName(w.name,this._popupId)),this._closeModal(),this._page=0,this._sel={kind:"popup"},this._ced=null,this._change(()=>{this.S=Nt(w)}),this.render()},o=i("input",{type:"file",accept:".json,application/json",hidden:!0,"data-k":"iqs-import-file"}),s=async f=>{if(f){if(f.size>1024*1024){a.textContent="This file is too large for a popup (over 1 MB).";return}n(await f.text())}};o.addEventListener("change",()=>s(o.files&&o.files[0]));let r=i("button",{type:"button",class:"iqs-ditem iqs-ditem--file","data-k":"iqs-import-file-tile",onclick:()=>o.click()},[i("div",{class:"iqs-dpic"},i("ha-icon",{icon:"mdi:file-upload-outline"})),i("span",{},[i("b",{text:"From a file"}),i("small",{text:"Drop an exported popup (.json) here, or click to choose one."})])]);r.addEventListener("dragover",f=>{f.preventDefault(),r.classList.add("iqs-over")}),r.addEventListener("dragleave",()=>r.classList.remove("iqs-over")),r.addEventListener("drop",f=>{f.preventDefault(),r.classList.remove("iqs-over"),s(f.dataTransfer&&f.dataTransfer.files&&f.dataTransfer.files[0])});let d=i("div",{class:"iqs-dgrid","data-k":"iqs-gallery"},[i("p",{class:"iqs-pnone",text:"Loading the popup designs…"}),r]),c=f=>{let q=Number(f.pages)||1,u=Number(f.cards)||0,w=f.layout==="tabs"?"tab":"page";return`${f.layout==="tabs"||f.layout==="pages"?`${q} ${w}${q===1?"":"s"} · `:""}${u} card${u===1?"":"s"}`};fetch(`${ae}assets/popups/index.json`).then(f=>f.ok?f.json():Promise.reject(new Error(`HTTP ${f.status}`))).then(f=>{let q=(f&&Array.isArray(f.items)?f.items:[]).filter(u=>u&&typeof u.file=="string"&&/^[a-z0-9-]+\.iniqdash-popup\.json$/.test(u.file));d.replaceChildren(...q.map(u=>{let w=U(u.image),m=i("div",{class:"iqs-dpic"},w?[]:i("ha-icon",{icon:"mdi:card-multiple-outline"}));return w&&(m.style.backgroundImage=`url("${w.replace(/["\\]/g,"")}")`),i("button",{type:"button",class:"iqs-ditem","data-k":"iqs-gallery-item","data-id":String(u.id||""),onclick:async()=>{a.textContent="";try{let b=await fetch(`${ae}assets/popups/${u.file}`);if(!b.ok)throw new Error(`HTTP ${b.status}`);n(await b.text(),!0)}catch(b){a.textContent=`Not loaded (${b.message}): the popup designs cannot be reached.`}}},[m,i("span",{},[i("b",{text:String(u.name||u.id)}),i("small",{text:String(u.description||"")}),i("em",{text:c(u)})])])}),r)}).catch(()=>d.replaceChildren(i("p",{class:"iqs-pnone",text:"The popup designs cannot be reached (no internet connection, or the asset address is wrong). A file still works."}),r));let p=i("textarea",{"aria-label":"Popup configuration","data-k":"iqs-import-text",placeholder:'{ "type": "custom:iniqdash-popup", … }'}),g=i("details",{class:"iqs-paste"},[i("summary",{text:"Or paste a popup configuration"}),p,i("button",{type:"button",class:"iqs-btn","data-k":"iqs-import-go",onclick:()=>n(p.value)},i("span",{text:"Use the pasted configuration"}))]),x=i("div",{class:"iqs-mbox iqs-mbox--design",role:"dialog","aria-modal":"true","aria-label":"Choose a popup design","data-k":"iqs-import-box"},[i("div",{class:"iqs-mh"},[i("div",{class:"iqs-mt"},[i("h2",{text:"Choose a popup design"}),i("p",{text:t?"A ready-made popup, with your own devices filled in.":"It replaces this popup, with your own devices filled in. Undo brings yours back."})]),i("button",{type:"button",class:"iqs-ib","aria-label":"Close",title:"Close (Esc)","data-k":"iqs-import-close",onclick:()=>this._closeModal()},i("ha-icon",{icon:"mdi:close"}))]),i("div",{class:"iqs-mlist"},[d,a,g,o]),i("div",{class:"iqs-mf"},[i("span",{class:"iqs-sp"}),i("button",{type:"button",class:"iqs-btn","data-k":"iqs-import-cancel",onclick:()=>this._closeModal()},i("span",{text:"Cancel"}))])]);this._modalShell(x,e),requestAnimationFrame(()=>{let f=x.querySelector(".iqs-ditem");f&&f.focus({preventScroll:!0})})}_sizeNum(){return(e,t,a,n,o)=>{let s=i("input",{type:"range",min:String(a),max:String(n),step:"10","data-k":`${e}-range`,"aria-label":e.endsWith("w")?"Width":"Height"});s.value=String(t);let r=i("input",{type:"number",min:String(a),max:String(n),step:"10","data-k":e,"aria-label":e.endsWith("w")?"Width in pixels":"Height in pixels"});return r.value=String(t),s.addEventListener("input",()=>{r.value=s.value,this._panel&&(e.endsWith("w")?this._panel.style.width=`${Number(s.value)+32}px`:(this._panel.classList.add("iqs-cvpanel--fixed"),this._panel.style.height=`${s.value}px`))}),s.addEventListener("change",()=>o(Number(s.value))),r.addEventListener("change",()=>{let d=Math.max(a,Math.min(n,Math.round(Number(r.value)||t)));r.value=String(d),s.value=String(d),o(d)}),i("div",{class:"iqs-range"},[s,i("label",{class:"iqs-num"},[r,i("span",{text:"px"})])])}}_customSize(e){let t=this._sizeNum(),a=le(e)||1e3;return[i("div",{class:"iqs-fld"},[i("span",{text:"Width"}),t("iqs-size-w",a,Se,ze,n=>this._change(()=>{e.width=n},{merge:"psize"}))]),...this._heightFields(e,t)]}_heightFields(e,t=this._sizeNum()){let a=Number.isInteger(e.height);return[i("div",{class:"iqs-fld"},[i("span",{text:"Height"}),te([["auto","Follows the content"],["fixed","Fixed"]],a?"fixed":"auto",n=>this._change(()=>{n==="fixed"?e.height=Math.max(se,Math.min(ge,Math.round((this._panel&&this._panel.getBoundingClientRect().height||480)/10)*10)):delete e.height}),"iqs-size-hmode")]),...a?[i("div",{class:"iqs-fld"},[i("span",{text:"Fixed height"}),t("iqs-size-h",e.height,se,ge,n=>this._change(()=>{e.height=n},{merge:"psize"}))])]:[],i("p",{class:"iqs-tip",text:"Or drag the popup's bottom edge (height) or right edge (width) on the left. A fixed height scrolls its widgets inside. On a phone a popup always fills the width of the screen."})]}_startOver(){let e=this._pages().reduce((t,a)=>t+a.cards.length,0);e&&!confirm(`Start "${this.S.name||"this popup"}" again? Its ${e} card${e===1?"":"s"}, tabs and values are removed when you press Create popup. Undo brings them back.`)||this._createOpen({again:!0})}_createOpen({again:e=!1}={}){let t=this._root.activeElement,a=this.S,n={name:(e||a.name&&a.name!=="New popup")&&a.name||"",icon:a.icon||"mdi:card-multiple-outline",layout:a.layout||"single",size:a.size||"medium",header:a.header==="none"?"none":a.image?"picture":"title",image:a.image||J[0],show_button:a.show_button===!0,step:1,tabs:null},o=h=>h.split("/").pop().replace(/\.\w+$/,"").replace(/-/g," ").replace(/^./,y=>y.toUpperCase()),s=h=>i("div",{class:"iqs-cpic"},h.map(([y,_,v,k,$])=>{let C=i("i",$?{class:"a"}:{});return C.style.cssText=`left:${y}%;top:${_}%;width:${v}%;height:${k}%`,C})),r=(h,y,_,v)=>i("div",{class:"iqs-ctiles",role:"group","data-k":h},y.map(([k,$,C,E])=>i("button",{type:"button","data-v":k,"aria-pressed":String(_===k),onclick:()=>{v(k),m()}},[E,i("b",{text:$}),i("small",{text:C})]))),d=i("div",{class:"iqs-mlist"}),c=i("h2"),p=i("p"),g=i("div",{class:"iqs-mf"}),x=()=>n.layout==="tabs"||n.layout==="pages",f=()=>n.layout==="tabs"?"Tab":"Page",q=()=>{let h=v=>Object.keys(this._hass&&this._hass.states||{}).some(k=>v.includes(k.split(".")[0])),y=[["Lights","mdi:lightbulb-group-outline",["light"]],["Climate","mdi:thermostat",["climate","fan"]],["Media","mdi:speaker",["media_player"]],["Covers","mdi:blinds",["cover"]],["Security","mdi:shield-home-outline",["lock","alarm_control_panel","camera"]]],_=y.filter(v=>h(v[2])).slice(0,3);return y.slice(0,3).forEach(v=>{_.length<3&&!_.includes(v)&&_.push(v)}),_.map(([v,k])=>({label:v,icon:k}))},u=h=>{let y=(h&&h.length?h:[{label:`${f()} 1`}]).slice(0,12).map((_,v)=>Pe({id:Mt()+v,label:(_.label||"").trim().slice(0,40)||`${f()} ${v+1}`,icon:n.layout==="tabs"&&_.icon?_.icon:void 0,cards:[]}));this._closeModal(),this._page=0,this._sel={kind:"popup"},this._ced=null,this._change(()=>{this.S=Nt(Pe({type:"custom:iniqdash-popup",name:n.name.trim().slice(0,60)||(window.IniqPopupStore&&window.IniqPopupStore.freeName?window.IniqPopupStore.freeName("New popup",this._popupId):"New popup"),icon:n.icon||void 0,size:n.size==="medium"?void 0:n.size,layout:x()?n.layout:void 0,header:n.header==="none"?"none":void 0,image:n.header==="picture"?n.image:void 0,show_button:n.show_button||void 0,pages:x()?y:y.slice(0,1)}))}),this.render()},w=(h,y,_,v,k)=>i("button",{type:"button",class:`iqs-btn${k?" iqs-pri":""}`,"data-k":h,onclick:v},[..._?[i("ha-icon",{icon:_})]:[],i("span",{text:y})]),m=()=>{if(n.step===1){c.textContent=e?"Start again":"Create a popup",p.textContent="You can change all of this later in the settings on the right.";let h=i("input",{type:"text","data-k":"iqs-create-name",maxlength:"60",placeholder:"For example: Living room"});h.value=n.name;let y=i("div",{class:"iqs-taken","data-k":"iqs-create-taken",role:"alert"}),_=()=>{let C=this._takenFill(y,h.value,_);return h.setAttribute("aria-invalid",String(C)),C};_(),n.chk=()=>_()?(h.focus(),h.select(),!1):!0,h.addEventListener("input",()=>{n.name=h.value,_()});let v=this._form([{name:"icon",selector:{icon:{}}}],{icon:n.icon},{icon:"Icon"},C=>{n.icon=C.icon||""},"iqs-create-icon"),k=i("input",{class:"iqs-sw2",type:"checkbox","data-k":"iqs-create-button"});k.checked=n.show_button,k.addEventListener("change",()=>{n.show_button=k.checked});let $=[Y("Name",h,"iqs-create-namef"),y,v,i("div",{class:"iqs-fld"},[i("span",{text:"Layout — choose one"}),r("iqs-create-layout",[["single","One page","All cards together",s([[8,10,84,16,1],[8,34,40,56],[52,34,40,56]])],["tabs","Tabs","Cards in tabs at the top",s([[8,10,22,14,1],[33,10,22,14],[58,10,22,14],[8,34,84,56]])],["pages","Swipe","Pages you swipe through",s([[8,12,70,76],[82,12,30,76],[40,90,6,5,1],[50,90,6,5]])]],n.layout,C=>{n.layout=C})]),i("div",{class:"iqs-fld"},[i("span",{text:"Size"}),te([["small","Small"],["medium","Medium"],["large","Large"],["full","Full"]],n.size,C=>{n.size=C,m()},"iqs-create-size")]),i("div",{class:"iqs-fld"},[i("span",{text:"Header — choose one"}),r("iqs-create-header",[["none","None","Only the close button",s([[84,8,10,14]])],["title","Title only","The name and icon",s([[8,10,12,18,1],[24,12,46,14],[84,10,10,16]])],["picture","Picture with title","A room photo on top",(()=>{let C=s([[8,64,50,14,1]]),E=U(n.image);return E&&(C.style.backgroundImage=`url("${E.replace(/["\\]/g,"")}")`),C})()]],n.header,C=>{n.header=C})])];n.header==="picture"&&$.push(i("div",{class:"iqs-fld"},[i("span",{text:"Picture"}),i("div",{class:"iqs-pics",role:"group","aria-label":"Picture","data-k":"iqs-create-pics"},J.map(C=>{let E=i("button",{type:"button","aria-pressed":String(n.image===C),"data-v":C,title:o(C),"aria-label":o(C),onclick:()=>{n.image=C,m()}}),M=U(C);return M&&(E.style.backgroundImage=`url("${M.replace(/["\\]/g,"")}")`),E}))])),$.push(i("label",{class:"iqs-chk"},[i("span",{text:"Show a button on the dashboard"}),k])),d.replaceChildren(...$),g.replaceChildren(w("iqs-create-design","Start from a popup design","mdi:palette-swatch-outline",()=>{this._closeModal(),this._designOpen()}),i("span",{class:"iqs-sp"}),...e?[w("iqs-create-cancel","Cancel",null,()=>this._closeModal())]:[],w("iqs-create-go",x()?"Next":"Create popup",null,()=>{n.chk&&!n.chk()||(x()?(n.step=2,n.tabs||(n.tabs=q()),m()):u(null))},!0))}else{let h=f();c.textContent=`Your ${h.toLowerCase()}s`,p.textContent=`A ${h.toLowerCase()} for each kind of device. Rename or remove them; you fill them in next.`;let y=n.tabs.map((_,v)=>{let k=i("input",{type:"text",maxlength:"40","aria-label":`${h} ${v+1} name`,"data-k":"iqs-create-tab"});return k.value=_.label,k.addEventListener("input",()=>{_.label=k.value}),i("div",{class:"iqs-ctab"},[i("ha-icon",{icon:n.layout==="tabs"?_.icon||"mdi:tab":"mdi:gesture-swipe-horizontal"}),k,i("button",{type:"button",class:"iqs-ib","aria-label":`Remove ${_.label||h}`,title:"Remove","data-k":"iqs-create-tab-del",disabled:n.tabs.length<2,onclick:()=>{n.tabs.splice(v,1),m()}},i("ha-icon",{icon:"mdi:close"}))])});d.replaceChildren(...y,...n.tabs.length<12?[w("iqs-create-tab-add",`Add a ${h.toLowerCase()}`,"mdi:plus",()=>{n.tabs.push({label:`${h} ${n.tabs.length+1}`}),m()})]:[]),g.replaceChildren(w("iqs-create-back","Back","mdi:arrow-left",()=>{n.step=1,m()}),i("span",{class:"iqs-sp"}),w("iqs-create-empty",`One empty ${h.toLowerCase()}`,null,()=>u(null)),w("iqs-create-go","Create popup",null,()=>u(n.tabs),!0))}},b=i("div",{class:"iqs-mbox iqs-mbox--create",role:"dialog","aria-modal":"true","aria-label":e?"Start again":"Create a popup","data-k":"iqs-create"},[i("div",{class:"iqs-mh"},[i("div",{class:"iqs-mt"},[c,p]),i("button",{type:"button",class:"iqs-ib","aria-label":"Close",title:"Close (Esc)","data-k":"iqs-create-close",onclick:()=>this._closeModal()},i("ha-icon",{icon:"mdi:close"}))]),d,g]);m(),this._modalShell(b,t),requestAnimationFrame(()=>{let h=b.querySelector('[data-k="iqs-create-name"]');h&&h.focus({preventScroll:!0})})}_fillEntities(e){let t=this._std,a=this._picker(),n=new Set,o=s=>{let r=Object.keys(this._hass&&this._hass.states||{}).sort();for(let d of s){let c=r.find(p=>p.startsWith(`${d}.`)&&!n.has(p))||r.find(p=>p.startsWith(`${d}.`));if(c)return n.add(c),c}return null};return(Array.isArray(e.pages)?e.pages:[]).forEach(s=>(Array.isArray(s.cards)?s.cards:[]).forEach(r=>{let d=r&&r.widget;if(!d||typeof d!="object"||typeof d.type!="string")return;if(d.type==="roomtile"&&Array.isArray(d.actions)&&!d.actions.length){d.actions=a.many(["light","switch"],4).filter(g=>/^(light|switch)\./.test(g)).map((g,x)=>({id:`a${x}`,entity:g}));return}if(d.entity||!t||t.links(d.type)!=="one")return;let c=t.domains(d.type)||[],p=c.length?o(c):null;p&&(d.entity=p)})),e}_export(){let e=ve(this.S);delete e.type;let t=new Blob([`${JSON.stringify({type:"custom:iniqdash-popup",...e},null,2)}
`],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(t),a.download=`${String(e.name||"popup").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"popup"}.iniqdash-popup.json`,document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),4e3)}_nameTaken(e){let t=window.IniqPopupStore;return!!(t&&t.taken&&t.taken(e,this._popupId))}_takenFill(e,t,a){let n=window.IniqPopupStore,o=this._nameTaken(t);if(e.hidden=!o,!o)return e.replaceChildren(),!1;let s=String(t||"").trim().toLowerCase(),r=n.all().find(p=>p.id!==this._popupId&&String(p.config.name||"").trim().toLowerCase()===s),d=r?r.config.name:t.trim(),c=i("span",{text:`Another popup is already called “${d}”. Give this one its own name.`});return e.replaceChildren(c),!r||!this._hass||(this._usageP||(this._usageP=n.usage(this._hass).catch(()=>null)),this._usageP.then(p=>{if(!(!p||!p.usage||!e.isConnected||e.dataset.for!==r.id)){if((p.usage[r.id]||[]).length){c.textContent=`Another popup is already called “${d}”, and a dashboard uses it. Give this one its own name.`;return}c.textContent=`A popup called “${d}” already exists, but it is not on any dashboard (its card was removed). Delete it to use the name, or give this one another name.`,e.append(i("button",{type:"button",class:"iqs-btn iqs-taken-del","data-k":"iqs-taken-delete",onclick:async()=>{if(!confirm(`Delete the popup “${d}”? It is not on any dashboard.`))return;let g=await n.remove(this._hass,r.id);if(this._usageP=null,!g||!g.ok){c.textContent=`“${d}” was not deleted (${g&&(g.error||g.detail)||"unknown error"}).`;return}a()}},[i("ha-icon",{icon:"mdi:delete-outline"}),i("span",{text:`Delete “${d}”`})]))}}),e.dataset.for=r.id),!0}_save(){let e=ve(this.S);if(this._nameTaken(e.name)){this._sheetSect="basics",this._sheetOpen("popup"),requestAnimationFrame(()=>{let t=this._root.querySelector("[data-k=iqs-popup-name]");t&&(t.focus(),t.select())});return}try{fe({...e})}catch(t){alert(`This popup cannot be saved yet: ${t.message}`);return}this._onSave&&this._onSave({...e,type:"custom:iniqdash-popup"}),this._why="save",this._close()}_delete(){if(B(ve(this.S))!==this._orig&&!confirm("Delete this popup? Your unsaved changes are lost too."))return;let e=this._onDelete;this._why="delete",this._close(),e()}_cancel(e="cancel"){B(ve(this.S))!==this._orig&&!confirm("Close without keeping your changes to this popup?")||(this._why=e,this._close())}_close(){this._stageRO&&(this._stageRO.disconnect(),this._stageRO=null),window.removeEventListener("pointermove",this._mv),window.removeEventListener("pointerup",this._upH),window.removeEventListener("keydown",this._keyH),this._io&&this._io.disconnect(),this._dlg&&this._dlg.open&&this._dlg.close(),this.remove(),this._onClose&&this._onClose(this._why)}};customElements.get("iniqdash-popup-studio")||customElements.define("iniqdash-popup-studio",Dt);function Te(l){let e=document.createElement("iniqdash-popup-studio"),t=document.querySelector("home-assistant");return(t&&t.shadowRoot?t.shadowRoot:document.body).append(e),e.start(l)}var xi={name:"New popup",icon:"mdi:card-multiple-outline",layout:"single",size:"medium",pages:[{id:"p1",label:"Page 1",cards:[]}]},Vi=()=>{let l=document.querySelector("home-assistant");return l&&l.hass},Ji=l=>{let e=0;for(let t of String(l||""))e=(e*31+t.charCodeAt(0))%360;return e},Zi=l=>{let e=Date.parse(l);if(!e)return"";let t=Math.max(0,(Date.now()-e)/1e3);return t<60?"just now":t<3600?`${Math.floor(t/60)} min ago`:t<86400?`${Math.floor(t/3600)} h ago`:new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short",year:new Date(e).getFullYear()===new Date().getFullYear()?void 0:"numeric"})},Ot={base:"iniqdash-popups",icon:"mdi:card-multiple-outline"},vi="iniqdash.popups-page-asked",De=l=>/^iniqdash-popups(-\d+)?$/.test(l.url_path||""),Qi={single:"One page",tabs:"Tabs",pages:"Swipe pages"},_i={small:"Small",medium:"Medium",large:"Large",full:"Full screen"},ea=`
:host { position: fixed; z-index: 7; }
dialog.ipm { position: fixed; inset: 0; width: 100vw; height: 100vh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: transparent; color: var(--primary-text-color);
  font-family: var(--ha-font-family-body, Roboto, sans-serif); overflow: hidden; }
dialog.ipm::backdrop { background: rgba(8, 10, 14, .55); backdrop-filter: blur(6px); }
.ipm-shell { position: absolute; inset: 24px; margin: 0 auto; max-width: 1240px; display: grid; grid-template-rows: auto auto 1fr; border-radius: 28px; overflow: hidden;
  background: var(--primary-background-color, #f6f7f9); box-shadow: 0 40px 120px -30px rgba(0, 0, 0, .55), 0 0 0 1px color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  animation: ipm-in .28s cubic-bezier(.2, .9, .3, 1.1); }
@keyframes ipm-in { from { opacity: 0; transform: translateY(14px) scale(.985); } }
@media (prefers-reduced-motion: reduce) { .ipm-shell, .ipm-tile { animation: none !important; } }
.ipm-head { display: flex; align-items: center; gap: 16px; padding: 22px 26px 18px; background: var(--card-background-color, #fff);
  border-bottom: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent); }
.ipm-badge { flex: none; width: 48px; height: 48px; border-radius: 15px; display: grid; place-items: center; color: #fff; --mdc-icon-size: 26px;
  background: linear-gradient(135deg, var(--primary-color), color-mix(in srgb, var(--primary-color) 55%, #7c4dff)); box-shadow: 0 10px 24px -10px var(--primary-color); }
.ipm-ttl { flex: 1; min-width: 0; }
.ipm-ttl h2 { margin: 0; font-size: 22px; font-weight: 600; letter-spacing: -.01em; }
.ipm-ttl p { margin: 3px 0 0; font-size: 13.5px; color: var(--secondary-text-color); line-height: 1.4; }
.ipm-x { flex: none; width: 42px; height: 42px; border-radius: 50%; border: 0; background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); color: var(--primary-text-color);
  display: grid; place-items: center; cursor: pointer; --mdc-icon-size: 22px; }
.ipm-x:hover { background: color-mix(in srgb, var(--primary-text-color) 11%, transparent); }
.ipm-bar { display: flex; align-items: center; gap: 12px; padding: 16px 26px 6px; flex-wrap: wrap; }
.ipm-q { flex: 1; min-width: 200px; max-width: 420px; display: flex; align-items: center; gap: 8px; height: 44px; padding: 0 14px; border-radius: 14px; --mdc-icon-size: 20px;
  background: var(--card-background-color, #fff); border: 1px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent); color: var(--secondary-text-color); }
.ipm-q:focus-within { border-color: var(--primary-color); box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-color) 18%, transparent); }
.ipm-q input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; font: inherit; font-size: 14.5px; color: var(--primary-text-color); }
.ipm-count { font-size: 13px; color: var(--secondary-text-color); }
.ipm-sp { flex: 1; }
.ipm-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 42px; padding: 0 16px; border-radius: 12px; border: 1px solid color-mix(in srgb, var(--primary-text-color) 12%, transparent);
  background: var(--card-background-color, #fff); color: var(--primary-text-color); font: 500 14px/1 var(--ha-font-family-body, Roboto, sans-serif); cursor: pointer; --mdc-icon-size: 19px; white-space: nowrap; }
.ipm-btn:hover { background: color-mix(in srgb, var(--primary-text-color) 5%, var(--card-background-color, #fff)); }
.ipm-btn:focus-visible, .ipm-x:focus-visible, .ipm-ib:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
.ipm-pri { background: var(--primary-color); border-color: transparent; color: var(--text-primary-color, #fff); box-shadow: 0 8px 20px -10px var(--primary-color); }
.ipm-pri:hover { background: var(--primary-color); filter: brightness(1.08); }
.ipm-danger { background: var(--error-color, #db4437); border-color: transparent; color: #fff; }
.ipm-danger:hover { background: var(--error-color, #db4437); filter: brightness(1.08); }
.ipm-main { overflow: auto; padding: 10px 26px 30px; }
.ipm-note { display: flex; align-items: center; gap: 14px; margin: 8px 0 16px; padding: 14px 16px; border-radius: 16px; --mdc-icon-size: 22px;
  background: color-mix(in srgb, var(--warning-color, #ffa600) 12%, var(--card-background-color, #fff)); border: 1px solid color-mix(in srgb, var(--warning-color, #ffa600) 35%, transparent); }
.ipm-note > ha-icon { color: var(--warning-color, #ffa600); flex: none; }
.ipm-note div { flex: 1; font-size: 13.5px; line-height: 1.45; } .ipm-note b { display: block; font-size: 14.5px; font-weight: 600; }
.ipm-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(258px, 1fr)); gap: 18px; }
.ipm-tile { position: relative; display: grid; grid-template-rows: auto 1fr auto; border-radius: 20px; overflow: hidden; background: var(--card-background-color, #fff);
  border: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent); box-shadow: 0 1px 2px rgba(0, 0, 0, .04), 0 12px 32px -22px rgba(0, 0, 0, .35);
  transition: transform .18s ease, box-shadow .18s ease; animation: ipm-in .3s both; }
.ipm-tile:hover { transform: translateY(-2px); box-shadow: 0 2px 4px rgba(0, 0, 0, .05), 0 22px 44px -24px rgba(0, 0, 0, .45); }
.ipm-tile[data-sel] { outline: 2px solid var(--primary-color); outline-offset: -2px; }
.ipm-thumb { position: relative; aspect-ratio: 16 / 10; display: grid; place-items: center; overflow: hidden; cursor: pointer; border: 0; padding: 0; width: 100%;
  background: radial-gradient(120% 90% at 0% 0%, hsl(var(--h) 70% 72% / .55), transparent 60%), radial-gradient(120% 100% at 100% 100%, hsl(calc(var(--h) + 50) 70% 62% / .5), transparent 60%),
    color-mix(in srgb, var(--primary-text-color) 5%, var(--card-background-color, #fff)); }
.ipm-thumb[data-pic] { background: #222 center / cover no-repeat; }
.ipm-thumb[data-pic]::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0, 0, 0, .05), rgba(0, 0, 0, .45)); }
.ipm-mock { position: relative; z-index: 1; width: 64%; max-height: 86%; border-radius: 12px; padding: 8px; display: grid; gap: 6px; align-content: start; overflow: hidden;
  background: color-mix(in srgb, var(--card-background-color, #fff) 92%, transparent); box-shadow: 0 16px 30px -14px rgba(0, 0, 0, .5); backdrop-filter: blur(4px); }
.ipm-mhead { display: flex; align-items: center; gap: 6px; --mdc-icon-size: 12px; color: var(--primary-color); }
.ipm-mhead i { flex: 1; height: 6px; border-radius: 3px; background: color-mix(in srgb, var(--primary-text-color) 22%, transparent); max-width: 60%; }
.ipm-mtabs { display: flex; gap: 4px; } .ipm-mtabs i { width: 18px; height: 6px; border-radius: 3px; background: color-mix(in srgb, var(--primary-text-color) 14%, transparent); }
.ipm-mtabs i:first-child { background: var(--primary-color); }
.ipm-mgrid { display: grid; grid-template-columns: repeat(12, 1fr); gap: 4px; }
.ipm-mgrid i { grid-column: span var(--s, 12); height: calc(var(--r, 2) * 5px + 6px); border-radius: 5px; background: color-mix(in srgb, var(--primary-color) 16%, color-mix(in srgb, var(--primary-text-color) 6%, transparent)); }
.ipm-mgrid i[data-w] { background: color-mix(in srgb, hsl(var(--h) 65% 55%) 30%, color-mix(in srgb, var(--primary-text-color) 5%, transparent)); }
.ipm-mempty { height: 34px; border-radius: 6px; border: 1.5px dashed color-mix(in srgb, var(--primary-text-color) 20%, transparent); }
.ipm-play { position: absolute; z-index: 2; right: 10px; bottom: 10px; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px; border-radius: 99px;
  background: rgba(0, 0, 0, .55); color: #fff; font-size: 12.5px; font-weight: 500; --mdc-icon-size: 16px; opacity: 0; transform: translateY(4px); transition: .16s; }
.ipm-thumb:hover .ipm-play, .ipm-thumb:focus-visible .ipm-play { opacity: 1; transform: none; }
.ipm-body { padding: 14px 16px 6px; display: grid; gap: 6px; align-content: start; }
.ipm-name { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 600; letter-spacing: -.005em; --mdc-icon-size: 18px; }
.ipm-name span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ipm-name ha-icon { color: var(--primary-color); flex: none; }
.ipm-meta { font-size: 12.5px; color: var(--secondary-text-color); }
.ipm-used { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 2px; }
.ipm-chip { display: inline-flex; align-items: center; gap: 5px; height: 24px; padding: 0 9px; border-radius: 99px; font-size: 12px; --mdc-icon-size: 14px;
  background: color-mix(in srgb, var(--primary-color) 10%, transparent); color: var(--primary-color); max-width: 100%; }
.ipm-chip span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ipm-chip--idle { background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); color: var(--secondary-text-color); }
.ipm-acts { display: flex; align-items: center; gap: 2px; padding: 8px 8px 12px 14px; min-width: 0; }
.ipm-tile { container-type: inline-size; }
/* a narrow tile: Edit keeps its icon (its title and label say what it does), so every action fits */
@container (max-width: 330px) { .ipm-acts .ipm-btn span { display: none; } .ipm-acts .ipm-btn { padding: 0 10px; } .ipm-ib { width: 34px; } }
.ipm-acts .ipm-btn { height: 36px; padding: 0 14px; border-radius: 10px; }
.ipm-ib { width: 36px; height: 36px; border-radius: 10px; border: 0; background: none; color: var(--secondary-text-color); display: grid; place-items: center; cursor: pointer; --mdc-icon-size: 19px; }
.ipm-ib:hover { background: color-mix(in srgb, var(--primary-text-color) 7%, transparent); color: var(--primary-text-color); }
.ipm-ib--del:hover { color: var(--error-color, #db4437); background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent); }
.ipm-empty { display: grid; justify-items: center; text-align: center; gap: 10px; padding: 70px 20px; }
.ipm-empty .ipm-badge { width: 76px; height: 76px; border-radius: 24px; --mdc-icon-size: 40px; }
.ipm-empty h3 { margin: 8px 0 0; font-size: 20px; font-weight: 600; } .ipm-empty p { margin: 0 0 8px; max-width: 460px; color: var(--secondary-text-color); line-height: 1.5; font-size: 14px; }
.ipm-toast { position: absolute; left: 50%; bottom: 28px; transform: translateX(-50%); z-index: 3; padding: 12px 18px; border-radius: 14px; background: #1f2329; color: #fff; font-size: 14px;
  box-shadow: 0 16px 40px -16px rgba(0, 0, 0, .6); animation: ipm-in .2s; max-width: calc(100% - 40px); }
/* a question (rename · delete · bring in) */
.ipm-ask { position: absolute; inset: 0; z-index: 4; display: grid; place-items: center; padding: 20px; background: rgba(8, 10, 14, .4); animation: ipm-fade .15s; }
@keyframes ipm-fade { from { opacity: 0; } }
.ipm-card { width: min(520px, 100%); max-height: calc(100% - 40px); overflow: auto; border-radius: 22px; padding: 22px; background: var(--card-background-color, #fff);
  box-shadow: 0 30px 80px -24px rgba(0, 0, 0, .6); animation: ipm-in .2s; }
.ipm-card p.ipm-taken { margin: 10px 0 0; color: var(--error-color, #db4437); } .ipm-taken[hidden] { display: none; }
.ipm-card h3 { margin: 0 0 6px; font-size: 19px; font-weight: 600; } .ipm-card p { margin: 0 0 14px; color: var(--secondary-text-color); line-height: 1.5; font-size: 14px; }
.ipm-card input[type=text], .ipm-card select { width: 100%; box-sizing: border-box; height: 46px; padding: 0 14px; border-radius: 12px; font: inherit; font-size: 15px; color: var(--primary-text-color);
  background: var(--primary-background-color); border: 1px solid color-mix(in srgb, var(--primary-text-color) 14%, transparent); }
.ipm-card input[type=text]:focus, .ipm-card select:focus { outline: 0; border-color: var(--primary-color); box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-color) 18%, transparent); }
.ipm-field { display: grid; gap: 6px; margin: 0 0 12px; font-size: 13px; color: var(--secondary-text-color); }
.ipm-field[hidden] { display: none; }
.ipm-hint { margin: 0 0 8px; font-size: 13px; color: var(--secondary-text-color); line-height: 1.45; }
.ipm-addto { display: inline-flex; align-items: center; gap: 4px; padding: 2px 10px 2px 6px; border-radius: 999px; border: 1px dashed var(--primary-color); background: transparent;
  color: var(--primary-color); font: inherit; font-size: 12px; font-weight: 500; cursor: pointer; --mdc-icon-size: 14px; }
.ipm-addto:hover { background: color-mix(in srgb, var(--primary-color) 10%, transparent); }
.ipm-why p { margin: 0 0 10px; font-size: 14px; line-height: 1.5; color: var(--secondary-text-color); }
.ipm-why p:first-child { color: var(--primary-text-color); }
.ipm-opts { display: grid; gap: 8px; margin: 4px 0 6px; }
.ipm-opt { display: grid; grid-template-columns: auto 1fr; gap: 4px 12px; align-items: start; padding: 12px 14px; border-radius: 14px; cursor: pointer;
  border: 1px solid color-mix(in srgb, var(--primary-text-color) 12%, transparent); }
.ipm-opt:has(input:checked) { border-color: var(--primary-color); background: color-mix(in srgb, var(--primary-color) 6%, transparent); }
.ipm-opt input { margin: 3px 0 0; accent-color: var(--primary-color); } .ipm-opt b { font-weight: 500; font-size: 14.5px; } .ipm-opt small { grid-column: 2; color: var(--secondary-text-color); font-size: 13px; line-height: 1.4; }
.ipm-opt select { grid-column: 2; margin-top: 6px; }
.ipm-dash { display: flex; flex-wrap: wrap; gap: 6px; margin: -4px 0 14px; }
.ipm-row { display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px; flex-wrap: wrap; }
@media (max-width: 700px) {
  .ipm-shell { inset: 0; border-radius: 0; }
  .ipm-head { padding: 14px 16px; gap: 12px; } .ipm-badge { width: 40px; height: 40px; border-radius: 13px; } .ipm-ttl h2 { font-size: 19px; } .ipm-ttl p { display: none; }
  .ipm-bar { padding: 12px 16px 4px; flex-wrap: nowrap; } .ipm-q { max-width: none; min-width: 0; } .ipm-count, .ipm-bar .ipm-sp { display: none; }
  .ipm-bar .ipm-pri { width: 44px; height: 44px; padding: 0; flex: none; } .ipm-bar .ipm-pri span { display: none; }
  .ipm-main { padding: 8px 16px 24px; } .ipm-grid { grid-template-columns: 1fr; gap: 14px; }
}`,Rt=class extends HTMLElement{constructor(){super(),this._root=this.attachShadow({mode:"open"}),this._usage={},this._legacy=[],this._q=""}get hass(){return this._hass||Vi()}set hass(e){this._hass=e}start({hass:e,select:t=null,current:a=null,onClose:n=null,remove:o=null}){this._hass=e,this._select=t,this._current=a,this._onClose=n;let s=i("style",{text:ea});this._dlg=i("dialog",{class:"ipm","aria-label":"Popups","data-k":"ipm"}),this._dlg.addEventListener("cancel",c=>{c.preventDefault(),this._askEl?this._closeAsk():this.close()}),this._dlg.addEventListener("click",c=>{c.target===this._dlg&&this.close()}),this._root.replaceChildren(s,this._dlg),this._grid=i("div",{class:"ipm-grid","data-k":"ipm-grid"}),this._noteEl=i("div"),this._countEl=i("span",{class:"ipm-count","data-k":"ipm-count"});let r=i("input",{type:"search",placeholder:"Search popups","aria-label":"Search popups","data-k":"ipm-search"});r.addEventListener("input",()=>{this._q=r.value.trim().toLowerCase(),this._draw()}),this._main=i("div",{class:"ipm-main"},[this._noteEl,this._grid]);let d=i("div",{class:"ipm-shell"},[i("header",{class:"ipm-head"},[i("span",{class:"ipm-badge"},i("ha-icon",{icon:"mdi:card-multiple-outline"})),i("div",{class:"ipm-ttl"},[i("h2",{text:t?"Choose a popup":"Popups"}),i("p",{text:"Windows of cards that any card can open. A card stays linked to its popup when you rename or change it."})]),i("button",{type:"button",class:"ipm-x","aria-label":"Close",title:"Close","data-k":"ipm-close",onclick:()=>this.close()},i("ha-icon",{icon:"mdi:close"}))]),i("div",{class:"ipm-bar"},[i("label",{class:"ipm-q"},[i("ha-icon",{icon:"mdi:magnify"}),r]),this._countEl,i("span",{class:"ipm-sp"}),...t?[]:[i("button",{type:"button",class:"ipm-btn","data-k":"ipm-move-all",title:"Put every popup's button on one page",onclick:()=>this._move(A.all().map(c=>c.id))},[i("ha-icon",{icon:"mdi:folder-move-outline"}),i("span",{text:"Move all to a page"})])],i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-new","aria-label":"New popup",onclick:()=>this._new()},[i("ha-icon",{icon:"mdi:plus"}),i("span",{text:"New popup"})])]),this._main]);return this._shell=d,this._dlg.append(d),this._dlg.showModal(),d.tabIndex=-1,d.style.outline="none",d.focus({preventScroll:!0}),this._off=A.on(()=>this._draw()),this._draw(),A.ready(this.hass).then(()=>this._draw()),this._loadUsage(),o&&A.ready(this.hass).then(()=>this._del(o)),this}close(){this._off&&this._off(),this._dlg&&this._dlg.open&&this._dlg.close(),this.remove(),this._onClose&&this._onClose()}async _loadUsage(){let e=await A.usage(this.hass);e&&e.usage&&(this._usage=e.usage,this._legacy=e.legacy||[],this._usageRead=!0,this._draw())}_draw(){if(!this._grid)return;let e=A.all(),t=e.filter(n=>!this._q||String(n.config.name||"").toLowerCase().includes(this._q));this._countEl.textContent=e.length?`${e.length} ${e.length===1?"popup":"popups"}`:"";let a=this._legacy.filter(n=>n.storage).reduce((n,o)=>n+o.cards,0);if(this._noteEl.replaceChildren(...a?[i("div",{class:"ipm-note","data-k":"ipm-legacy"},[i("ha-icon",{icon:"mdi:package-variant-closed-plus"}),i("div",{},[i("b",{text:`${a} popup ${a===1?"card keeps":"cards keep"} their own settings`}),document.createTextNode(`On ${this._legacy.filter(n=>n.storage).map(n=>n.name).join(", ")}. Bring them in to reuse them anywhere and keep every link by its id.`)]),i("button",{type:"button",class:"ipm-btn","data-k":"ipm-migrate",onclick:()=>this._migrate(a)},[i("ha-icon",{icon:"mdi:tray-arrow-down"}),i("span",{text:"Bring them in"})])])]:[]),!A.loaded){this._grid.replaceChildren();return}if(!e.length){this._grid.replaceChildren(i("div",{class:"ipm-empty","data-k":"ipm-empty",style:"grid-column:1/-1"},[i("span",{class:"ipm-badge"},i("ha-icon",{icon:"mdi:card-multiple-outline"})),i("h3",{text:"No popups yet"}),i("p",{text:"A popup is a window of widgets and cards: a room, a security overview, a media corner. Make one, then let any card open it with a tap."}),i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-new-empty",onclick:()=>this._new()},[i("ha-icon",{icon:"mdi:plus"}),i("span",{text:"Create your first popup"})])]));return}if(!t.length){this._grid.replaceChildren(i("div",{class:"ipm-empty",style:"grid-column:1/-1"},[i("p",{text:"No popup matches your search."})]));return}this._grid.replaceChildren(...t.map((n,o)=>this._tile(n,o)))}_tile(e,t){let a=e.config,n=this._usage[e.id]||[],o=$e(a),s=Q(a),r=i("button",{type:"button",class:"ipm-thumb","aria-label":`Open ${a.name||"Popup"}`,"data-k":"ipm-open",onclick:()=>ee(e.id)},[this._mock(a),i("span",{class:"ipm-play"},[i("ha-icon",{icon:"mdi:eye-outline"}),i("span",{text:"Open"})])]);r.style.setProperty("--h",Ji(a.name||e.id));let d=U(a.image);d&&(r.dataset.pic="",r.style.backgroundImage=`url("${d.replace(/["\\]/g,"")}")`);let c=[`${o} ${o===1?"card":"cards"}`,s.length>1?`${s.length} ${a.layout==="tabs"?"tabs":"pages"}`:Qi.single,_i[a.size]||_i.medium].join(" · "),p=i("div",{class:"ipm-used","data-k":"ipm-used"},this._usageRead?n.length?n.slice(0,3).map(f=>i("span",{class:"ipm-chip",title:f.name},[i("ha-icon",{icon:"mdi:view-dashboard-outline"}),i("span",{text:f.name})])).concat(n.length>3?[i("span",{class:"ipm-chip",text:`+${n.length-3}`})]:[]):[i("span",{class:"ipm-chip ipm-chip--idle",text:"Not on a dashboard yet"}),...this._select?[]:[i("button",{type:"button",class:"ipm-addto","data-k":"ipm-addto",onclick:()=>this._add(e.id)},[i("ha-icon",{icon:"mdi:plus"}),i("span",{text:"Add to dashboard"})])]]:[]),g=this._select?[i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-choose",onclick:()=>{let f=this._select;this.close(),f(e.id)}},[i("ha-icon",{icon:"mdi:check"}),i("span",{text:"Choose"})]),i("span",{class:"ipm-sp"}),i("button",{type:"button",class:"ipm-ib",title:"Edit","aria-label":`Edit ${a.name}`,"data-k":"ipm-edit",onclick:()=>this._edit(e.id)},i("ha-icon",{icon:"mdi:pencil-ruler"}))]:[i("button",{type:"button",class:"ipm-btn",title:"Edit","aria-label":`Edit ${a.name}`,"data-k":"ipm-edit",onclick:()=>this._edit(e.id)},[i("ha-icon",{icon:"mdi:pencil-ruler"}),i("span",{text:"Edit"})]),i("span",{class:"ipm-sp"})];return g.push(...this._select?[]:[i("button",{type:"button",class:"ipm-ib",title:"Add to a dashboard","aria-label":`Add ${a.name} to a dashboard`,"data-k":"ipm-add",onclick:()=>this._add(e.id)},i("ha-icon",{icon:"mdi:view-dashboard-outline"}))],...this._select||!n.length?[]:[i("button",{type:"button",class:"ipm-ib",title:"Move to another page","aria-label":`Move ${a.name} to another page`,"data-k":"ipm-move",onclick:()=>this._move([e.id])},i("ha-icon",{icon:"mdi:folder-move-outline"}))],i("button",{type:"button",class:"ipm-ib",title:"Rename","aria-label":`Rename ${a.name}`,"data-k":"ipm-rename",onclick:()=>this._rename(e.id)},i("ha-icon",{icon:"mdi:form-textbox"})),i("button",{type:"button",class:"ipm-ib",title:"Duplicate","aria-label":`Duplicate ${a.name}`,"data-k":"ipm-dup",onclick:()=>this._dup(e.id)},i("ha-icon",{icon:"mdi:content-copy"})),i("button",{type:"button",class:"ipm-ib ipm-ib--del",title:"Delete","aria-label":`Delete ${a.name}`,"data-k":"ipm-del",onclick:()=>this._del(e.id)},i("ha-icon",{icon:"mdi:trash-can-outline"}))),i("article",{class:"ipm-tile","data-k":"ipm-tile","data-id":e.id,"data-sel":this._current===e.id,style:`animation-delay:${Math.min(t,12)*25}ms`},[r,i("div",{class:"ipm-body"},[i("div",{class:"ipm-name"},[i("ha-icon",{icon:a.icon||"mdi:card-multiple-outline"}),i("span",{text:a.name||"Popup","data-k":"ipm-name"})]),i("div",{class:"ipm-meta",text:`${c} · changed ${Zi(e.updated)}`}),p]),i("div",{class:"ipm-acts"},g)])}_mock(e){let t=Q(e),a=t[0]||{cards:[]},n=(a.cards||[]).filter(r=>r&&(r.card||r.widget)).slice(0,14),o=i("div",{class:"ipm-mock"},[i("div",{class:"ipm-mhead"},[i("ha-icon",{icon:e.icon||"mdi:card-multiple-outline"}),i("i")])]);t.length>1&&e.layout==="tabs"&&o.append(i("div",{class:"ipm-mtabs"},t.slice(0,5).map(()=>i("i"))));let s=i("div",{class:"ipm-mgrid"});return n.forEach(r=>{let d=V.includes(r.columns)?r.columns:12,c=Math.min(6,Math.max(1,Math.round((r.rows||(r.widget?Z[r.widget.type]||4:2))/2)));s.append(i("i",{style:`--s:${d};--r:${c}`,"data-w":!!r.widget}))}),o.append(n.length?s:i("div",{class:"ipm-mempty"})),o}_toast(e){this._toastEl&&this._toastEl.remove(),this._toastEl=i("div",{class:"ipm-toast",role:"status","data-k":"ipm-toast",text:e}),this._shell.append(this._toastEl),clearTimeout(this._tt),this._tt=setTimeout(()=>{this._toastEl&&this._toastEl.remove(),this._toastEl=null},3600)}_studio(e,t,a=null,n=!1){Te({config:e,fresh:n,hass:this.hass,popupId:a,...a?{onDelete:()=>this._del(a)}:{},onSave:async o=>{let{type:s,...r}=o,d=t(r);this._pending=d;let c=await d;(!c||!c.ok)&&this._toast(c&&c.error==="conflict"?"This popup was changed elsewhere — open it again to see the latest version.":c&&c.error==="name_taken"?"Not saved: another popup already has this name.":`Not saved: ${c&&(c.detail||c.error)||"unknown error"}`)},onClose:async()=>{this._draw();let o=this._pending;this._pending=null,await Promise.resolve(o).catch(()=>{});let s=this._created;this._created=null,s&&A.get(s)&&!this._select&&(this._loadUsage(),this._afterCreate(s))}})}_new(){this._studio({...xi,name:A.freeName(xi.name),pages:[{id:"p1",label:"Page 1",cards:[]}]},async e=>{let t=await A.save(this.hass,null,e);return t&&t.ok&&(this._toast(`“${t.popup.config.name}” created`),this._created=t.popup.id),t},null,!0)}_edit(e){let t=A.get(e);t&&this._studio(JSON.parse(JSON.stringify(t.config)),async a=>{let n=await A.save(this.hass,e,a,t.revision);return n&&n.ok&&this._toast("Saved — every card that opens it shows the change"),n},e)}async _dup(e){let t=A.get(e);if(!t)return;let a=A.freeName(`${String(t.config.name||"Popup").slice(0,49)} (copy)`),n=await A.save(this.hass,null,{...JSON.parse(JSON.stringify(t.config)),name:a});this._toast(n&&n.ok?`“${a}” added`:"Not duplicated")}_ask(e,t,a,n){this._closeAsk();let o=i("div",{class:"ipm-card",role:"dialog","aria-label":e},[i("h3",{text:e}),...t?[i("p",{text:t})]:[],...a,i("div",{class:"ipm-row"},n)]);this._askEl=i("div",{class:"ipm-ask","data-k":"ipm-ask",onclick:r=>{r.target===this._askEl&&this._closeAsk()}},o),this._shell.append(this._askEl);let s=o.querySelector("input[type=text], .ipm-pri, .ipm-danger");return s&&setTimeout(()=>s.focus(),30),o}async _afterCreate(e){let t=await Re(this.hass),a=t.find(d=>d.ok&&De(d)),n=!1;try{n=localStorage.getItem(vi)==="1"}catch{n=!1}if(a||n){this._add(e,!0);return}try{localStorage.setItem(vi,"1")}catch{}let o=(A.get(e)||{config:{}}).config.name||"Popup",s=i("p",{class:"ipm-taken",role:"alert","data-k":"ipm-page-error",hidden:!0}),r=i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-page-ok",text:"Make the Popups page",onclick:async()=>{r.disabled=!0,s.hidden=!0;try{let d=await ht(this.hass,{fresh:"Popups",...Ot},{type:"custom:iniqdash-popup",popup_id:e});this._closeAsk(),this._loadUsage(),this._ask("Your Popups page is ready",`“Popups” is in the sidebar with “${o}” on it. New popups are offered a place there too.`,[],[i("button",{type:"button",class:"ipm-btn",text:"Stay here",onclick:()=>this._closeAsk()}),i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-page-open",text:"Open it",onclick:()=>{this.close(),je(`/${d.url_path}/${d.path}`)}})])}catch(d){r.disabled=!1,s.hidden=!1,s.textContent=`Not made: ${d&&(d.message||d.code)||"Home Assistant refused"}. Nothing was changed.`}}});this._ask("Keep your popups on a page of their own?",null,[i("div",{class:"ipm-why"},[i("p",{text:"A popup does not have to sit on your dashboard. Any widget or card there can open it with a tap."}),i("p",{text:"A Popups page in the sidebar keeps every popup in one place: each one has its button there, to open, check and edit it. Your own dashboards stay as they are."})]),s],[i("button",{type:"button",class:"ipm-btn","data-k":"ipm-page-no",text:"Not now",onclick:()=>this._closeAsk()}),i("button",{type:"button",class:"ipm-btn","data-k":"ipm-page-other",text:"Choose a dashboard",onclick:()=>this._add(e,!0)}),r])}async _move(e){if(!e.length)return;let t=e.length>1,a=t?"":(A.get(e[0])||{config:{}}).config.name||"Popup",n="__new",o=h=>h.type==="custom:iniqdash-popup"&&e.includes(h.popup_id),s=i("select",{"aria-label":"Move to","data-k":"ipm-move-dash",disabled:!0},i("option",{text:"Reading your dashboards…"})),r=i("select",{"aria-label":"View","data-k":"ipm-move-view"}),d=i("input",{type:"text",maxlength:"40",value:"Popups","aria-label":"New page name","data-k":"ipm-move-newname"}),c=i("label",{class:"ipm-field"},[i("span",{text:"View"}),r]),p=i("label",{class:"ipm-field",hidden:!0},[i("span",{text:"New page name"}),d]),g=i("p",{class:"ipm-hint","data-k":"ipm-move-from",text:"Looking where the buttons are…"}),x=i("p",{class:"ipm-taken",role:"alert","data-k":"ipm-move-error",hidden:!0}),f=[],q=()=>{let h=f.find(v=>(v.url_path||"")===s.value);if(p.hidden=s.value!==n,c.hidden=s.value===n,r.replaceChildren(),!h)return;let y=ct(h.config);y.forEach(v=>r.append(i("option",{value:String(v.index),text:v.kind?v.title:`${v.title} — cannot hold more cards`,disabled:!v.kind||void 0})));let _=y.find(v=>v.kind);_&&(r.value=String(_.index))};s.addEventListener("change",q);let u=i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-move-ok",disabled:!0,text:"Move",onclick:async()=>{x.hidden=!0,u.disabled=!0;try{let h=[];for(let E of f.filter(M=>M.ok)){let M=await this.hass.callWS({type:"lovelace/config",url_path:E.url_path,force:!0}),I=_e(M,o);I.removed.length&&h.push({d:E,...I})}let y={};for(let E of h)for(let M of E.removed)y[M.popup_id]||(y[M.popup_id]=M);let _=e.map(E=>y[E]||{type:"custom:iniqdash-popup",popup_id:E}),v=f.find(E=>(E.url_path||"")===s.value),k=s.value===n?{fresh:d.value.trim()||"Popups",...Ot}:{url_path:v.url_path,view:Number(r.value),joinLast:De(v),prepare:E=>_e(E,o).config},$=await Kt(this.hass,k,_);for(let E of h){if(s.value!==n&&(E.d.url_path||"")===s.value)continue;let M=await this.hass.callWS({type:"lovelace/config",url_path:E.d.url_path,force:!0});await this.hass.callWS({type:"lovelace/config/save",url_path:E.d.url_path,config:_e(M,o).config})}this._closeAsk(),this._loadUsage();let C=s.value===n?k.fresh:s.options[s.selectedIndex].text;this._ask(t?`Moved to ${C}`:`“${a}” is on ${C}`,t?"Every popup has its button there now.":"Its button moved there.",[],[i("button",{type:"button",class:"ipm-btn",text:"Stay here",onclick:()=>this._closeAsk()}),i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-move-open",text:"Open it",onclick:()=>{this.close(),je(`/${$.url_path||"lovelace"}/${$.path}`)}})])}catch(h){u.disabled=!1,x.hidden=!1,x.textContent=`Not moved: ${h&&(h.message||h.code)||"Home Assistant refused"}.`}}});this._ask(t?"Move all popups to one page":`Move “${a}” to another page`,t?"Every popup's button goes to the page you choose and comes off the dashboards it was on. Widgets that open a popup with a tap keep doing so.":"Its button goes to the page you choose and comes off the dashboards it was on. Widgets that open it with a tap keep doing so.",[i("label",{class:"ipm-field"},[i("span",{text:"Move to"}),s]),c,p,g,x],[i("button",{type:"button",class:"ipm-btn","data-k":"ipm-move-cancel",text:"Cancel",onclick:()=>this._closeAsk()}),u]),f=await Re(this.hass);let w=f.filter(h=>h.ok).map(h=>({d:h,n:_e(h.config,o).removed.length})).filter(h=>h.n);g.textContent=w.length?`Taken off: ${w.map(h=>`${h.d.title}${h.n>1?` (${h.n})`:""}`).join(", ")}.`:t?"None of them has a button on a dashboard yet: each gets one there.":"It has no button on a dashboard yet: it gets one there.";let m=f.filter(h=>h.ok),b=m.find(De);s.replaceChildren(...f.map(h=>i("option",{value:h.url_path||"",text:h.ok?h.title:`${h.title} — ${h.why}`,disabled:!h.ok||void 0})),i("option",{value:n,text:"+ New Popups page…"})),s.value=b?b.url_path:n,s.disabled=!1,u.disabled=!1,q()}_add(e,t=!1){let a=A.get(e);if(!a)return;let n="__new",o=a.config.name||"Popup",s=i("select",{"aria-label":"Dashboard","data-k":"ipm-add-dash",disabled:!0},i("option",{text:"Reading your dashboards…"})),r=i("select",{"aria-label":"View","data-k":"ipm-add-view"}),d=i("input",{type:"text",maxlength:"40",value:"Popups","aria-label":"New dashboard name","data-k":"ipm-add-newname"}),c=i("label",{class:"ipm-field"},[i("span",{text:"View"}),r]),p=i("label",{class:"ipm-field",hidden:!0},[i("span",{text:"New dashboard name"}),d]),g=i("p",{class:"ipm-hint","data-k":"ipm-add-note"}),x=i("p",{class:"ipm-taken",role:"alert","data-k":"ipm-add-error",hidden:!0}),f=[],q=()=>{let w=f.find(h=>(h.url_path||"")===s.value);if(p.hidden=s.value!==n,c.hidden=s.value===n,r.replaceChildren(),!w){g.textContent="A new dashboard is made in the sidebar, with this popup's button on it.";return}let m=ct(w.config);m.forEach(h=>r.append(i("option",{value:String(h.index),text:h.kind?h.title:`${h.title} — cannot hold more cards`,disabled:!h.kind||void 0})));let b=m.find(h=>h.kind);b&&(r.value=String(b.index)),g.textContent=b?"Its button is added at the bottom of the view. Move or resize it there afterwards with Home Assistant's editor.":"This dashboard has no view that can take a card — choose another or a new dashboard."};s.addEventListener("change",q);let u=i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-add-ok",disabled:!0,text:"Add to dashboard",onclick:async()=>{x.hidden=!0,u.disabled=!0;try{let w=f.find(y=>(y.url_path||"")===s.value),m=s.value===n?{fresh:d.value.trim()||"Popups",...Ot}:{url_path:w.url_path,view:Number(r.value)};if(m.view!==void 0&&Number.isNaN(m.view))throw new Error("choose a view");w&&De(w)&&(m.joinLast=!0);let b=await ht(this.hass,m,{type:"custom:iniqdash-popup",popup_id:e});this._closeAsk(),this._loadUsage();let h=s.value===n?m.fresh:s.options[s.selectedIndex].text;this._ask(`“${o}” is on ${h}`,"Its button is on the dashboard now. Tapping it opens the popup.",[],[i("button",{type:"button",class:"ipm-btn",text:"Stay here",onclick:()=>this._closeAsk()}),i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-add-open",text:"Open the dashboard",onclick:()=>{this.close(),je(`/${b.url_path||"lovelace"}/${b.path}`)}})])}catch(w){u.disabled=!1,x.hidden=!1,x.textContent=`Not added: ${w&&(w.message||w.code)||"Home Assistant refused"}. Nothing was changed.`}}});this._ask(t?`Put “${o}” on a dashboard?`:`Add “${o}” to a dashboard`,"It gets a Popup card: a button on the dashboard that opens it. The popup stays linked, so changes you make here show everywhere.",[i("label",{class:"ipm-field"},[i("span",{text:"Dashboard"}),s]),c,p,g,x],[i("button",{type:"button",class:"ipm-btn","data-k":"ipm-add-cancel",text:t?"Not now":"Cancel",onclick:()=>this._closeAsk()}),u]),Re(this.hass).then(w=>{f=w;let m=w.filter(h=>h.ok);s.replaceChildren(...w.map(h=>i("option",{value:h.url_path||"",text:h.ok?h.title:`${h.title} — ${h.why}`,disabled:!h.ok||void 0})),i("option",{value:n,text:"+ New dashboard…"}));let b=m.find(De);s.value=b?b.url_path:m.length?m[0].url_path||"":n,s.disabled=!1,u.disabled=!1,q()})}_closeAsk(){this._askEl&&(this._askEl.remove(),this._askEl=null)}_rename(e){let t=A.get(e);if(!t)return;let a=i("input",{type:"text",maxlength:"60",value:t.config.name||"","aria-label":"Name","data-k":"ipm-rename-input"}),n=i("p",{class:"ipm-taken","data-k":"ipm-rename-taken",role:"alert",hidden:!0});a.addEventListener("input",()=>{n.hidden=!0});let o=async()=>{let s=a.value.trim();if(!s){a.focus();return}if(A.taken(s,e)){n.hidden=!1,n.textContent=`Another popup is already called “${s}”.`,a.focus(),a.select();return}let r=await A.save(this.hass,e,{...t.config,name:s},t.revision);this._closeAsk(),this._toast(r&&r.ok?"Renamed — its cards and taps stay linked":r&&r.error==="name_taken"?"Not renamed: another popup already has this name":"Not renamed")};a.addEventListener("keydown",s=>{s.key==="Enter"&&o()}),this._ask("Rename popup","Cards and taps that open it keep working: they know it by its id, not its name.",[a,n],[i("button",{type:"button",class:"ipm-btn",onclick:()=>this._closeAsk(),text:"Cancel"}),i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-rename-ok",onclick:o,text:"Rename"})])}async _del(e){let t=A.get(e);if(!t)return;let a=await A.usage(this.hass);a&&a.usage&&(this._usage=a.usage,this._legacy=a.legacy||[],this._usageRead=!0);let n=this._usage[e]||[],o=t.config.name||"Popup";if(!n.length){this._ask(`Delete “${o}”?`,"No dashboard uses it. This cannot be undone.",[],[i("button",{type:"button",class:"ipm-btn",onclick:()=>this._closeAsk(),text:"Cancel"}),i("button",{type:"button",class:"ipm-btn ipm-danger","data-k":"ipm-del-ok",onclick:async()=>{let p=await A.remove(this.hass,e);this._closeAsk(),this._toast(p&&p.ok?`“${o}” deleted`:p&&p.error==="in_use"?"It was just added to a dashboard — try again":"Not deleted")},text:"Delete"})]);return}let s=A.all().filter(p=>p.id!==e),r=i("select",{"aria-label":"Replacement popup","data-k":"ipm-del-with"},s.map(p=>i("option",{value:p.id,text:p.config.name||"Popup"}))),d=(p,g,x,f,q)=>i("label",{class:"ipm-opt"},[i("input",{type:"radio",name:"ipm-res",value:p,checked:q,"data-k":`ipm-res-${p}`}),i("b",{text:g}),i("small",{text:x}),...f?[f]:[]]),c=this._ask(`“${o}” is in use`,`It is opened from ${n.length===1?"this dashboard":`these ${n.length} dashboards`}. Choose what happens to its cards and taps:`,[i("div",{class:"ipm-dash"},n.map(p=>i("span",{class:"ipm-chip"},[i("ha-icon",{icon:"mdi:view-dashboard-outline"}),i("span",{text:p.name})]))),i("div",{class:"ipm-opts"},[...s.length?[d("replace","Use another popup instead","Every card and tap that opened it opens the popup you choose.",r,!0)]:[],d("unlink","Take its cards off the dashboards","Its popup cards are removed; taps that opened it do nothing.",null,!s.length),d("keep","Leave the dashboards as they are","Its cards show “This popup was removed” until you choose another one.",null,!1)])],[i("button",{type:"button",class:"ipm-btn",onclick:()=>this._closeAsk(),text:"Cancel"}),i("button",{type:"button",class:"ipm-btn ipm-danger","data-k":"ipm-del-ok",onclick:async()=>{let p=(c.querySelector("input[name=ipm-res]:checked")||{}).value||"keep",g=await A.remove(this.hass,e,p==="replace"?{replace:r.value}:p==="unlink"?{unlink:!0}:{force:!0});this._closeAsk(),this._toast(g&&g.ok?p==="replace"?`“${o}” deleted — its links now open “${(A.get(r.value)||{config:{}}).config.name}”`:`“${o}” deleted`:"Not deleted"),this._loadUsage()},text:"Delete"})])}_migrate(e){this._ask(`Bring in ${e} popup ${e===1?"card":"cards"}?`,"Each one becomes a popup here, keeping everything it shows. Its card then opens it by its id, and widget taps that named it are linked the same way. A copy of every dashboard is kept before it is changed.",[],[i("button",{type:"button",class:"ipm-btn",onclick:()=>this._closeAsk(),text:"Not now"}),i("button",{type:"button",class:"ipm-btn ipm-pri","data-k":"ipm-migrate-ok",onclick:async()=>{let t=await A.migrate(this.hass);this._closeAsk(),await A.ready(this.hass),this._toast(t&&t.popups!==void 0?`${t.popups} ${t.popups===1?"popup":"popups"} brought in${t.failed&&t.failed.length?` · ${t.failed.length} could not be`:""}`:"Nothing was changed"),this._loadUsage()},text:"Bring them in"})])}};customElements.get("iniqdash-popup-manager")||customElements.define("iniqdash-popup-manager",Rt);function de(l={}){let e=document.createElement("iniqdash-popup-manager"),t=document.querySelector("home-assistant");return(t&&t.shadowRoot?t.shadowRoot:document.body).append(e),e.start(l)}window.IniqPopupManager={open:de};var H=window.IniqStudioLibrary,jt=l=>String(l||"").replace(/^./,e=>e.toUpperCase()),lt=l=>ne(l).name,B=l=>JSON.stringify(l,(e,t)=>t&&typeof t=="object"&&!Array.isArray(t)?Object.fromEntries(Object.keys(t).sort().map(a=>[a,t[a]])):t),i=(l,e={},t=[])=>{let a=document.createElement(l);return Object.entries(e).forEach(([n,o])=>{o==null||o===!1||(n==="text"?a.textContent=o:n.startsWith("on")?a.addEventListener(n.slice(2),o):a.setAttribute(n,o===!0?"":o))}),(Array.isArray(t)?t:[t]).forEach(n=>n!=null&&a.append(n)),a};function ta(l,e){let t=(l.components||[]).find(r=>r.id===e.component)||{},a=(Fe[t.type]||[]).find(r=>r.key===e.key)||{type:"text"},n=t.config?t.config[e.key]:void 0,o={text:{}};if(a.type==="number"||a.type==="range")o={number:{mode:"box",...a.min!==void 0?{min:a.min}:{},...a.max!==void 0?{max:a.max}:{},...a.step?{step:a.step}:{}}};else if((a.type==="select"||a.type==="segmented")&&Array.isArray(a.options))o={select:{mode:"dropdown",options:a.options.map(r=>Array.isArray(r)?{value:String(r[0]),label:String(r[1])}:typeof r=="object"?{value:String(r.value),label:String(r.label??r.value)}:{value:String(r),label:String(r)})}};else if(a.type==="boolean"||a.type==="switch"||a.type==="toggle")o={boolean:{}};else if(a.type==="icon")o={icon:{}};else if(a.type==="artwork"||a.type==="image"||a.type==="picture"){let r=d=>d.split("/").pop().replace(/\.\w+$/,"").replace(/-/g," ").replace(/^./,c=>c.toUpperCase());o={select:{mode:"dropdown",custom_value:!0,options:[...typeof n=="string"&&!J.includes(n)?[n]:[],...J].map(d=>({value:d,label:J.includes(d)?r(d):d}))}}}let s=o.select&&o.select.custom_value?"A photo of the library — or your own: /local/<file> (a picture in Home Assistant's www folder) or an https:// address.":void 0;return{name:e.id,label:e.label,selector:o,dflt:n,help:s}}var ia=".iqed .actions,.iqed .mode{color:inherit}.iqed .hint,.iqed small{color:#a3a7b3}.iqed .btn{background:rgba(255,255,255,.05);color:#eceef2;border-color:rgba(255,255,255,.14)}.iqed .btn.primary{background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent}.iqed .pill{background:rgba(255,255,255,.08);color:#eceef2}.iqed .link{color:#93c5fd}.iqed .foot{border-top:1px solid rgba(255,255,255,.08);color:#a3a7b3}.iqed .sec{padding:4px 0 0}.iqed .note.warn{background:rgba(240,180,90,.14);color:#f6d39a}.iqed .filled{color:#eceef2}.iqed .allents{color:#eceef2}.iqed .more{color:#eceef2}";function dt(l,e){if(e&&!confirm("Choose something else for this card? What you set up here is removed from it."))return;let t={type:"custom:iniqdash-widget"};return l._sent=B(t),l.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})),t}var Ft=`.kind{display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:10px 10px 10px 12px;border-radius:12px;background:var(--secondary-background-color)}
  .kind__ic{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:10px;background:color-mix(in srgb,var(--primary-color) 16%,transparent);color:var(--primary-color);--mdc-icon-size:22px}
  .kind__t{flex:1;min-width:0;display:grid;line-height:1.3}.kind__t b{font-size:16px;font-weight:500}.kind__t small{font-size:13px;color:var(--secondary-text-color)}
  .start h2{margin:4px 0 2px;font-size:20px;font-weight:400}.start .lead2{margin:0 0 14px;color:var(--secondary-text-color);font-size:14px}
  .start h3{margin:18px 0 8px;font-size:14px;font-weight:500;color:var(--secondary-text-color);text-transform:uppercase;letter-spacing:.04em}
  .start input.q{width:100%;box-sizing:border-box;margin:0 0 10px;font:inherit;padding:10px 12px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)}
.stabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 0 12px;padding:2px 0}.stabs::-webkit-scrollbar{display:none}
  .stabs[data-over=r]{mask-image:linear-gradient(90deg,#000 85%,transparent)}.stabs[data-over=l]{mask-image:linear-gradient(90deg,transparent,#000 15%)}.stabs[data-over=lr]{mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
  .stab{flex:none;font:inherit;font-size:13px;font-weight:500;padding:7px 14px;border-radius:99px;border:1px solid var(--divider-color);background:none;color:var(--primary-text-color);cursor:pointer;white-space:nowrap}
  .stab[aria-selected=true]{background:var(--primary-color);border-color:var(--primary-color);color:var(--text-primary-color,#fff)}
  .ptiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;margin-bottom:6px}
  .ptile{display:grid;align-content:start;gap:3px;padding:6px 6px 10px;border-radius:14px;border:1px solid var(--divider-color,rgba(127,127,127,.25));background:var(--secondary-background-color,rgba(127,127,127,.06));color:var(--primary-text-color);font:inherit;text-align:left;cursor:pointer;min-width:0}
  .ptile:hover{border-color:var(--primary-color)}.ptile:focus-visible{outline:2px solid var(--primary-color);outline-offset:1px}
  .ptile b{font-weight:500;font-size:14px;padding:4px 4px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ptile small{font-size:12px;line-height:1.3;color:var(--secondary-text-color);padding:0 4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .pv{position:relative;height:150px;border-radius:10px;overflow:hidden;background:#0d0f15;display:flex;justify-content:center;align-items:flex-start;pointer-events:none}
  .pv__std{display:block;width:320px;zoom:.62;flex:none;margin-top:10px;overflow:hidden;border-radius:22px}
  .pv--card{background:transparent;align-items:center}.pv--card iniqdash-widget{display:block;width:100%;max-height:150px;overflow:hidden}
  .pv--more{align-items:center;background:color-mix(in srgb,var(--primary-color) 10%,transparent);color:var(--primary-color);--mdc-icon-size:36px}
  .opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
  .opt{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:12px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);font:inherit;text-align:left;cursor:pointer}
  .opt:hover{border-color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 5%,var(--card-background-color))}.opt:focus-visible{outline:2px solid var(--primary-color);outline-offset:1px}
  .opt svg,.opt ha-icon{flex:none;width:24px;height:24px;color:var(--primary-color);--mdc-icon-size:24px}
  .opt span{display:grid;gap:2px;min-width:0}.opt b{font-weight:500;font-size:14px}.opt small{font-size:12px;line-height:1.35;color:var(--secondary-text-color);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .opts.big{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.opts.big .opt{padding:14px}
  .opts.three{grid-template-columns:1fr;gap:10px}.opts.three .opt{padding:18px 16px;--mdc-icon-size:30px}.opts.three .opt b{font-size:16px}.opts.three .opt small{white-space:normal}
  .back{display:inline-flex;align-items:center;gap:6px;margin:0 0 6px;padding:6px 10px 6px 6px;border:0;border-radius:8px;background:none;color:var(--primary-color);font:inherit;font-weight:500;cursor:pointer;--mdc-icon-size:18px}.back:hover{background:var(--secondary-background-color)}
  .tsw{display:flex;align-items:center;gap:6px;margin:0 0 16px;flex-wrap:wrap}.tsw__l{font-size:14px;color:var(--secondary-text-color);margin-right:6px}
  .tsw__b{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:99px;border:1px solid var(--divider-color);background:none;color:var(--primary-text-color);font:inherit;font-size:14px;cursor:pointer;--mdc-icon-size:18px}
  .tsw__b[aria-checked="true"]{background:var(--primary-color);border-color:var(--primary-color);color:var(--text-primary-color,#fff)}
  .tsw__b:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}`,Ht=`:host{display:block}
  .note{display:flex;gap:10px;align-items:center;padding:12px 14px;margin:0 0 16px;border-radius:8px;border-left:4px solid var(--info-color,#039be5);background:color-mix(in srgb,var(--info-color,#039be5) 12%,transparent)}
  .note ha-icon{color:var(--info-color,#039be5)}.note.warn{border-color:var(--warning-color,#ffa600);background:color-mix(in srgb,var(--warning-color,#ffa600) 12%,transparent)}.note.warn ha-icon{color:var(--warning-color,#ffa600)}
  .field{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 12px 8px 8px;margin:0 0 8px;border:0;border-bottom:1px solid var(--secondary-text-color);border-radius:4px 4px 0 0;
    background:var(--mdc-text-field-fill-color,var(--secondary-background-color));color:var(--primary-text-color);font:inherit;text-align:left;cursor:pointer;box-sizing:border-box}
  .field:hover{border-bottom-color:var(--primary-text-color)}.field:focus-visible{outline:2px solid var(--primary-color)}
  .field .mini{flex:none;width:44px;height:44px;display:grid;place-items:center;overflow:hidden;border-radius:8px;background:var(--card-background-color);pointer-events:none}
  .field .mini iniqdash-widget{width:44px;display:block}.field .mini ha-icon{color:var(--secondary-text-color)}
  .field .txt{flex:1;min-width:0;display:grid}.field small{font-size:12px;color:var(--secondary-text-color)}.field .nm{font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .field.empty .nm{color:var(--secondary-text-color)}.field .chev{color:var(--secondary-text-color)}
  .bar{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin:0 0 16px;font-size:13px}.hint{color:var(--secondary-text-color);font-size:13px}
  .pill{font-size:12px;font-weight:500;padding:2px 10px;border-radius:99px;background:var(--secondary-background-color)}.pill.on{background:color-mix(in srgb,var(--primary-color) 16%,transparent);color:var(--primary-color)}
  .more{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}.more .link{display:inline-flex;align-items:center;gap:6px;--mdc-icon-size:18px}
  button.link{font:inherit;font-weight:500;padding:6px 10px;border-radius:18px;border:0;background:none;color:var(--primary-color);cursor:pointer}button.link:hover{background:color-mix(in srgb,var(--primary-color) 10%,transparent)}
  ha-expansion-panel,details.panel{display:block;margin:0 0 12px;--expansion-panel-summary-padding:0 12px;--expansion-panel-content-padding:0}
  details.panel{border:1px solid var(--divider-color);border-radius:12px}details.panel summary{display:flex;gap:12px;align-items:center;min-height:48px;padding:0 12px;font-weight:500;cursor:pointer}
  ha-expansion-panel ha-icon[slot=leading-icon]{color:var(--secondary-text-color);margin-right:4px}
  .sec{padding:8px 12px 12px}.filled.iq-mismatch{background:color-mix(in srgb,var(--warning-color,#f0b45a) 16%,transparent)}.filled{margin:0 0 10px;padding:8px 10px;border-radius:8px;font-size:13px;background:color-mix(in srgb,var(--success-color,#43a047) 12%,transparent)}
  .allents{display:flex;gap:8px;align-items:center;margin:10px 2px 0;font-size:13px;color:var(--secondary-text-color);cursor:pointer}
  .row{display:grid;gap:6px;margin:0 0 12px}select{font:inherit;padding:10px;border-radius:8px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)}
  dialog.chooser{width:min(760px,calc(100vw - 32px));max-height:min(80vh,760px);padding:0;border:0;border-radius:var(--ha-dialog-border-radius,24px);background:var(--card-background-color,#fff);color:var(--primary-text-color);
    display:grid;grid-template-rows:auto auto auto 1fr;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,.3)}
  dialog.chooser:not([open]){display:none}dialog.chooser::backdrop{background:rgba(0,0,0,.45)}
  .dhead{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 8px 24px;font-size:20px}.dhead b{font-weight:400}
  .x{border:0;background:none;color:var(--primary-text-color);cursor:pointer;padding:8px;border-radius:50%}.x:hover{background:var(--secondary-background-color)}
  dialog.chooser input{margin:0 24px 10px;font:inherit;padding:12px;border-radius:8px;border:1px solid var(--divider-color);background:var(--secondary-background-color);color:var(--primary-text-color)}
  .chips{display:flex;gap:6px;flex-wrap:wrap;padding:0 24px 12px}
  .chip{font:inherit;font-size:13px;padding:6px 12px;border-radius:99px;border:1px solid var(--divider-color);background:none;color:var(--primary-text-color);cursor:pointer}
  .chip[aria-selected=true]{background:color-mix(in srgb,var(--primary-color) 16%,transparent);border-color:var(--primary-color);color:var(--primary-color);font-weight:500}
  .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px;overflow:auto;padding:4px 24px 24px;align-content:start}
  .tile{display:grid;align-content:start;gap:4px;padding:8px;border-radius:12px;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);cursor:pointer;text-align:left;font:inherit;font-size:13px}
  .tile:hover{border-color:var(--primary-color)}.tile[aria-pressed=true]{border:2px solid var(--primary-color);padding:7px}.tile .thumb{pointer-events:none;overflow:hidden;border-radius:8px;max-height:124px}
  .tile .nm{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .cl{color:var(--secondary-text-color);font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .unsaved{padding:12px;margin:0 0 12px;border-radius:10px;border:1px solid var(--warning-color,#f59e0b);background:var(--secondary-background-color)}.unsaved p{margin:0}
  .unsaved button{font:inherit;padding:6px 12px;border-radius:18px;border:1px solid var(--divider-color);background:none;color:var(--primary-color);cursor:pointer}
  .btn{display:inline-flex;align-items:center;gap:8px;font:inherit;font-weight:500;font-size:14px;padding:8px 16px 8px 12px;border-radius:20px;border:1px solid var(--divider-color);background:none;color:var(--primary-color);cursor:pointer;--mdc-icon-size:18px}
  .btn:hover{background:color-mix(in srgb,var(--primary-color) 8%,transparent)}.btn:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .btn.primary{border-color:transparent;background:var(--primary-color);color:var(--text-primary-color,#fff)}.btn.primary:hover{background:color-mix(in srgb,var(--primary-color) 86%,#000)}
  .actions{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;margin:4px 0 16px}.mode{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:13px}
  .pill{display:inline-flex;align-items:center;gap:4px;--mdc-icon-size:14px}
  .hero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 170px;gap:16px;align-items:center;margin:4px 0 16px;padding:20px;border-radius:16px;overflow:hidden;color:#fff;
    background:radial-gradient(120% 140% at 100% 0%,#3b82f6 0%,transparent 55%),linear-gradient(135deg,#0f172a 0%,#1e1b4b 60%,#312e81 100%);box-shadow:0 6px 18px rgba(15,23,42,.25)}
  .hero .intro{position:relative;z-index:1}.hero .logo{display:flex;align-items:center;gap:8px;font-size:20px;--mdc-icon-size:26px}.hero .logo ha-icon{color:#93c5fd}
  .hero p{margin:8px 0 16px;font-size:14px;line-height:1.45;color:rgba(255,255,255,.78)}.hero .go{display:flex;flex-wrap:wrap;gap:8px}
  .hero .btn.primary{background:#fff;color:#1e1b4b}.hero .btn.primary:hover{background:#e0e7ff}.hero .btn.ghost{color:#fff;border-color:rgba(255,255,255,.35)}.hero .btn.ghost:hover{background:rgba(255,255,255,.1)}
  .stack{position:relative;height:150px;pointer-events:none}
  .stack .card{position:absolute;top:50%;left:50%;width:84px;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,.45);transform-origin:50% 100%}
  .stack .card iniqdash-widget{display:block;width:84px}
  .stack .card:nth-child(1){transform:translate(-88%,-55%) rotate(-10deg)}.stack .card:nth-child(2){transform:translate(-50%,-62%);z-index:2}.stack .card:nth-child(3){transform:translate(-12%,-55%) rotate(10deg)}
  @media (max-width:520px){.hero{grid-template-columns:1fr}.stack{display:none}}
  .hello{display:flex;align-items:center;gap:14px;margin:2px 0 14px}.hello h2{margin:0}.hello .lead2{margin:2px 0 0}
  .hello-badge{flex:none;width:48px;height:48px;border-radius:14px;display:grid;place-items:center;color:var(--text-primary-color,#fff);--mdc-icon-size:26px;
    background:linear-gradient(135deg,var(--primary-color),color-mix(in srgb,var(--primary-color) 55%,#7c4dff))}
  .opts.three-s{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0 0 14px}.opts.three-s .opt{padding:10px;--mdc-icon-size:22px}.opts.three-s .opt b{font-size:13.5px}
  .opts.three-s .opt small{white-space:normal;font-size:12px}
  @media (max-width:600px){.opts.three-s{grid-template-columns:1fr}.opts.three-s .opt{padding:14px;--mdc-icon-size:26px}.opts.three-s .opt b{font-size:15px}}
  .hello-links{display:flex;flex-wrap:wrap;gap:6px 18px;margin:4px 0 8px}
  .hello-links a,.hello-links .linkb{display:inline-flex;align-items:center;gap:6px;color:var(--primary-color);font:inherit;font-weight:500;font-size:14px;text-decoration:none;border:0;background:none;padding:6px 0;cursor:pointer;--mdc-icon-size:18px}
  .info{margin:0 0 12px;padding:12px 16px;border-radius:12px;border-left:4px solid var(--primary-color);background:color-mix(in srgb,var(--primary-color) 7%,transparent)}
  .info .ttl{display:flex;align-items:center;gap:8px;--mdc-icon-size:20px}.info .ttl ha-icon{color:var(--primary-color)}
  .info ul{margin:8px 0 0;padding-left:20px;font-size:14px;line-height:1.5;color:var(--secondary-text-color)}
  .foot{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin:12px 0 0;padding:8px 8px 8px 14px;border-radius:99px;background:var(--secondary-background-color);font-size:13px}
  .foot .brand{display:flex;align-items:center;gap:6px;font-weight:600;--mdc-icon-size:16px}.foot .brand ha-icon{color:var(--primary-color)}
  .foot .ver{padding:2px 10px;border-radius:99px;background:var(--primary-color);color:var(--text-primary-color,#fff);font-size:12px;font-weight:600}`,pt=class extends HTMLElement{disconnectedCallback(){this._choiceH&&(window.removeEventListener("iniqdash-start-choice",this._choiceH),this._choiceH=null)}connectedCallback(){this._choices&&!this._choiceH&&(this._choiceH=e=>{this.isConnected&&this._choices&&this._choices[e.detail]&&this._choices[e.detail]()},window.addEventListener("iniqdash-start-choice",this._choiceH))}constructor(){super(),this._open={entities:!0,settings:!1},this._device=null,this._filled=null}setConfig(e){let t=this._sent!==void 0&&B(e)===this._sent;this._config={...e},!t&&this._render()}set hass(e){let t=!this._hass;this._hass=e,this._forms&&this._forms.forEach(a=>{a.hass=e}),t&&this._render()}async _def(e){if(e.detached&&e.definition)return e.definition;if(e.widget){await H.ready();let t=H.get(e.widget);return t?t.definition:null}if(e.design)try{return await pe(e.design)}catch{return null}return null}_standard(e){let t=this._config,a=(s,r,d)=>{let c={...this._config,standard:s,rows:r};c.rows===void 0&&delete c.rows,this._config=c,this._sent=B(c),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:c},bubbles:!0,composed:!0})),d&&this._render()},n=()=>{let s=t.standard;dt(this,!!(s.entity||s.name||s.climate||(s.devices||[]).length))&&(this._config={type:"custom:iniqdash-widget"},this._render())},o=tt({hass:this._hass,widget:t.standard,rows:t.rows,onChange:a,top:{onChange:n}});this._forms.push(...o.forms),e.push(i("div",{"data-k":"iq-standard"},o.el)),e.push(i("div",{class:"foot"},[i("span",{class:"brand"},[i("ha-icon",{icon:"mdi:view-dashboard-variant-outline"}),i("span",{text:"IniqDash widget"})]),i("span",{class:"ver",text:`v${X}`})])),this.shadowRoot.replaceChildren(...e)}async _render(){if(!this._config||!this._hass)return;let e=this._token=Symbol("render");this._hass.connection&&await H.attach(this._hass.connection);let t=this._config,a=await this._def(t),n=await Promise.race([customElements.whenDefined("ha-form").then(()=>!0),new Promise(m=>setTimeout(()=>m(!1),1500))]);if(e!==this._token)return;this.shadowRoot||this.attachShadow({mode:"open"});let o=this.shadowRoot,s=!!(this._hass.user&&this._hass.user.is_admin);this._forms=[];let r=i("style",{text:Ht+Ft}),d=[r];if(t.standard){if(await Ie(this._hass),e!==this._token)return;this._standard(d);return}if(!t.widget&&!t.design&&!(t.detached&&t.definition)){await this._start(d,s,e);return}r.textContent+=xe+ia;let c=i("div",{class:"iqed","data-k":"iq-anim-editor"}),p=d;d.length=0,p.push(r,c);let g=(...m)=>c.append(...m),x={push:g};g(Me({icon:"mdi:animation-play-outline",title:"Animated widget",sub:"Drawn in Widget Studio — choose which one below",onChange:()=>{dt(this,!0)&&(this._config={type:"custom:iniqdash-widget"},this._render())}}));let f=t.widget?H.get(t.widget):null;if(t.widget&&!f&&!t.detached&&x.push(i("div",{class:"note warn","data-k":"iq-pick-deleted"},[i("ha-icon",{icon:"mdi:alert-outline"}),i("b",{text:"This widget was deleted from the library — choose another one."})])),x.push(this._field(t,a)),t.widget){let m=i("div",{class:"actions"});s&&f&&m.append(i("button",{type:"button",class:"btn primary","data-k":"iq-open-studio",onclick:()=>this._openStudio(t.widget)},[i("ha-icon",{icon:"mdi:pencil-ruler"}),i("span",{text:"Edit in Widget Studio"})]));let b=i("div",{class:"mode"});t.detached?(b.append(i("span",{class:"pill","data-k":"iq-mode",text:"Detached"}),i("span",{class:"hint",text:"Keeps its own copy."})),f&&b.append(i("button",{type:"button",class:"link","data-k":"iq-link",text:"Link again",onclick:()=>this._set({detached:void 0,definition:void 0},!0)}))):(b.append(i("span",{class:"pill on","data-k":"iq-mode"},[i("ha-icon",{icon:"mdi:link-variant"}),i("span",{text:"Linked"})]),i("span",{class:"hint",text:"Follows every save."})),f&&b.append(i("button",{type:"button",class:"link","data-k":"iq-detach",text:"Detach",title:"Keep a copy on this card only",onclick:()=>this._set({detached:!0,definition:structuredClone(f.definition)},!0)}))),m.append(b),x.push(m)}else if(t.design&&s){let m=i("span",{class:"hint","data-k":"iq-adopt-msg",text:"An example — add it to your widgets to edit it in Widget Studio."}),b=i("button",{type:"button",class:"btn primary","data-k":"iq-adopt",onclick:async()=>{b.disabled=!0,m.textContent="Adding…";let h=await this._adopt(t.design);if(!h.ok){b.disabled=!1,m.textContent=`Not added: ${h.error||"unknown error"}`;return}this._set({widget:h.id,design:void 0},!0)}},[i("ha-icon",{icon:"mdi:plus-box-multiple-outline"}),i("span",{text:"Add to my widgets"})]);x.push(i("div",{class:"actions"},[b,m]))}let q=a&&window.IniqBinding?window.IniqBinding.slotsOf(a):[];if(q.length){let m=i("div",{class:"sec"}),b=this._filled;if(this._filled=null,b&&m.append(i("p",{class:"filled","data-k":"slots-filled",role:"status",text:b})),n){let y=await this._devices(q);if(e!==this._token)return;let _=document.createElement("ha-form");_.hass=this._hass;let v=q.length>1&&y.length>=1?[{name:"__device",selector:{select:{mode:"dropdown",options:y.map(L=>({value:L.id,label:L.name}))}}}]:[],k=!!this._allEntities,$=window.IniqHA,C=$&&$.fits?Object.values(this._hass.states).map(L=>({id:L.entity_id,domain:L.entity_id.split(".")[0],state:L.state,dc:(L.attributes||{}).device_class||null,unit:(L.attributes||{}).unit_of_measurement||null})):[],E=L=>{if(k)return{};if((L.numeric||L.units&&L.units.length||L.deviceClasses&&L.deviceClasses.length)&&C.length)return{include_entities:C.filter(N=>$.fits(N,L)).map(N=>N.id)};let z={...L.domains&&L.domains.length?{domain:L.domains}:{},...L.deviceClasses&&L.deviceClasses.length?{device_class:L.deviceClasses}:{}};return Object.keys(z).length?{filter:z}:{}};_.schema=[...v,...q.map(L=>({name:L.id,required:!!L.required,selector:{entity:E(L)}}))],_.data={...t.entities||{},...this._device?{__device:this._device}:{}},_.computeLabel=L=>L.name==="__device"?"Device — fills every entity below":(q.find(z=>z.id===L.name)||{}).label||L.name,_.dataset.k="iq-entities",_.addEventListener("value-changed",L=>this._entitiesChanged(L.detail.value||{},q,y)),this._forms.push(_),m.append(_);let M=i("label",{class:"allents","data-k":"iq-all-entities"},[i("input",{type:"checkbox",...k?{checked:!0}:{},onchange:L=>{this._allEntities=L.target.checked,this._render()}}),i("span",{text:"Show all entities (not only the kind each source expects)"})]);m.append(M);let I=q.map(L=>{let z=(t.entities||{})[L.id],N=z&&C.find(S=>S.id===z);return N&&C.length&&!$.fits(N,L)?`${L.label}: ${this._hass.states[z].attributes.friendly_name||z} is not ${$.expects(L)} — the widget may not show it correctly.`:null}).filter(Boolean);I.length&&m.append(i("p",{class:"filled iq-mismatch","data-k":"iq-mismatch",role:"status",text:I.join(" ")}))}else{let y=Object.keys(this._hass.states).sort();q.forEach(_=>{let v=i("select",{"data-slot":_.id},[i("option",{value:"",text:_.required?"— choose an entity —":"— none —"})]);y.filter(k=>this._allEntities||!_.domains||!_.domains.length||_.domains.includes(k.split(".")[0])).forEach(k=>v.append(i("option",{value:k,text:`${this._hass.states[k].attributes.friendly_name||k} (${k})`,selected:t.entities&&t.entities[_.id]===k}))),v.addEventListener("change",()=>{let k={...this._config.entities||{}};v.value?k[_.id]=v.value:delete k[_.id],this._set({entities:k})}),m.append(i("label",{class:"row"},[i("span",{text:_.label}),v]))})}let h=Object.values(t.entities||{}).filter(Boolean).length;x.push(this._section("iq-sec-entities","mdi:link-variant",`Entities: ${h} of ${q.length} chosen — a device fills them all`,m,this._open.entities!==!1))}let u=a&&Array.isArray(a.settings)?a.settings.map(m=>ta(a,m)):[];if(u.length&&n){let m=document.createElement("ha-form");m.hass=this._hass,m.schema=u.map(({name:b,selector:h})=>({name:b,selector:h})),m.data=Object.fromEntries(u.map(b=>[b.name,(t.settings||{})[b.name]??b.dflt])),m.computeLabel=b=>(u.find(h=>h.name===b.name)||{}).label||b.name,m.computeHelper=b=>(u.find(h=>h.name===b.name)||{}).help,m.dataset.k="iq-settings",m.addEventListener("value-changed",b=>{let h={};Object.entries(b.detail.value||{}).forEach(([y,_])=>{let v=u.find(k=>k.name===y);v&&_!==void 0&&_!==""&&_!==v.dflt&&(h[y]=_)}),this._set({settings:h})}),this._forms.push(m),x.push(this._section("iq-sec-settings","mdi:tune-variant","The settings this design offers for each card",i("div",{class:"sec"},m),!!this._open.settings))}if(a&&n){let m=t.popup&&t.popup.id?`p:${t.popup.id}`:t.popup&&t.popup.card?`c:${t.popup.card}`:t.popup&&t.popup.widget?`w:${t.popup.widget}`:t.popup&&t.popup.design?`d:${t.popup.design}`:"";await A.ready(this._hass);let b=A.all().map(S=>({value:`p:${S.id}`,label:S.config.name||"Popup"}));m.startsWith("p:")&&!b.some(S=>S.value===m)&&b.unshift({value:m,label:"A removed popup — choose another one"});let h=new Set(A.all().map(S=>String(S.config.name||"").trim().toLowerCase())),y=[...new Set((await Ve(this._hass)).map(S=>S.name.trim()))].filter(S=>!h.has(S.toLowerCase())).map(S=>({value:`c:${S}`,label:`${S} · popup card of this dashboard`}));m.startsWith("c:")&&!y.some(S=>S.value===m)&&!h.has(t.popup.card.trim().toLowerCase())&&y.unshift({value:m,label:`${t.popup.card} · popup card (not found on this dashboard)`});let _=m.startsWith("c:")?A.byName(t.popup.card):null,v=_?`p:${_.id}`:m,k=m.startsWith("w:")?[{value:m,label:`${(H.get&&H.get(t.popup.widget)||{}).definition?.meta?.name||t.popup.widget} · widget (earlier choice)`}]:m.startsWith("d:")?[{value:m,label:`${lt(t.popup.design)} · example (earlier choice)`}]:[],$=m?await this._def(t.popup):null;if(e!==this._token)return;let C=$&&window.IniqBinding?window.IniqBinding.slotsOf($):[],E=[{value:"none",label:"Nothing"},{value:"more-info",label:"More info (Home Assistant)"},{value:"popup",label:"Open the popup"}],M=document.createElement("ha-form");M.hass=this._hass,M.schema=[{name:"tap_action",selector:{select:{mode:"dropdown",options:E}}},{name:"double_tap_action",selector:{select:{mode:"dropdown",options:E}}},{name:"hold_action",selector:{select:{mode:"dropdown",options:E}}},{name:"__popup",selector:{select:{mode:"dropdown",options:[{value:"",label:b.length||y.length?'None — "Open the popup" shows more info':"None — create a popup first"},...b,...y,...k]}}},...C.map(S=>({name:`__p_${S.id}`,selector:{entity:S.domains&&S.domains.length?{filter:{domain:S.domains}}:{}}}))];let I=t.popup_entities||{};M.data={tap_action:t.tap_action&&t.tap_action.action||"none",double_tap_action:t.double_tap_action&&t.double_tap_action.action||"none",hold_action:t.hold_action&&t.hold_action.action||"none",__popup:v,...Object.fromEntries(C.filter(S=>I[S.id]).map(S=>[`__p_${S.id}`,I[S.id]]))};let L={tap_action:"Tap",double_tap_action:"Double tap",hold_action:"Hold",__popup:"Popup"};M.computeLabel=S=>L[S.name]||`Popup · ${(C.find(R=>`__p_${R.id}`===S.name)||{}).label||S.name}`,M.computeHelper=S=>S.name==="__popup"?"One of your popups. It stays linked when you rename or change it.":void 0,M.dataset.k="iq-gestures",M.addEventListener("value-changed",S=>{let R=S.detail.value||{},P={};["tap_action","double_tap_action","hold_action"].forEach(O=>{P[O]=R[O]&&R[O]!=="none"?{action:R[O]}:void 0});let j=R.__popup||"",D=j!==v;P.popup=j.startsWith("p:")?{id:j.slice(2)}:j.startsWith("c:")?{card:j.slice(2)}:j.startsWith("w:")?{widget:j.slice(2)}:j.startsWith("d:")?{design:j.slice(2)}:void 0;let ie=D?{}:Object.fromEntries(C.filter(O=>R[`__p_${O.id}`]).map(O=>[O.id,R[`__p_${O.id}`]]));P.popup_entities=Object.keys(ie).length?ie:void 0,this._set(P,D)}),this._forms.push(M);let z=["tap_action","double_tap_action","hold_action"].filter(S=>t[S]&&t[S].action&&t[S].action!=="none").length,N=i("button",{type:"button",class:"link","data-k":"iq-manage-popups",onclick:()=>de({hass:this._hass})},[i("ha-icon",{icon:"mdi:card-multiple-outline"}),document.createTextNode("Manage popups")]);x.push(this._section("iq-sec-gestures","mdi:gesture-tap",`Tap, hold and popup${z?` · ${z} set`:""}`,i("div",{class:"sec"},[M,i("div",{class:"more"},N)]),!!this._open.gestures))}let w=a&&a.canvas?We(a.canvas):null;x.push(i("div",{class:"foot","data-k":"iq-foot"},[i("span",{class:"brand"},[i("ha-icon",{icon:"mdi:widgets"}),i("span",{text:"IniqDash Widget"})]),...w?[i("span",{class:"hint","data-k":"iq-size",title:"Change it in the Layout tab",text:`Suggested size ${w.columns} × ${w.rows}`})]:[],i("span",{class:"ver",text:`v${X}`})])),o.replaceChildren(...d)}async _start(e,t,a){let n=this._startView||"",o=i("div",{class:"start","data-k":"iq-start","data-view":n||"choose"}),s=z=>{let N={type:"custom:iniqdash-widget",...z};this._config=N,this._sent=B(N),this._startView="",this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:N},bubbles:!0,composed:!0})),this._render()},r=z=>{this._startView=z,window.dispatchEvent(new CustomEvent("iniqdash-start-view",{detail:z})),this._render()},d=()=>{let z=customElements.get("iniqdash-popup"),N={type:"custom:iniqdash-popup",...z?z.getStubConfig():{}};window.__iniqdashOpenPopupEditor=Date.now(),this._startView="",this._sent=B(N),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:N},bubbles:!0,composed:!0}))},c=i("input",{class:"q",type:"search",placeholder:n==="simple"?"Search: light, thermostat, energy…":"Search your designs and the examples…","aria-label":"Search widgets","data-k":"iq-ready-search"}),p=new IntersectionObserver(z=>z.forEach(N=>{N.isIntersecting&&(p.unobserve(N.target),N.target.__draw&&N.target.__draw())}),{rootMargin:"200px"}),g=(z,N,S,R,P,j)=>{let D=i("div",{class:"pv","aria-hidden":"true"});return D.__draw=()=>{try{P(D)}catch{}},p.observe(D),i("button",{type:"button",class:"ptile","data-k":z,...N,title:R||S,onclick:j},[D,i("b",{text:S}),...R?[i("small",{text:R})]:[]])},x=i("div",{"data-k":"iq-ready"},i("p",{class:"hint",text:"Loading the simple widgets…"})),f=i("div",{"data-k":"iq-mine"}),q=i("button",{type:"button",class:"back","data-k":"iq-start-back",onclick:()=>r("")},[i("ha-icon",{icon:"mdi:arrow-left"}),i("span",{text:"Back"})]),u=()=>s({standard:{type:"bottombar"}});this._choices={animated:()=>r("animated"),simple:()=>r("simple"),popup:d,bottombar:u},this._choiceH||(this._choiceH=z=>{this.isConnected&&this._choices&&this._choices[z.detail]&&this._choices[z.detail]()},window.addEventListener("iniqdash-start-choice",this._choiceH));let w=`iniqdash.start.tab.${n}`,b=(()=>{try{return window.localStorage.getItem(w)||""}catch{return""}})(),h=i("div",{class:"stabs",role:"tablist","aria-label":n==="simple"?"Widget categories":"Animated widgets","data-k":"iq-start-tabs"}),y=()=>{let z=h.scrollWidth-h.clientWidth>2,N=h.scrollLeft>2,S=h.scrollLeft<h.scrollWidth-h.clientWidth-2;h.dataset.over=z?N&&S?"lr":N?"l":"r":""};h.addEventListener("scroll",y,{passive:!0});let _=z=>{z.some(([N])=>N===b)||(b=z[0][0]),h.replaceChildren(...z.map(([N,S])=>i("button",{type:"button",role:"tab",class:"stab","data-k":"iq-start-tab","data-tab":N,"aria-selected":String(N===b),onclick:R=>{b=N;try{window.localStorage.setItem(w,N)}catch{}L(),R.currentTarget.scrollIntoView({block:"nearest",inline:"nearest"})}},document.createTextNode(S)))),requestAnimationFrame(y)};n?n==="simple"?o.append(q,i("h2",{text:"Simple widgets"}),c,h,x):o.append(q,i("h2",{text:"Animated widgets"}),c,h,f,...t?[i("div",{class:"opts"},[this._opt("mdi:pencil-ruler","Open Widget Studio","Draw a new animated widget, or install one from the online gallery.","iq-open-studio",()=>this._openStudio(null))])]:[]):o.append(i("div",{class:"hello"},[i("span",{class:"hello-badge"},i("ha-icon",{icon:"mdi:widgets"})),i("div",{},[i("h2",{text:"Welcome to IniqDash"}),i("p",{class:"lead2",text:`Version ${X} · choose what to add on the right`})])]),i("div",{class:"opts three-s","data-k":"iq-start-choices"},[this._opt("mdi:animation-play-outline","Animated widgets","Designs made in Widget Studio","iq-start-animated",()=>r("animated")),this._opt("mdi:view-dashboard-variant-outline","Simple widgets","A light, a thermostat, media…","iq-start-simple",()=>r("simple")),this._opt("mdi:card-multiple-outline","Create a popup","Several widgets in one window","iq-start-popup",d),this._opt("mdi:dock-bottom","Bottom bar","Buttons at the bottom of the screen","iq-start-bottombar",u)]),this._info("iq-whatsnew","mdi:star-four-points-outline",`What's new in ${X}`,ui(X)),this._info("iq-tips","mdi:lightbulb-on-outline","Good to know",["Any widget or card can open a popup: choose it under Tap.","Animated widgets are drawn in Widget Studio, in the sidebar.","Every widget follows your devices live; open its settings to pick other entities."]),i("div",{class:"hello-links"},[i("a",{href:`${we}/releases`,target:"_blank",rel:"noopener noreferrer","data-k":"iq-release-notes"},[i("ha-icon",{icon:"mdi:text-box-outline"}),i("span",{text:"Release notes"})]),i("a",{href:we,target:"_blank",rel:"noopener noreferrer","data-k":"iq-github"},[i("ha-icon",{icon:"mdi:github"}),i("span",{text:"GitHub"})]),...t?[i("button",{type:"button",class:"linkb","data-k":"iq-open-studio-start",onclick:()=>this._openStudio(null)},[i("ha-icon",{icon:"mdi:pencil-ruler"}),i("span",{text:"Open Widget Studio"})]),i("button",{type:"button",class:"linkb","data-k":"iq-all-popups",onclick:()=>de({hass:this._hass})},[i("ha-icon",{icon:"mdi:view-grid-outline"}),i("span",{text:"All popups"})])]:[]])),e.push(o,i("div",{class:"foot","data-k":"iq-foot"},[i("span",{class:"brand"},[i("ha-icon",{icon:"mdi:widgets"}),i("span",{text:"IniqDash Widget"})]),i("span",{class:"ver",text:`v${X}`})])),this.shadowRoot.replaceChildren(...e);let v=H.list().slice().sort((z,N)=>String(N.updated||"").localeCompare(String(z.updated||""))),k=[...v.map(z=>({name:z.definition.meta.name||"Untitled",line:"Your design",conf:{widget:z.id},key:`w:${z.id}`,mine:!0,cat:z.definition.meta.category||""})),...G.map(z=>({name:lt(z),line:`Example · ${jt(ne(z).category)}`,conf:{design:z},key:`d:${z}`,mine:!1,cat:ne(z).category||""}))],$=z=>N=>{let S=document.createElement("iniqdash-widget");S.setConfig({...z}),S.hass=this._hass,N.classList.add("pv--card"),N.append(S)},C=null,E=[],M=["light","climate","media","roomtile","switch","sensor","cover","lock","camera","weather","fan","person"],I=z=>N=>{let S=document.createElement("iniqdash-widget");S.demo=!0,S.inert=!0,S.className="pv__std",S.setConfig({type:"custom:iniqdash-widget",standard:be(z)}),S.hass=this._hass,N.append(S)},L=()=>{let z=c.value.trim().toLowerCase();if(h.hidden=!!z,n==="simple"){if(!C)return;let P=[...new Set(E.map(D=>D.group))].sort();_([["common","Most used"],...P.map(D=>[`g:${D}`,D]),["all","All"]]);let j=z?E.filter(D=>`${D.label} ${D.group} ${D.description} ${D.t}`.toLowerCase().includes(z)):b==="common"?M.map(D=>E.find(ie=>ie.t===D)).filter(Boolean):b==="all"?E:E.filter(D=>`g:${D.group}`===b);x.replaceChildren(i("div",{class:"ptiles"},j.map(D=>g("iq-ready-tile",{"data-type":D.t},D.label,z||b==="all"?D.group:(D.description||"").split(/[.—:]/)[0],I(D.t),()=>s({standard:be(D.t)})))),...j.length?[]:[i("p",{class:"hint",text:"No simple widget matches."})]);return}let N=[...new Set(k.filter(P=>P.cat).map(P=>P.cat))].sort();if(_([["mine",`Your designs (${v.length})`],["examples","Examples"],...N.map(P=>[`c:${P}`,jt(P)]),["gallery","Online gallery"]]),!z&&b==="gallery"){f.replaceChildren(i("div",{class:"info","data-k":"iq-start-gallery"},[i("div",{class:"ttl"},[i("ha-icon",{icon:"mdi:storefront-outline"}),i("b",{text:"Online gallery"})]),i("p",{class:"hint",text:"Ready-made animated widgets to install — and updates for the ones you installed. Open Widget Studio, then Open → Online gallery."}),...t?[i("button",{type:"button",class:"btn primary","data-k":"iq-start-gallery-open",onclick:()=>this._openStudio(null)},[i("ha-icon",{icon:"mdi:pencil-ruler"}),i("span",{text:"Open Widget Studio"})])]:[i("p",{class:"hint",text:"An administrator installs them."})]]));return}let S=k.filter(P=>z?`${P.name} ${P.line}`.toLowerCase().includes(z):b==="mine"?P.mine:b==="examples"?!P.mine:`c:${P.cat}`===b);f.replaceChildren(i("div",{class:"ptiles"},[...S.slice(0,60).map(P=>g("iq-start-design",{"data-key":P.key},P.name,P.line,$(P.conf),()=>this._choose(P.conf))),...!z&&b==="mine"&&!v.length?[i("p",{class:"hint",text:"No designs of your own yet — draw one in Widget Studio, or start from an example."})]:[],i("button",{type:"button",class:"ptile ptile--more","data-k":"iq-start-studio",onclick:()=>this._chooser(this._config)},[i("div",{class:"pv pv--more","aria-hidden":"true"},i("ha-icon",{icon:"mdi:view-grid-plus-outline"})),i("b",{text:"All designs…"}),i("small",{text:`${v.length} yours · ${G.length} examples`})])]))};c.addEventListener("input",L),L();try{if(C=await W(),a!==this._token)return;this.shadowRoot.adoptedStyleSheets.includes(C.sheet)||(this.shadowRoot.adoptedStyleSheets=[...this.shadowRoot.adoptedStyleSheets,C.sheet]),E=C.types().map(z=>({t:z,...C.info(z)})).sort((z,N)=>z.label.localeCompare(N.label)),L()}catch(z){x.replaceChildren(i("p",{class:"hint",text:`The ready-made widgets could not be loaded: ${z.message||z}`}))}}_info(e,t,a,n){return i("div",{class:"info","data-k":e},[i("div",{class:"ttl"},[i("ha-icon",{icon:t}),i("b",{text:a})]),i("ul",{},n.map(o=>i("li",{text:o})))])}_opt(e,t,a,n,o,s){let r;return/^mdi:/.test(e)?r=i("ha-icon",{icon:e}):(r=document.createElementNS("http://www.w3.org/2000/svg","svg"),r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("fill","none"),r.setAttribute("stroke","currentColor"),r.setAttribute("stroke-width","1.7"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),r.innerHTML=e||'<rect x="4" y="4" width="16" height="16" rx="3"/>'),i("button",{type:"button",class:"opt","data-k":n,...s?{"data-type":s}:{},title:a,onclick:o},[r,i("span",{},[i("b",{text:t}),i("small",{text:(a||"").split(/[.—]/)[0]})])])}_section(e,t,a,n,o){let s=e==="iq-sec-entities"?"entities":e==="iq-sec-gestures"?"gestures":"settings",r={entities:"Data & Home Assistant",settings:"Appearance",gestures:"Behavior & Actions"}[s],d=i("details",{class:"iqed-adv","data-k":e,...o?{open:!0}:{}},[i("summary",{},[i("b",{text:r}),i("small",{text:a})]),i("div",{},n)]);return d.addEventListener("toggle",()=>{this._open[s]=d.open}),d}async _devices(e){let t=window.IniqSlotFill,a=window.IniqHA;if(!t||!a||e.length<1)return[];try{a.setHass&&a.setHass(this._hass),this._all=await a.entities()}catch{this._all=[]}return t.devices(e,this._all)}_entitiesChanged(e,t,a){let n=window.IniqSlotFill,o={...this._config.entities||{}},s={};if(Object.entries(e).forEach(([d,c])=>{c&&d!=="__device"&&(s[d]=c)}),e.__device&&e.__device!==this._device){this._device=e.__device;let d=a.find(c=>c.id===e.__device);if(d&&n){let c=n.fromDevice(d,t),p=Object.keys(c).length;this._filled=`${p} of ${t.length} entities filled from ${d.name} — check them below${p<t.length?"; the others are optional or not on this device":""}.`,this._set({entities:c},!0);return}}let r=t.find(d=>s[d.id]&&s[d.id]!==o[d.id]);if(r&&n&&this._all){let{map:d,n:c}=n.fromPick(t,s,r,s[r.id],this._all);if(c){this._filled=`${c} more entit${c>1?"ies":"y"} filled from the same device — check them below.`,this._set({entities:d},!0);return}}this._set({entities:s})}async _adopt(e){try{let t=structuredClone(await pe(e)),a=H.collections().find(o=>o.name.toLowerCase()==="studio design");if(!a){let o=await H.createCollection("Studio Design");if(!o.ok)return{ok:!1,error:o.error};a=o.collection}t.meta={...t.meta,collection:a.id};let n=await H.save(null,null,t);return n.ok?{ok:!0,id:n.entry.id}:{ok:!1,error:n.detail||n.error}}catch(t){return{ok:!1,error:t.message||String(t)}}}async _choose(e){let t={widget:void 0,design:void 0,detached:void 0,definition:void 0,entities:{},settings:{}};this._device=null;let a=e.widget&&H.get(e.widget),n=this._hass&&this._hass.states||{};if(a&&(a.definition.slots||[]).forEach(o=>{o.preview&&n[o.preview]&&(t.entities[o.id]=o.preview)}),!Object.keys(t.entities).length){let o=await this._def({...e}),s=o&&window.IniqBinding?window.IniqBinding.slotsOf(o):[],r=s.length>1?await this._devices(s):[];if(r.length===1&&window.IniqSlotFill){t.entities=window.IniqSlotFill.fromDevice(r[0],s),this._device=r[0].id;let d=Object.keys(t.entities).length;d&&(this._filled=`${d} of ${s.length} entities filled from ${r[0].name} — check them below.`)}}this._set({...t,...e},!0)}_field(e,t){let a=H.collections(),n=e.widget?H.get(e.widget):null,o=e.detached&&e.definition?e.definition.meta.name:n?n.definition.meta.name:e.design?lt(e.design):"",s=e.detached?"Detached copy":n?(a.find(d=>d.id===n.definition.meta.collection)||{}).name||"IniqDash":e.design?"Example":"",r=i("span",{class:"mini","aria-hidden":"true"});if(o)try{let d=document.createElement("iniqdash-widget");d.setConfig({...e.detached?{detached:!0,definition:e.definition}:e.widget?{widget:e.widget}:{design:e.design}}),d.hass=this._hass,r.append(d)}catch{}else r.append(i("ha-icon",{icon:"mdi:widgets-outline"}));return i("button",{type:"button",class:`field${o?"":" empty"}`,"data-k":"iq-pick-open","aria-haspopup":"dialog",onclick:()=>this._chooser(e)},[r,i("span",{class:"txt"},[i("small",{text:"Widget"}),i("span",{class:"nm","data-k":"iq-pick-current",text:o||"Choose a widget…"}),...s?[i("small",{class:"sub",text:s})]:[]]),i("ha-icon",{class:"chev",icon:"mdi:menu-down"})])}_chooser(e){let t=this.shadowRoot,a=H.list(),n=H.collections(),o=t.querySelector("dialog.chooser");o&&o.remove();let s=b=>(n.find(h=>h.id===b)||{}).name||"",r=[...a.map(b=>({key:`w:${b.id}`,name:b.definition.meta.name||"Untitled",col:s(b.definition.meta.collection)?b.definition.meta.collection:"__other",conf:{widget:b.id},updated:String(b.updated||"")})).sort((b,h)=>h.updated.localeCompare(b.updated)),...G.map(b=>({key:`d:${b}`,name:lt(b),cat:jt(ne(b).category),col:"__examples",conf:{design:b}})).sort((b,h)=>b.cat.localeCompare(h.cat)||b.name.localeCompare(h.name))],d=e.widget?`w:${e.widget}`:e.design?`d:${e.design}`:"",c=[["","All"],...n.filter(b=>r.some(h=>h.col===b.id)).map(b=>[b.id,b.name]),...r.some(b=>b.col==="__other")?[["__other","IniqDash"]]:[],["__examples","Examples"]],p=r.find(b=>b.key===d),g=p&&p.col!=="__examples"?p.col:a.length?"":"__examples",x="",f=i("input",{type:"search",placeholder:"Search widgets","aria-label":"Search widgets","data-k":"iq-pick-search"}),q=i("div",{class:"chips",role:"tablist","aria-label":"Collections","data-k":"iq-pick-collection"}),u=i("div",{class:"tiles",role:"list","data-k":"iq-pick-tiles"}),w=i("dialog",{class:"chooser","data-k":"iq-chooser","aria-label":"Choose a widget"},[i("div",{class:"dhead"},[i("b",{text:"Choose a widget"}),i("button",{type:"button",class:"x","aria-label":"Close","data-k":"iq-chooser-close",onclick:()=>w.close()},i("ha-icon",{icon:"mdi:close"}))]),f,q,u]),m=()=>{q.replaceChildren(...c.map(([y,_])=>i("button",{type:"button",role:"tab",class:"chip","data-col":y,"aria-selected":y===g&&!x.trim()?"true":"false",text:`${_} ${r.filter(v=>y===""?v.col!=="__examples":v.col===y).length}`,onclick:()=>{g=y,x="",f.value="",m()}})));let b=x.trim().toLowerCase(),h=r.filter(y=>b?`${y.name} ${s(y.col)} ${y.cat||""}`.toLowerCase().includes(b):g===""?y.col!=="__examples":y.col===g);u.replaceChildren(...h.slice(0,48).map(y=>{let _=i("div",{class:"thumb","aria-hidden":"true"});try{let v=document.createElement("iniqdash-widget");v.setConfig({...y.conf}),v.hass=this._hass,_.append(v)}catch{}return i("button",{type:"button",class:"tile",role:"listitem","data-k":"iq-pick-tile","data-key":y.key,"aria-pressed":y.key===d?"true":"false",title:y.name,onclick:()=>{w.close(),this._choose(y.conf)}},[_,i("span",{class:"nm",text:y.name}),i("span",{class:"cl",text:y.col==="__examples"?y.cat||"Example":s(y.col)||"IniqDash"})])})),h.length||u.append(i("p",{class:"hint",text:a.length||g==="__examples"?"No widget matches.":"No saved widgets yet — create one in IniqDash Studio, or pick an example."}))};f.addEventListener("input",()=>{x=f.value,m()}),w.addEventListener("close",()=>w.remove()),w.addEventListener("click",b=>{b.target===w&&w.close()}),m(),t.append(w),w.showModal(),f.focus()}_openStudio(e){let t=null;for(let d=this;d;d=d.parentNode||d.getRootNode&&d.getRootNode().host||null)if(d.tagName==="HUI-DIALOG-EDIT-CARD"){t=d;break}let a=()=>{if(t&&typeof t.closeDialog=="function")try{t.closeDialog()}catch{}history.pushState(null,"",`/iniqdash-studio${e?`?widget=${e}`:""}`),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))},n=d=>typeof d.isEffectiveDirtyState=="boolean"?d.isEffectiveDirtyState:typeof d.isDirtyState=="boolean"?d.isDirtyState:!!d._dirty;if(!t||!n(t)){a();return}let o=this.shadowRoot||this,s=o.querySelector("[data-k=iq-unsaved]");s&&s.remove();let r=i("div",{class:"row unsaved","data-k":"iq-unsaved",role:"alert"},[i("p",{text:"This card has changes that are not saved yet."}),i("div",{class:"bar"},[...typeof t._save=="function"?[i("button",{type:"button","data-k":"iq-unsaved-save",text:"Save card, then open Widget Studio",onclick:async()=>{try{await t._save()}catch{r.querySelector("p").textContent="The card could not be saved — nothing was discarded.";return}if(t.isConnected&&n(t)){r.querySelector("p").textContent="The card could not be saved — nothing was discarded.";return}a()}})]:[],i("button",{type:"button","data-k":"iq-unsaved-discard",text:"Discard changes",onclick:a}),i("button",{type:"button","data-k":"iq-unsaved-cancel",text:"Cancel",onclick:()=>r.remove()})])]);o.prepend(r)}_set(e,t=!1){let a={...this._config,...e};Object.keys(a).forEach(n=>{a[n]===void 0&&delete a[n]}),this._config=a,this._sent=B(a),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:a},bubbles:!0,composed:!0})),t&&this._render()}};var aa=".iqed .lead,.iqed .pick{min-width:0}.iqed .pick select{width:100%}.iqed .edit{box-sizing:border-box}.iqed .lead{background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.08);margin:0}.iqed .lead p{color:#a3a7b3}.iqed .lead b{color:#eceef2}.iqed select{background:#1f232b;color:#eceef2;border:1px solid rgba(255,255,255,.18);color-scheme:dark}.iqed label{color:#a3a7b3}.iqed .facts span{color:#eceef2;background:rgba(255,255,255,.06)}.iqed .link{color:#93c5fd}.iqed .more{margin:0}.iqed .foot{border-top:1px solid rgba(255,255,255,.08);color:#a3a7b3;margin:0}.iqed .gone{color:#f6d39a}",wi=`${Ht}
  .lead{display:grid;gap:14px;margin:0 0 16px;padding:18px;border-radius:14px;background:color-mix(in srgb,var(--primary-color) 7%,transparent);border:1px solid color-mix(in srgb,var(--primary-color) 22%,transparent)}
  .lead p{margin:0;font-size:14px;line-height:1.45;color:var(--secondary-text-color)}.lead b{color:var(--primary-text-color);font-weight:500}
  .edit{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:52px;border:0;border-radius:12px;background:var(--primary-color);color:var(--text-primary-color,#fff);
    font:500 16px/1 var(--ha-font-family-body,Roboto,sans-serif);cursor:pointer;--mdc-icon-size:22px}
  .edit:hover{filter:brightness(1.08)}.edit:focus-visible{outline:2px solid var(--primary-color);outline-offset:3px}
  .facts{display:flex;flex-wrap:wrap;gap:6px}.facts span{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:99px;background:var(--card-background-color);border:1px solid var(--divider-color);font-size:13px;--mdc-icon-size:16px}
  .more{display:flex;flex-wrap:wrap;gap:4px}.more .link{display:inline-flex;align-items:center;gap:6px;--mdc-icon-size:18px}
  .pick{display:grid;gap:6px}.pick label{font-size:12px;font-weight:500;letter-spacing:.02em;text-transform:uppercase;color:var(--secondary-text-color)}
  .pick select{height:46px;padding:0 12px;border-radius:10px;font:inherit;font-size:15px;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color)}
  .pick select:focus{outline:0;border-color:var(--primary-color);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color) 18%,transparent)}
  .gone{padding:12px 14px;border-radius:12px;border:1px dashed var(--error-color,#db4437);color:var(--error-color,#db4437);font-size:14px}
  ${Ft}`,na=()=>{let l=document.querySelector("home-assistant");return!!(l&&l.shadowRoot&&l.shadowRoot.querySelector("iniqdash-popup-studio")||document.querySelector("iniqdash-popup-studio"))},Bt=class extends HTMLElement{setConfig(e){let t=this._sent!==void 0&&B(e)===this._sent;this._config={...e},t||this._render()}set hass(e){let t=!this._hass;this._hass=e,this._studio&&(this._studio.hass=e),t&&(this._render(),A.ready(e).then(()=>this._render()),this._off=A.on(()=>{this._studio||this._render()}))}connectedCallback(){this._hass&&!this._off&&(this._off=A.on(()=>{this._studio||this._render()})),!this._auto&&this._config&&this._hass&&setTimeout(()=>{this.isConnected&&!this._auto&&!this._studio&&this._render()},0)}set lovelace(e){this._lovelace=e}get lovelace(){return this._lovelace}disconnectedCallback(){this._off&&(this._off(),this._off=null)}_popup(){let e=this._config&&this._config.popup_id;if(!e)return{own:!0,cfg:this._config};let t=A.get(e);return t?{id:e,entry:t,cfg:t.config}:{id:e,missing:A.loaded,cfg:null}}_emit(e){this._config=e,this._sent=B(e),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this._render()}_cardKeys(){let e=this._config||{};return Object.fromEntries(["grid_options","layout_options","visibility","view_layout"].filter(t=>t in e).map(t=>[t,e[t]]))}_link(e){this._emit({type:"custom:iniqdash-popup",popup_id:e,...this._cardKeys()})}_render(){if(!this._config||!this._hass)return;this.shadowRoot||this.attachShadow({mode:"open"});let e=this._popup();if(e.id&&!e.entry&&!e.missing){this.shadowRoot.replaceChildren(i("style",{text:wi}));return}let t=e.cfg||{},a=Q(t),n=$e(t),o=t.layout==="tabs"||t.layout==="pages",s=e.cfg?[["mdi:card-multiple-outline",`${n} ${n===1?"card":"cards"}`],...o?[[t.layout==="tabs"?"mdi:tab":"mdi:gesture-swipe-horizontal",`${a.length} ${t.layout==="tabs"?"tabs":"swipe pages"}`]]:[["mdi:file-outline","One page"]],["mdi:arrow-expand-horizontal",{small:"Small",large:"Large",full:"Full screen"}[t.size]||"Medium"],...t.image?[["mdi:image-outline","Picture"]]:[],...t.show_button===!0?[["mdi:gesture-tap-button","Button on the dashboard"]]:[["mdi:eye-off-outline","Shown only while editing"]]]:[],r=A.all(),d=i("select",{"data-k":"iqp-pick","aria-label":"This card opens"},[...e.own?[i("option",{value:"",text:`${t.name||"Popup"} · this card’s own (saved as a popup when you save it)`,selected:!0})]:[],...e.missing?[i("option",{value:"",text:"A removed popup — choose another one",selected:!0})]:[],...r.map(p=>i("option",{value:p.id,text:p.config.name||"Popup",selected:p.id===e.id})),i("option",{value:"__new",text:"+ New popup…"})]);if(d.addEventListener("change",()=>{let p=d.value;p==="__new"?this._new():p&&this._link(p)}),this.shadowRoot.replaceChildren(i("style",{text:wi+xe+aa}),i("div",{class:"iqed","data-k":"iqp-editor"},[Me({icon:"mdi:card-multiple-outline",title:t.name||"Popup",sub:"A button that opens a window with several cards",onChange:()=>dt(this,n>0)}),i("div",{class:"lead","data-k":"iqp-lead"},[i("div",{class:"pick"},[i("label",{text:"This card opens"}),d]),...e.missing?[i("div",{class:"gone","data-k":"iqp-gone",text:"The popup this card showed was removed. Choose another one, or make a new one."})]:[i("p",{},n?[i("b",{text:t.name||"Popup"}),document.createTextNode(" — build it in the popup editor: drag widgets in, move and resize them, click anything to change it.")]:[i("b",{text:"An empty popup."}),document.createTextNode(" Open the popup editor and drag widgets and cards into it.")]),i("div",{class:"facts","data-k":"iqp-facts"},s.map(([p,g])=>i("span",{},[i("ha-icon",{icon:p}),document.createTextNode(g)]))),i("button",{type:"button",class:"edit","data-k":"iqp-studio",onclick:()=>this._edit()},[i("ha-icon",{icon:"mdi:pencil-ruler"}),i("span",{text:"Edit popup"})])]]),i("div",{class:"more"},[...e.cfg?[i("button",{type:"button",class:"link","data-k":"iqp-preview",onclick:()=>this._preview()},[i("ha-icon",{icon:"mdi:open-in-new"}),document.createTextNode("Open the popup")])]:[],i("button",{type:"button",class:"link","data-k":"iqp-manage",onclick:()=>de({hass:this._hass,current:e.id,select:p=>this._link(p)})},[i("ha-icon",{icon:"mdi:view-grid-outline"}),document.createTextNode("All popups")])]),i("div",{class:"foot","data-k":"iqp-foot"},[i("span",{class:"brand"},[i("ha-icon",{icon:"mdi:card-multiple-outline"}),i("span",{text:"IniqDash Popup"})]),i("span",{class:"ver",text:`v${X}`})])])),!this._auto&&this.isConnected&&this._dialog()&&(this._auto=!0,e.id&&e.entry)){setTimeout(()=>{this.isConnected&&!na()&&this._edit()},0);return}let c=window.__iniqdashOpenPopupEditor;c&&Date.now()-c<8e3&&(window.__iniqdashOpenPopupEditor=0,setTimeout(()=>this._edit(!0),0))}_new(){if(this._studio)return;let e={name:"New popup",icon:"mdi:card-multiple-outline",layout:"single",size:"medium",pages:[{id:"p1",label:"Page 1",cards:[]}]};this._studio=Te({config:e,fresh:!0,hass:this._hass,lovelace:this._lovelace,onSave:t=>{this._saving=(async()=>{let{type:a,...n}=t,o=await A.save(this._hass,null,n);return o&&o.ok?(this._link(o.popup.id),!0):(alert(o&&o.error==="name_taken"?"Not saved: another popup already has this name. Give it its own name.":`Not saved: ${o&&(o.detail||o.error)||"unknown error"}`),!1)})()},onClose:t=>{this._studio=null,this._render(),this._back(t)}})}_edit(e=!1){if(this._studio)return;let t=this._popup();if(t.missing){this._new();return}if(!t.cfg)return;let{type:a,popup_id:n,...o}=t.cfg,s=!t.id&&!(o.pages||[]).some(r=>(r.cards||[]).length);!t.id&&o.name&&A.taken(o.name)&&(o.name=A.freeName(o.name)),this._studio=Te({config:JSON.parse(JSON.stringify(o)),fresh:s,popupId:t.id||null,cardSettings:!!this._dialog(),hass:this._hass,lovelace:this._lovelace,...t.id?{onDelete:()=>de({hass:this._hass,current:t.id,remove:t.id,select:r=>this._link(r)})}:{},onSave:r=>{this._saving=(async()=>{let{type:d,...c}=r,p=await A.save(this._hass,t.id||null,Object.fromEntries(Object.entries(c).filter(([g])=>!["grid_options","layout_options","visibility","view_layout","popup_id"].includes(g))),t.entry?t.entry.revision:void 0);return!p||!p.ok?(alert(p&&p.error==="conflict"?"This popup was changed elsewhere meanwhile. Open it again to edit the latest version.":p&&p.error==="name_taken"?"Not saved: another popup already has this name. Give it its own name.":`Not saved: ${p&&(p.detail||p.error)||"unknown error"}`),!1):(t.id?this._render():this._link(p.popup.id),!0)})()},onClose:r=>{this._studio=null,this._render();let d=this.shadowRoot&&this.shadowRoot.querySelector('[data-k="iqp-studio"]');d&&this.isConnected&&d.focus(),this._back(r)}})}_dialog(){for(let e=this;e;e=e.parentNode||e.getRootNode&&e.getRootNode().host||null)if(e.tagName==="HUI-DIALOG-EDIT-CARD")return e;return null}async _back(e){let t=this._dialog();if(!t||e==="card"||e==="delete")return;let a=typeof t.isEffectiveDirtyState=="boolean"?t.isEffectiveDirtyState:typeof t.isDirtyState=="boolean"?t.isDirtyState:!!t._dirty;if(e==="save"){let n=await(this._saving||Promise.resolve(!0));if(this._saving=null,!n)return;await new Promise(s=>setTimeout(s,60));let o=typeof t.isEffectiveDirtyState=="boolean"?t.isEffectiveDirtyState:typeof t.isDirtyState=="boolean"?t.isDirtyState:!!t._dirty;try{o&&typeof t._save=="function"?await t._save():typeof t.closeDialog=="function"&&t.closeDialog()}catch{}return}if(!a&&typeof t.closeDialog=="function")try{t.closeDialog()}catch{}}_preview(){let e=document.createElement("iniqdash-popup");e.dataset.transient="",e.style.cssText="position:fixed;width:0;height:0;overflow:hidden",e.setConfig(this._config.popup_id?{type:"custom:iniqdash-popup",popup_id:this._config.popup_id}:this._config),e.hass=this._hass,this.shadowRoot.append(e),e._onClosed=()=>e.remove(),e.open(this.shadowRoot.querySelector('[data-k="iqp-preview"]'))}};customElements.get("iniqdash-popup-editor")||customElements.define("iniqdash-popup-editor",Bt);var Oe=(l,e=1)=>Array.isArray(l)&&l.length===3&&l.every(t=>Number.isFinite(Number(t)))?`rgba(${l.map(t=>Math.max(0,Math.min(255,Math.round(t)))).join(",")},${e})`:null,oa=/^[a-z0-9-]+:[a-z0-9-]+$/;var yi=`
:host{display:block}
.bar{--nb-bg:var(--card-background-color,#fff);--nb-btn:transparent;--nb-ic:var(--primary-text-color,#1c1c1c);--nb-act:var(--primary-color,#03a9f4);
  box-sizing:border-box;display:flex;align-items:center;justify-content:space-around;gap:6px;padding:8px 10px;border-radius:var(--nb-r,28px);
  background:var(--nb-bg);color:var(--nb-ic);font-family:var(--ha-font-family-body,Roboto,system-ui,sans-serif);margin:0 auto}
.bar[data-style=glass]{backdrop-filter:blur(18px) saturate(1.4);-webkit-backdrop-filter:blur(18px) saturate(1.4);
  box-shadow:0 12px 34px -10px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.18)}
.bar[data-style=solid]{box-shadow:0 12px 30px -12px rgba(0,0,0,.5)}
.bar[data-style=transparent]{background:transparent;box-shadow:none}
.bar[data-width=compact]{width:fit-content;max-width:100%}
.b{flex:0 1 auto;min-width:0;display:grid;justify-items:center;gap:3px;border:0;background:none;padding:0;cursor:pointer;color:inherit;font:inherit;-webkit-tap-highlight-color:transparent}
.b i{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--nb-btn);color:var(--nb-ic);transition:transform .12s,background .15s,color .15s;--mdc-icon-size:26px}
.bar[data-shape=square] .b i{border-radius:14px}
.b:hover i{transform:translateY(-1px)}.b:active i{transform:scale(.94)}
.b[data-on] i{background:var(--nb-act);color:var(--nb-act-ic,#fff)}
.b small{font-size:11px;line-height:1.1;max-width:72px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.9}
.b:focus-visible{outline:none}.b:focus-visible i{outline:2px solid var(--nb-act);outline-offset:2px}
.empty{display:flex;align-items:center;gap:10px;padding:14px 16px;border-radius:14px;border:1px dashed var(--divider-color,#ccc);color:var(--secondary-text-color);font-size:14px;--mdc-icon-size:22px}
.tag{display:block;margin:6px auto 0;text-align:center;font-size:12px;color:var(--secondary-text-color)}
@media(prefers-reduced-motion:reduce){.b i{transition:none}}`,ra=`:host{position:fixed;z-index:6;left:var(--nb-left,0px);right:var(--nb-right,0px);bottom:0;padding:0 12px calc(12px + env(safe-area-inset-bottom,0px));pointer-events:none;display:block}
.wrap{pointer-events:auto;max-width:var(--nb-max,640px);margin:0 auto}`;function qi(l){for(let e=l;e;e=e.parentNode||e.host)if(e.localName&&/^hui-(sections|masonry|panel|sidebar)-view$|^hui-view$/.test(e.localName))return e;return null}var Wt=class extends HTMLElement{constructor(){super(),this._root=this.attachShadow({mode:"open"})}static getStubConfig(){return{type:"custom:iniqdash-navbar",style:"glass",buttons:[{icon:"mdi:home",label:"Home",tap_action:{action:"navigate",navigation_path:location.pathname.replace(/\/[^/]*$/,"/0")}},{icon:"mdi:lightbulb-group",label:"Lights",tap_action:{action:"none"}},{icon:"mdi:thermometer",label:"Climate",tap_action:{action:"none"}},{icon:"mdi:bell-outline",label:"Alerts",tap_action:{action:"none"}}]}}static getConfigElement(){return document.createElement("iniqdash-navbar-editor")}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid configuration");if(e.buttons!==void 0&&!Array.isArray(e.buttons))throw new Error("buttons: a list");if((e.buttons||[]).length>8)throw new Error("buttons: up to 8");if((e.buttons||[]).forEach((t,a)=>{if(!t||typeof t!="object"||t.icon!==void 0&&!oa.test(String(t.icon)))throw new Error(`button ${a+1}: an icon such as mdi:home`)}),e.style!==void 0&&!["glass","solid","transparent"].includes(e.style))throw new Error("style: glass, solid or transparent");if(e.shape!==void 0&&!["round","square"].includes(e.shape))throw new Error("shape: round or square");this._config=e,this._draw()}set hass(e){let t=!this._hass;if(this._hass=e,!t&&!this._usesEntities())return;let a=(this._config&&this._config.buttons||[]).filter(n=>n.entity).map(n=>{let o=e&&e.states&&e.states[n.entity];return o?`${o.state}|${o.last_updated}`:"-"}).join(",");!t&&a===this._sig||(this._sig=a,this._draw())}get hass(){return this._hass}set preview(e){this._preview=!!e,this._draw()}get preview(){return!!this._preview}set editMode(e){this._edit=!!e,this._draw()}getCardSize(){return this._floating()?0:1}getGridOptions(){return{columns:12,rows:"auto",min_columns:6,min_rows:1}}connectedCallback(){this._nav=()=>this._draw(),window.addEventListener("location-changed",this._nav),window.addEventListener("popstate",this._nav),this._draw()}disconnectedCallback(){window.removeEventListener("location-changed",this._nav),window.removeEventListener("popstate",this._nav),this._unfloat(),this._shown(!0)}_shown(e){let t=this.parentElement&&this.parentElement.localName==="hui-card"?this.parentElement:null,a=t&&t.parentElement,n=a&&a!==document.body&&a.childElementCount===1?a:t;!e&&n&&(this._cell=n,n.style.setProperty("display","none")),e&&this._cell&&(this._cell.style.removeProperty("display"),this._cell=null)}_usesEntities(){return!!(this._config&&(this._config.buttons||[]).some(e=>e.entity))}_floating(){if(this._preview||this._edit)return!1;for(let e=this;e;e=e.parentNode||e.host)if(e.localName&&/^(hui-dialog-edit-card|hui-card-preview)$/.test(e.localName))return!1;return this.isConnected}_bar(){let e=this._config||{},t=e.buttons||[],a=document.createElement("nav");a.className="bar",a.setAttribute("aria-label","Navigation"),a.dataset.style=e.style||"glass",a.dataset.shape=e.shape||"round",a.dataset.width=e.width==="full"?"full":"compact";let n=Math.max(0,Math.min(100,Number.isFinite(Number(e.opacity))?Number(e.opacity):e.style==="solid"?100:62))/100,o=Oe(e.background,n);o?a.style.setProperty("--nb-bg",o):(e.style||"glass")==="glass"&&a.style.setProperty("--nb-bg",`color-mix(in srgb,var(--card-background-color,#fff) ${Math.round(n*100)}%,transparent)`);let s=Oe(e.button_color),r=Oe(e.icon_color),d=Oe(e.active_color),c=Oe(e.active_icon_color);s&&a.style.setProperty("--nb-btn",s),r&&a.style.setProperty("--nb-ic",r),d&&a.style.setProperty("--nb-act",d),c&&a.style.setProperty("--nb-act-ic",c),Number.isFinite(Number(e.radius))&&a.style.setProperty("--nb-r",`${Math.max(0,Math.min(40,Number(e.radius)))}px`);let p=location.pathname;return t.forEach((g,x)=>{let f=document.createElement("button");f.type="button",f.className="b",f.dataset.k="nb-btn",f.dataset.i=x;let q=g.label||(g.entity&&this._hass&&this._hass.states[g.entity]?this._hass.states[g.entity].attributes.friendly_name:"")||"";f.setAttribute("aria-label",q||`Button ${x+1}`),!e.labels&&q&&(f.title=q);let u=g.tap_action&&g.tap_action.action==="navigate"&&g.tap_action.navigation_path,w=g.entity&&this._hass&&this._hass.states[g.entity];(u&&(p===u||p===u.replace(/\/$/,""))||w&&["on","open","playing","home","unlocked","heat","cool"].includes(w.state))&&(f.dataset.on="",u&&f.setAttribute("aria-current","page"));let b=document.createElement("i"),h=document.createElement("ha-icon");if(h.setAttribute("icon",g.icon||"mdi:circle-outline"),b.append(h),f.append(b),e.labels&&q){let v=document.createElement("small");v.textContent=q,f.append(v)}let y=null,_=!1;f.addEventListener("pointerdown",()=>{_=!1,g.hold_action&&(y=setTimeout(()=>{_=!0,this._act(g,"hold")},500))}),["pointerup","pointerleave","pointercancel"].forEach(v=>f.addEventListener(v,()=>clearTimeout(y))),f.addEventListener("click",v=>{v.stopPropagation(),!_&&this._act(g,"tap")}),a.append(f)}),a}_act(e,t){let a={entity:e.entity,tap_action:e.tap_action||{action:e.entity?"toggle":"none"},hold_action:e.hold_action};this.dispatchEvent(new CustomEvent("hass-action",{detail:{config:a,action:t},bubbles:!0,composed:!0}))}_draw(){if(!this._config)return;let e=document.createElement("style");if(e.textContent=yi,!(this._config.buttons||[]).length){this._unfloat(),delete this.dataset.floating,this._shown(!0);let a=document.createElement("div");a.className="empty";let n=document.createElement("ha-icon");n.setAttribute("icon","mdi:dock-bottom");let o=document.createElement("span");o.textContent="IniqDash bottom bar — add buttons in its settings",a.append(n,o),this._root.replaceChildren(e,a);return}if(this._floating())this.dataset.floating="",delete this.dataset.inplace,this._root.replaceChildren(e),this._shown(!1),this._float();else{this._unfloat(),this.dataset.inplace="",delete this.dataset.floating,this._shown(!0);let a=document.createElement("span");a.className="tag",a.textContent="Shown at the bottom of the screen on the dashboard",this._root.replaceChildren(e,this._bar(),...this._edit||this._preview?[a]:[])}}_float(){this._host||(this._host=document.createElement("iniqdash-navbar-layer"),this._host.attachShadow({mode:"open"}),document.body.append(this._host));let e=document.createElement("style");e.textContent=yi+ra;let t=document.createElement("div");t.className="wrap",t.append(this._bar()),this._host.shadowRoot.replaceChildren(e,t);let a=()=>{let n=this._view||qi(this);if(!n||!this._host)return;let o=n.getBoundingClientRect();this._host.style.setProperty("--nb-left",`${Math.max(0,Math.round(o.left))}px`),this._host.style.setProperty("--nb-right",`${Math.max(0,Math.round(window.innerWidth-o.right))}px`);let s=Math.max(64,Math.ceil(t.getBoundingClientRect().height))+28;this._view=n,n.style.setProperty("padding-bottom",`calc(${s}px + env(safe-area-inset-bottom, 0px))`)};requestAnimationFrame(a),this._ro&&this._ro.disconnect(),this._ro=new ResizeObserver(()=>a()),this._ro.observe(t);{let n=qi(this);n&&this._ro.observe(n)}this._rs||(this._rs=()=>a(),window.addEventListener("resize",this._rs))}_unfloat(){this._ro&&(this._ro.disconnect(),this._ro=null),this._rs&&(window.removeEventListener("resize",this._rs),this._rs=null),this._host&&(this._host.remove(),this._host=null),this._view&&(this._view.style.removeProperty("padding-bottom"),this._view=null)}};customElements.get("iniqdash-navbar")||customElements.define("iniqdash-navbar",Wt);var sa=(l,e={},t=[])=>{let a=document.createElement(l);for(let[n,o]of Object.entries(e))n==="text"?a.textContent=o:n.startsWith("on")?a.addEventListener(n.slice(2),o):o!=null&&o!==!1&&a.setAttribute(n,o===!0?"":o);return(Array.isArray(t)?t:[t]).forEach(n=>n&&a.append(n)),a};function la(l){let e=o=>{let s={icon:typeof o.icon=="string"&&/^(?:mdi|bi):[a-z0-9-]{1,64}$/.test(o.icon)?o.icon:"mdi:circle-outline"};o.label&&(s.label=String(o.label).slice(0,24));let r=o.tap_action||{};return r.action==="navigate"&&r.navigation_path?(s.type="navigate",s.page=r.navigation_path):r.action==="url"&&r.url_path?(s.type="url",s.url=r.url_path):r.action==="fire-dom-event"&&typeof r.iniqdash_popup_id=="string"?(s.type="popup",s.popup=r.iniqdash_popup_id):o.entity?(s.type="ha",s.entity=o.entity):s.type="popup",s},t=(Array.isArray(l.buttons)?l.buttons:[]).slice(0,8).map(e),a={type:"bottombar",count:Math.max(1,t.length||1),buttons:t,float:!0};l.labels&&(a.labels=!0),l.style==="solid"&&(a.style="solid"),l.width==="full"&&(a.width="full");let n=Object.fromEntries(Object.entries(l).filter(([o])=>["grid_options","layout_options","visibility","view_layout"].includes(o)));return{type:"custom:iniqdash-widget",standard:a,...n}}var Ut=class extends HTMLElement{setConfig(e){if(this._config=e,this._done)return;this._done=!0;let t=la(e||{});setTimeout(()=>this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0})),0),this.shadowRoot||this.attachShadow({mode:"open"}),this.shadowRoot.replaceChildren(sa("p",{text:"This bar is now the IniqDash bottom bar — its settings open in a moment."}))}set hass(e){this._hass=e}};customElements.get("iniqdash-navbar-editor")||customElements.define("iniqdash-navbar-editor",Ut);var da=window.IniqHA,F=window.IniqStudioLibrary;Object.entries(Fe).forEach(([l,e])=>{let t=window.IniqComponents;t&&!t.editor(l)&&t.editor(l,()=>e.map(a=>({...a})))});function Yt(l="IniqDash Widget",e="Choose a widget in the card editor",t="mdi:widgets"){let a=document.createElement("div");a.className="iq-empty";let n=document.createElement("ha-icon");n.setAttribute("icon",t);let o=document.createElement("div"),s=document.createElement("b");s.textContent=l;let r=document.createElement("span");return r.textContent=e,o.append(s,r),a.append(n,o),a}var pa=`.iqst{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:4px;font-family:var(--ha-font-family-body,Roboto,sans-serif)}
@media(max-width:420px){.iqst{grid-template-columns:1fr}}
.iqst h3{grid-column:1/-1;margin:2px 4px 0;font-size:15px;font-weight:500;color:var(--primary-text-color)}
.iqst button{display:grid;grid-template-rows:104px 1fr;align-content:start;padding:0;border-radius:18px;overflow:hidden;text-align:left;cursor:pointer;font:inherit;color:var(--primary-text-color);
  background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#e0e0e0);box-shadow:0 2px 10px rgba(0,0,0,.06);transition:transform .14s,box-shadow .14s,border-color .14s}
.iqst button:hover,.iqst button:focus-visible{transform:translateY(-2px);box-shadow:0 12px 28px -8px rgba(0,0,0,.3);border-color:var(--primary-color);outline:0}
.iqst button[aria-current=true]{border-color:var(--primary-color);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary-color) 30%,transparent)}
.iqst .art{position:relative;overflow:hidden;background-size:cover;background-position:center}
.iqst .txt{padding:12px 16px 14px;display:grid;gap:3px}.iqst b{font-size:16px;font-weight:500}.iqst small{font-size:13px;line-height:1.35;color:var(--secondary-text-color)}
.iqst .a1{background:radial-gradient(120% 120% at 20% 10%,#3a4bd8 0,#1b1f3b 55%,#0d0f1c 100%)}
.iqst .ring{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;border:3px solid rgba(255,255,255,.18);border-top-color:#8fd3ff;border-right-color:#b48cff;animation:iqst-spin 2.4s linear infinite}
.iqst .ring2{width:54px;height:54px;margin:-27px 0 0 -27px;border-width:2px;border-top-color:#ffcf6e;border-right-color:transparent;animation-duration:1.6s;animation-direction:reverse}
.iqst .a1 ha-icon{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;--mdc-icon-size:26px}
@keyframes iqst-spin{to{transform:rotate(360deg)}}
.iqst .a2{background:linear-gradient(135deg,color-mix(in srgb,var(--primary-color) 22%,#fff),color-mix(in srgb,var(--primary-color) 8%,#fff));display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:18px 16px}
.iqst .a2 i{border-radius:12px;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.1);display:grid;place-items:center;color:var(--primary-color);--mdc-icon-size:24px}
.iqst .a2 i:nth-child(2){background:var(--primary-color);color:#fff}
.iqst .a3{background-color:#555}.iqst .a3::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,rgba(0,0,0,.45))}
.iqst .a3 .win{position:absolute;z-index:1;left:22%;right:22%;top:18px;bottom:-12px;border-radius:14px 14px 0 0;background:rgba(255,255,255,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  box-shadow:0 10px 30px rgba(0,0,0,.35);padding:10px;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:22px;gap:6px}
.iqst .a3 .win i{border-radius:7px;background:rgba(0,0,0,.12)}.iqst .a3 .win i:first-child{grid-column:1/-1;background:rgba(0,0,0,.22)}
.iqst .a4{background:linear-gradient(180deg,#1d2230 0%,#0f1218 100%)}
.iqst .a4 .pg{position:absolute;left:18px;right:18px;top:14px;display:grid;grid-template-columns:1fr 1fr;gap:6px}.iqst .a4 .pg i{height:22px;border-radius:7px;background:rgba(255,255,255,.08)}
.iqst .a4 .bar{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:6px;padding:6px;border-radius:99px;background:rgba(255,255,255,.12);box-shadow:0 8px 20px rgba(0,0,0,.45);animation:iqst-up 2.8s ease-in-out infinite}
.iqst .a4 .bar span{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#cfd3dc;--mdc-icon-size:18px}.iqst .a4 .bar span:first-child{background:#f97316;color:#111}
@keyframes iqst-up{0%,100%{transform:translate(-50%,0)}12%{transform:translate(-50%,-6px)}24%{transform:translate(-50%,0)}}
@media(prefers-reduced-motion:reduce){.iqst .ring,.iqst .a4 .bar{animation:none}.iqst button{transition:none}}`,Si="";window.addEventListener("iniqdash-start-view",l=>{Si=l.detail||""});function ca(){let l=document.createElement("div");l.className="iqst",l.dataset.k="iq-start-preview";let e=document.createElement("style");e.textContent=pa;let t=document.createElement("h3");t.textContent="What do you want to add?";let a=o=>{let s=document.createElement("ha-icon");return s.setAttribute("icon",o),s},n=(o,s,r,d,c)=>{let p=document.createElement("button");p.type="button",p.dataset.k=`iq-pv-${o}`,p.dataset.choice=o;let g=document.createElement("div");g.className=`art ${s}`,c(g);let x=document.createElement("div");x.className="txt";let f=document.createElement("b");f.textContent=r;let q=document.createElement("small");return q.textContent=d,x.append(f,q),p.append(g,x),p.setAttribute("aria-current",String(Si===o)),p.addEventListener("click",u=>{u.stopPropagation(),window.dispatchEvent(new CustomEvent("iniqdash-start-choice",{detail:o}))}),p};return l.append(e,t,n("animated","a1","Animated widgets","Designs made in Widget Studio — yours, the examples and the online gallery.",o=>{let s=document.createElement("i");s.className="ring";let r=document.createElement("i");r.className="ring ring2",o.append(s,r,a("mdi:washing-machine"))}),n("simple","a2","Simple widgets","Ready-made widgets for a light, a thermostat, media, a lock…",o=>["mdi:lightbulb-outline","mdi:thermostat","mdi:play-circle-outline"].forEach(s=>{let r=document.createElement("i");r.append(a(s)),o.append(r)})),n("popup","a3","Create a popup","A window with several widgets and cards — e.g. everything of one room.",o=>{let s=U("assets/img/library/rooms/living-room.webp");s&&(o.style.backgroundImage=`url("${s}")`);let r=document.createElement("div");r.className="win";for(let d=0;d<5;d++)r.append(document.createElement("i"));o.append(r)}),n("bottombar","a4","Bottom bar","Buttons that float at the bottom of the screen: open a popup, a page, switch a device.",o=>{let s=document.createElement("div");s.className="pg";for(let d=0;d<4;d++)s.append(document.createElement("i"));let r=document.createElement("div");r.className="bar",["mdi:home","mdi:lightbulb-group","mdi:thermostat","mdi:cog"].forEach(d=>{let c=document.createElement("span");c.append(a(d)),r.append(c)}),o.append(s,r)})),l}var ha=l=>{for(let e=l;e;e=e.parentNode||e.host)if(e.localName&&/^(hui-dialog-edit-card|hui-card-preview)$/.test(e.localName))return!0;return!1},ki=new Map,Gt=class extends HTMLElement{constructor(){super(),this._root=this.attachShadow({mode:"open"}),this._root.adoptedStyleSheets=[K()],Le(this._root),this._wrap=document.createElement("div"),this._wrap.className="iq-card",this._root.append(this._wrap),this._config=null,this._built=null,this._canvas={w:360,h:500};let e=window.IniqWidgetKit,t={tap:"tap_action",doubleTap:"double_tap_action",longPress:"hold_action"};e&&e.interactions&&e.interactions(this._wrap,{widget:"studio",label:()=>"",get:()=>Object.fromEntries(Object.entries(t).map(([a,n])=>{let o=this._config&&this._config[n]&&this._config[n].action;return[a,{action:o==="more-info"?"details":o==="popup"?"popup":"none"}]})),verbs:{details:()=>this._open("details")}}),this._wrap.addEventListener("maison:action",a=>{let n=a.detail&&a.detail.action;n&&n.type==="popup"&&(a.stopPropagation(),this._open("popup"))}),this._wrap.addEventListener("iq-studio-open",a=>{a.stopPropagation();let n=a.detail||{};this._open(n.open,n.entity)})}_sync(){this._wrap.iqInteractions&&this._wrap.iqInteractions.sync()}_firstEntity(){let e=this._config&&this._config.entities||{},t=this._def,a=window.IniqBinding;return(t&&a?a.slotsOf(t).map(o=>o.id):Object.keys(e)).map(o=>e[o]).find(Boolean)||Object.values(e).find(Boolean)||null}_open(e,t){let a=this._config&&this._config.popup;if(e==="popup"&&a&&typeof a.id=="string"&&a.id){ee(a.id,this._wrap);return}if(e==="popup"&&a&&typeof a.card=="string"&&a.card){Je(a.card,this._wrap);return}if(e==="popup"&&a&&(a.widget||a.design)){this._popup();return}let n=t||this._firstEntity();n&&this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:n}}))}_popupEntities(e){let t=this._config,a=t.popup_entities&&typeof t.popup_entities=="object"?t.popup_entities:null,n=window.IniqBinding,o=n?n.slotsOf(e):[],s=t.entities||{},r=this._def&&n?n.slotsOf(this._def):[],d={},c=new Set;return o.forEach(p=>{if(a&&a[p.id]){d[p.id]=a[p.id],c.add(a[p.id]);return}let g=q=>!!q&&(!p.domains||p.domains.includes(q.split(".")[0]))&&!c.has(q),x=r.find(q=>q.label===p.label&&g(s[q.id])),f=x?s[x.id]:Object.values(s).find(g);f&&(d[p.id]=f,c.add(f))}),d}async _popup(){let e=this._config.popup;try{let t,a;if(e.widget&&F.ID.test(e.widget)?(await F.ready(),t=e.widget,a=F.get(t)&&F.get(t).definition):typeof e.design=="string"&&G.includes(e.design)&&(a=await pe(e.design),t=Be(e.design),F.register(t,a)),!a){this._open("details");return}this._pop&&this._pop.close();let n=document.createElement("dialog");n.className="iq-pop",n.setAttribute("aria-label",a.meta&&a.meta.name||"Popup");let o=document.createElement("div");o.className="iq-pop__box";let s=a.canvas||{w:360,h:500};o.style.setProperty("--iq-pop-w",`${Math.max(280,Math.min(560,Math.round(s.w*1.25)))}px`),o.style.aspectRatio=`${s.w} / ${s.h}`;let r=document.createElement("button");r.type="button",r.className="iq-pop__x",r.setAttribute("aria-label","Close"),r.textContent="×",r.addEventListener("click",()=>n.close()),o.append(window.MaisonStudioWidget.create({definition:t,entities:this._popupEntities(a)})),o.addEventListener("iq-studio-open",d=>{d.stopPropagation(),d.detail&&d.detail.open==="details"&&this._open("details",d.detail.entity)}),n.append(r,o),n.addEventListener("click",d=>{d.target===n&&n.close()}),n.addEventListener("close",()=>{n.remove(),this._pop===n&&(this._pop=null)}),this._root.append(n),this._pop=n,n.showModal(),r.focus()}catch(t){console.error("IniqDash popup",t),this._open("details")}}setConfig(e){if(!e||typeof e!="object")throw new Error("Invalid configuration");let t=typeof e.widget=="string"&&F.ID.test(e.widget),a=e.detached===!0&&e.definition&&typeof e.definition=="object"&&e.definition.meta,n=typeof e.design=="string"&&/^[a-z0-9-]{1,60}$/.test(e.design);if(e.standard!==void 0){let r=e.standard;if(!r||typeof r!="object"||Array.isArray(r)||typeof r.type!="string"||!/^[a-z][a-z0-9]{1,30}$/.test(r.type))throw new Error("standard: { type: <IniqDash widget>, … }");if(e.rows!==void 0&&(!Number.isInteger(e.rows)||e.rows<1||e.rows>24))throw new Error("rows: 1 to 24");let d=JSON.stringify(["standard",r,e.rows]);if(this._config=e,this._sync(),d===this._key)return;this._key=d,this._def=null,this._buildStandard();return}if(delete this._wrap.dataset.std,this._wrap.style.removeProperty("--iq-std-h"),!t&&!a&&!n){if(e.widget!==void 0||e.design!==void 0||e.definition!==void 0)throw new Error("Choose an IniqDash widget");this._config=e,this._sync(),this._key="empty",this._token=null,this._wrap.style.aspectRatio="",this.dataset.mode="empty",this._wrap.replaceChildren(Yt()),this._startDraw();return}if(e.entities!==void 0&&(typeof e.entities!="object"||Array.isArray(e.entities)))throw new Error("entities must map each source to an entity");for(let[r,d]of Object.entries(e.entities||{}))if(!/^s[0-9a-f]{8}$/.test(r)||d!==null&&d!==""&&!/^[a-z0-9_]+\.[a-z0-9_]+$/.test(String(d)))throw new Error(`Invalid entity for ${r}`);let o=JSON.stringify([e.widget,e.detached,e.definition,e.design,e.entities||{},e.settings||{},e.modes||{}]);this._config=e,this._sync();let s=e.detached&&e.definition&&e.definition.canvas?e.definition.canvas:e.widget&&F.get(e.widget)&&F.get(e.widget).definition.canvas||ki.get(this._canvasKey());s&&(this._canvas={w:s.w,h:s.h}),o!==this._key&&(this._key=o,this._build())}set hass(e){try{da.setHass(e)}catch(t){console.error("IniqDash",t)}e&&e.connection&&F.attach(e.connection),this._hass=e}async _build(){let e=this._config,t=this._token=Symbol("build");try{let a,n;if(e.detached===!0&&e.definition?(n=e.definition,a=Jt(n),F.register(a,n)):e.widget?(await F.ready(),a=e.widget,n=F.get(a)&&F.get(a).definition,this._offLib&&this._offLib(),this._offLib=F.onChange(s=>{if(s===a){let r=F.get(a);r&&this._shape(r.definition)}})):(n=await pe(e.design),a=Be(e.design),F.register(a,n)),t!==this._token)return;n&&this._shape(n),this._def=n||null;let o=window.MaisonStudioWidget.create({definition:a,entities:{...e.entities||{}},settings:{...e.settings||{}},...e.modes?{modes:e.modes}:{}});this._wrap.replaceChildren(o),this._built=o,this.dataset.mode=e.detached?"detached":e.widget?"linked":"example"}catch(a){let n=document.createElement("p");n.className="iq-error",n.textContent=`IniqDash: ${a.message||a}`,this._wrap.replaceChildren(n)}}_stdRows(){let e=this._config||{};return e.rows||Z[e.standard&&e.standard.type]||4}async _buildStandard(){let e=this._config,t=this._token=Symbol("build"),a=e.standard,{type:n,...o}=a;this.dataset.mode="standard",this._wrap.style.aspectRatio="",this._wrap.dataset.std=n;let s=r=>{let d=this._stdRows(),c=!this.demo&&!!(r&&r.types(!0).includes(n)&&r.unlinked(n,o));return this._canvas={w:480,h:c?112:d*40+(d-1)*12},this._wrap.style.setProperty("--iq-std-h",`${this._canvas.h}px`),c};s(window.IniqStandard);try{let r=await W();if(t!==this._token)return;if(this._root.adoptedStyleSheets.includes(r.sheet)||(this._root.adoptedStyleSheets=[...this._root.adoptedStyleSheets,r.sheet]),!r.types(!0).includes(n))throw new Error(`unknown IniqDash widget "${n}"`);let d=this._reported,c=s(r);if(d&&JSON.stringify(d)!==JSON.stringify(this._grid())&&this.dispatchEvent(new Event("ll-rebuild",{bubbles:!0,composed:!0})),c){this._wrap.replaceChildren(Yt(`IniqDash ${r.name(n)}`,"Choose an entity in the card editor","mdi:view-dashboard-variant-outline"));return}let p=document.createElement("div");p.className="iq-std",p.append(r.build(n,o,{demo:!!this.demo})),this._built=p;let g=et(n,o);if(this._float||(this._float=new Qe(this)),g&&this.isConnected&&!ci(this)){this._float.show(p,g,[r.sheet]),this._wrap.replaceChildren(),this.dataset.floating=g;return}this._float.hide(),delete this.dataset.floating;let x=g?Object.assign(document.createElement("p"),{className:"iq-float-note",textContent:g==="bottom"?"Floats at the bottom of the screen on the dashboard":`Floats in the ${g.replace("-"," ")} corner of the screen on the dashboard`}):null;x&&(x.dataset.k="iq-float-note",x.style.cssText="margin:6px 4px 0;font:500 12px/1.3 var(--font, sans-serif);color:var(--text-muted,#8a8f9c);text-align:center"),this._wrap.replaceChildren(...[p,x].filter(Boolean))}catch(r){if(t!==this._token)return;let d=document.createElement("p");d.className="iq-error",d.textContent=`IniqDash: ${r.message||r}`,this._wrap.replaceChildren(d)}}_shape(e){if(!e||!e.canvas)return;let t=this._reported;this._canvas={w:e.canvas.w,h:e.canvas.h},ki.set(this._canvasKey(),{...this._canvas}),t&&JSON.stringify(t)!==JSON.stringify(this._grid())&&this.dispatchEvent(new Event("ll-rebuild",{bubbles:!0,composed:!0})),this._wrap.style.aspectRatio=`${e.canvas.w} / ${e.canvas.h}`,this._wrap.style.setProperty("--iq-ratio",String(e.canvas.w/e.canvas.h))}set layout(e){this._layout=e,e==="grid"?this.dataset.layout="grid":delete this.dataset.layout}get layout(){return this._layout}getCardSize(){return this.dataset.mode==="empty"?2:Math.max(3,Math.ceil(this._canvas.h/50))}_canvasKey(){let e=this._config||{};return e.detached?"detached":e.widget||`design:${e.design}`}getGridOptions(){return this._reported=this._grid(),this._reported}_grid(){if(this.dataset.mode==="empty")return{columns:12,rows:"auto",min_columns:3,min_rows:1};if(this.dataset.mode==="standard"){let e=this._config&&this._config.standard&&this._config.standard.type,t=window.MaisonRegistry,a=t&&e&&t.TYPES[e];return a?Qt(e,a.size,this._config.rows):{columns:12,rows:Math.min(12,Math.max(1,Math.round((this._canvas.h+8)/64))),min_columns:3,min_rows:1}}return We(this._canvas)}static getConfigElement(){return document.createElement("iniqdash-widget-editor")}static getStubConfig(){return{}}_startDraw(){if(this.dataset.mode!=="empty")return;let e=!!this._preview||ha(this),t=!!this._wrap.querySelector(".iqst");e&&!t?this._wrap.replaceChildren(ca()):!e&&t&&this._wrap.replaceChildren(Yt()),this._viewH||(this._viewH=a=>this._wrap.querySelectorAll(".iqst button").forEach(n=>n.setAttribute("aria-current",String(n.dataset.choice===a.detail))),window.addEventListener("iniqdash-start-view",this._viewH))}set preview(e){let t=!!this._preview;this._preview=!!e,this._startDraw(),t!==this._preview&&this.dataset.mode==="standard"&&this._config&&et(this._config.standard.type,this._config.standard)&&this._buildStandard()}get preview(){return!!this._preview}set editMode(e){let t=!!this._edit;this._edit=!!e,t!==this._edit&&this.dataset.mode==="standard"&&this._buildStandard()}get editMode(){return!!this._edit}disconnectedCallback(){this._float&&this._float.hide(),this._viewH&&(window.removeEventListener("iniqdash-start-view",this._viewH),this._viewH=null),this._pop&&this._pop.close(),this._offLib&&(this._offLib(),this._offLib=null)}connectedCallback(){this.dataset.mode==="standard"&&this._config&&this._config.standard&&et(this._config.standard.type,this._config.standard)&&setTimeout(()=>this._buildStandard(),0),this.dataset.mode==="empty"&&setTimeout(()=>this._startDraw(),0),this._config&&!this._offLib&&this._config.widget&&!this._config.detached&&(this._key=null,this.setConfig(this._config))}};customElements.get("iniqdash-widget")||customElements.define("iniqdash-widget",Gt);customElements.get("iniqdash-widget-editor")||customElements.define("iniqdash-widget-editor",pt);window.customCards=window.customCards||[];window.customCards.some(l=>l.type==="iniqdash-widget")||window.customCards.push({type:"iniqdash-widget",name:"IniqDash Widget",description:"Every IniqDash card in one: a ready-made widget (light, climate, media…), your own Widget Studio design, or a popup.",preview:!0,documentationURL:we});console.info(`%c IniqDash widget %c ${X} `,"background:#3b82f6;color:#fff;border-radius:3px 0 0 3px","background:#222;color:#fff;border-radius:0 3px 3px 0");
