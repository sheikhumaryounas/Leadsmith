---
name: Leadsmith
description: Turns a small fabrication workshop's enquiries into priced quotes and booked jobs.
colors:
  bg: "#f6f5f2"
  surface: "#ffffff"
  surface-2: "#f9f8f6"
  stripe: "#efede9"
  divider: "#f0eeea"
  line: "#e8e5e0"
  line-2: "#dcd8d1"
  field-line: "#8f897f"
  ink: "#17181b"
  ink-2: "#55585e"
  ink-3: "#64666b"
  on-ink: "#f6f5f2"
  nav-bg: "#131416"
  side: "#17181b"
  side-hi: "#25272c"
  side-line: "#30333a"
  side-ink: "#eeede9"
  side-ink-2: "#a9acb1"
  side-ink-3: "#8a8f97"
  accent: "#c4501a"
  accent-hover: "#ad4512"
  accent-deep: "#9a3b10"
  accent-tint: "#fcebe1"
  accent-line: "#efc6ae"
  on-accent: "#ffffff"
  brand: "#ff6b1a"
  steel: "#8a929c"
  green: "#1f6b42"
  green-tint: "#e3f1e8"
  blue: "#2f6fca"
  blue-tint: "#e6eef9"
  amber: "#86600d"
  amber-tint: "#f7eed7"
  red: "#a5402f"
  red-tint: "#f7e4e0"
  note: "#fdf9f0"
  bg-dark: "#0f1012"
  surface-dark: "#17181b"
  surface-2-dark: "#1c1d21"
  stripe-dark: "#222429"
  line-dark: "#27292e"
  line-2-dark: "#34373d"
  field-line-dark: "#6c7078"
  ink-dark: "#edece8"
  ink-2-dark: "#a8abb1"
  ink-3-dark: "#8f939a"
  accent-deep-dark: "#f4965f"
  accent-tint-dark: "#2a1a11"
typography:
  display:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "clamp(26px, 3vw, 34px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  figure:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "clamp(40px, 5vw, 60px)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.025em"
    fontFeature: "\"tnum\""
  title:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"ss01\", \"cv11\", \"tnum\""
  label:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.4
  reference:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    fontFeature: "\"tnum\", \"lnum\""
rounded:
  tag: "4px"
  sm: "8px"
  md: "10px"
  card: "14px"
  panel: "18px"
  full: "999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "12": "48px"
  "16": "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "38px"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
  button-primary-disabled:
    backgroundColor: "{colors.stripe}"
    textColor: "{colors.ink-3}"
  button-ghost:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "38px"
  button-ghost-hover:
    backgroundColor: "{colors.surface-2}"
  button-small:
    rounded: "{rounded.sm}"
    padding: "4px 12px"
    height: "32px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "44px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.card}"
    padding: "24px"
  panel-graphite:
    backgroundColor: "{colors.side}"
    textColor: "{colors.side-ink}"
    rounded: "{rounded.panel}"
    padding: "28px 32px"
  chip-filter:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 14px"
    height: "36px"
  chip-filter-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  nav-item:
    textColor: "{colors.side-ink-2}"
    rounded: "{rounded.sm}"
    padding: "0 9px"
    height: "36px"
  nav-item-current:
    backgroundColor: "{colors.side-hi}"
    textColor: "{colors.side-ink}"
  pill-status:
    rounded: "{rounded.full}"
    padding: "2px 10px"
    typography: "{typography.label}"
---

# Design System: Leadsmith

This file is the single source of design rules for Leadsmith. Tokens live in `src/styles.css` (`:root` for light, `[data-theme="dark"]` for dark) and app-only styles in `src/app.css`. When this file and the code disagree, fix one of them in the same change. Product truth (users, purpose, what is and isn't built) lives in `PRODUCT.md`.

## Overview

**Creative North Star: "The Job Sheet"**

Leadsmith should read like a good workshop job sheet: clear boxes, figures in straight columns, the next job written at the top, and nothing on the page that isn't about the work. Its users run a fab shop and check the app between jobs, on a phone in the workshop or at a desk at the end of the day. Every screen answers "what needs me now?" before anything else, and then gets out of the way.

The world is a fab shop: graphite steel for the sidebar and the hero panels, a warm off-white like a clean sheet for the workspace, and one rust accent, the colour of freshly cut steel, used so rarely that it always means "this one". Density is operational rather than airy. Rows are tight, figures are tabular, and labels are short and in the workshop's own words. Status colours report facts (won, sent, due, lost) and never decorate.

The character is plain-spoken, workmanlike and a little warm. Rejected so far: generated photography (tried on the sign-in panel and the empty states, then removed at the user's request) and slashed or dotted zeros (every zero is plain).

**Key Characteristics:**
- Graphite shell, warm off-white workspace, one rust accent per screen.
- Geist throughout, with tabular figures so money and references line up.
- Soft neutral shadows in light mode; surface steps and hairlines in dark mode.
- Corners step down from panel (18) to card (14) to control (10).
- The Dashboard's graphite pipeline card, the "needs you" focus card and the weekly chart carry the colour. Everything else stays quiet.

## Colors

One warm neutral ramp, one rust accent, toned status colours, and graphite for the shell. Light is the default. Dark uses the same token names with its own values (the `-dark` keys above).

### Primary
- **Cut-Steel Rust** (`accent`): the primary button, the current selection and the one figure that matters on a screen. White on it measures 4.66:1. `accent-hover` is its pressed and hover shade.
- **Deep Rust** (`accent-deep`): the accent used as text or links. It turns light (`accent-deep-dark`) on dark surfaces.
- **Rust Wash** (`accent-tint`, `accent-line`): "needs you" surfaces, the focus card and missing-detail chips. The accent ring on focused fields is the accent at 18% (28% in dark).
- **Anvil Orange** (`brand`): the anvil in the logo only. Never used for UI.

### Neutral
- **Clean Sheet** (`bg`): the page background.
- **White Card** (`surface`): cards, inputs and table bodies. `surface-2` is table headers, hover rows and inset boxes.
- **Chalk Dust** (`stripe`): hover on neutral controls, board columns and the segmented control track.
- **Pencil Lines** (`divider`, `line`, `line-2`): rows inside a card, card borders, and stronger dividers.
- **Field Edge** (`field-line`): input borders, 3:1 on the surface.
- **Graphite Ink** (`ink`, `ink-2`, `ink-3`): primary, secondary and muted text. `on-ink` is text on an ink fill (selected chip, keycap).
- **Shop Graphite** (`nav-bg`, `side`, `side-hi`, `side-line`): the sidebar, hero card, modal bar, draft header, toasts, tooltips and the save bar. These stay graphite in both themes. Text on them uses `side-ink`, `side-ink-2` and `side-ink-3`.
- **Bare Steel** (`steel`): the single chart series and neutral pipeline marks.

### Status
- **Won Green** (`green`, `green-tint`), **Sent Blue** (`blue`, `blue-tint`), **Due Amber** (`amber`, `amber-tint`) and **Lost Red** (`red`, `red-tint`) mark won, sent, due and lost or error. Each has a deeper `-ink` text shade in `:root`.
- **Note Paper** (`note`): the background of notes fields.

### Named Rules
**The One Rust Rule.** The accent appears once or twice per screen: one primary button, the current nav item and one key figure. In a list of actions, only the first row's button is accent and the rest are ghost.

**The Status Is a Fact Rule.** A pill is green because the job is won. Status colours never decorate, and colour never carries meaning alone: pills have words, confidence chips have a number, and charts have a table.

**The No-Hex Rule.** Components never use a raw hex. Add a token with a value for both themes. All 27 key pairs passed in both themes on 2026-12-04 (text 4.5:1, input borders and chart marks 3:1). Re-run the check after changing any token.

## Typography

**Display Font:** Geist (with Inter, system-ui)
**Body Font:** Geist (with Inter, system-ui)
**Reference Font:** Geist with tabular, lining figures. The `--mono` token now points at Geist, because every monospace face available (Consolas, Geist Mono) draws a slashed or dotted zero, and the user chose plain zeros everywhere.

**Character:** One quiet, modern grotesque doing every job, tuned with `ss01` and `cv11`. Hierarchy comes from size and weight, not from mixing families.

### Hierarchy
- **Display** (600, 26 to 34px, 1.12, -0.035em): page titles (`h1`).
- **Figure** (500, 14 to 60px, -0.025 to -0.03em on large sizes, tabular): money and big counts. The hero figure is 40 to 60px, focus card 56px, stat tiles 26 to 30px.
- **Title** (600, 16px, -0.015em; 18px in the focus card): section and card titles (`h2`).
- **Body** (400 and 500, 14px, 1.5): body text, table cells and nav.
- **Label** (400 to 500, 12 to 13px): labels, meta, captions and table headers.
- **Reference** (500, 11 to 13px, tabular and lining figures): job, quote and invoice numbers (`J-0088`, `Q0142`, `INV-0088`), keycaps, chart axis labels and small counts.

### Named Rules
**The Three Weights Rule.** 400, 500 and 600 only (600 for headings and `b`/`strong`). Never 700 or more.

**The Sentence Case Rule.** Sentence case everywhere. No uppercase labels with letter spacing, and no italics for emphasis. Negative tracking only on headings and figures of 16px and up.

**The Plain Zero Rule.** `"zero" 0` is set on `body`. Never use a font or feature that draws a slashed or dotted zero.

**The Whole Dollars Rule.** Money on screen is whole dollars through `gbp()` (`$48,210`), or `kf()` on chart axes (`$48.2K`). PDFs show cents (`gbp2()`). Never "£".

## Layout

- **Shell:** a graphite sidebar 248px wide (72px collapsed with `[`), then the workspace. A sticky glass top bar 60px tall (56px on phones). Page content is capped at 1200px.
- **Grid:** everything sits on a 4px grid (4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64). A 2px nudge is fine inside a small control.
- **Rhythm:**
  - Controls: 4 to 12px inside.
  - List rows: 12 to 16px padding, 0 to 8px between rows.
  - Cards: 20 to 24px padding (16px on phones), 16px between cards.
  - Page sections: 28 to 40px apart.
  - Icon to label: 8px (12px in sidebar nav).
- **Dashboard bento:** a 12-column grid.
  - Row 1: hero (8) and focus card (4).
  - Row 2: three stat tiles (4 each).
  - Row 3: needs-you list (7) and money to collect (5).
  - Row 4: the weekly chart (12).
- **Sidebar nav:** rows are 36px tall with 2px between them. Group labels sit 20px above and 8px below their items.

### Responsive

| Width | Layout |
|---|---|
| > 1100 | Sidebar and the full bento |
| 861 to 1100 | Bento pairs stack; detail grids drop to one column under 1000 |
| ≤ 860 | Sidebar becomes a bottom tab bar of the five main pages; compact top bar with an accent add button; stat tiles two-up, then stacked |
| ≤ 560 | One column, 16px card padding, tables reflow into stacked rows, modals open as bottom sheets |

No horizontal page scroll from 360px up. Boards scroll sideways inside their own wrapper. Text is never below 11px (tab bar labels), and 12px elsewhere. Touch targets are at least 44×44 under `pointer: coarse`.

## Elevation & Depth

A hybrid. In light mode, soft neutral shadows lift surfaces off the clean-sheet background, always paired with a hairline border. In dark mode, depth comes from surface steps and hairlines, and deeper shadows are kept for floating layers only. Shadows are never coloured.

### Shadow Vocabulary
- **Control** (`--shadow-xs`): buttons, chips, inputs and search.
- **Card** (`--shadow-sm`): cards, table wrappers and the selected segment.
- **Lifted** (`--shadow-md`): hovered tiles and board cards, graphite panels, tooltips and the save bar.
- **Floating** (`--shadow-lg`): modals, the command palette and toasts.

### Named Rules
**The Neutral Gradient Rule.** No hue gradients, gradient text, glows or coloured shadows. A gradient is allowed only inside one neutral, as in the skeleton shimmer or the hatched "this week" chart column.

**The Graphite-Only Texture Rule.** A faint dot grid appears only inside graphite panels (the hero card, the sign-in side panel). Nowhere else.

## Shapes

Gently rounded, stepping down as surfaces nest.

| Element | Radius |
|---|---|
| Keycap, tag, source chip | 4 to 6px |
| Small button, menu row | 8px |
| Button, input, segmented control, row | 10px |
| Card, table wrapper | 14px |
| Hero, focus card, modal, palette, settings card, draft | 18px |
| Status pill, filter chip, avatar | full |

### Named Rules
**The Concentric Rule.** Where surfaces nest with an even inset, the outer radius equals the inner radius plus the padding plus the border. Examples: segmented control 10 = 6 + 3 + 1, board column 21 = 10 + 10 + 1, sign-in sample box 23 = 10 + 12 + 1. Past 24px of padding, each surface keeps its own token. An inner radius is never below 4px.

## Components

### Buttons
Solid and quiet. One primary per view.
- **Shape:** 10px corners. 38px tall; small is 32px with 8px corners, large is 44px, and every button is 44px on touch.
- **Primary (`btn-accent`):** rust with white text and a faint top highlight. A disabled primary turns neutral (chalk-dust fill, muted text), never faded orange.
- **Ghost (`btn-ghost`):** white with a `line-2` border. This is the secondary action.
- **Flow variants:** `btn-dark` and `btn-green` for the draft and won flows, and `btn-bar` on graphite bars.
- **Icon side:** the side with the icon gets 2px less padding (14px instead of 16, 10px instead of 12 on small buttons). A trailing icon is marked with `ic-end`.
- **States:** hover changes colour only, behind `@media (hover: hover)`. Press scales to .97 over 140ms. Busy shows a spinner, `aria-busy` and a "Saving…" label.

### Chips and Pills
- **Filter chip:** fully round, 36px tall, white with a hairline, and a count bubble in reference type. Selected is an ink fill with on-ink text.
- **Status pill:** one per row, words plus colour, 12px and 500 weight. Shows a small icon or dot when it helps.
- **Confidence chip:** a number only, coloured by band (green, amber, red).

### Cards / Containers
- **Corner Style:** 14px (`rounded.card`); panels are 18px.
- **Background:** White Card on Clean Sheet.
- **Shadow Strategy:** a card shadow plus a `line` hairline (see Elevation & Depth).
- **Internal Padding:** 24px (16px on phones).
- **Graphite panel:** the hero, the modal bar, the draft header, toasts and the save bar. Shop graphite with side-ink text, the same in both themes.

### Inputs / Fields
- **Style:** a 44px field with 10px corners, a white surface and a `field-line` border.
- **Labels:** always visible. Optional fields carry a muted `optional` tag.
- **Focus:** an accent border plus a 3px accent ring.
- **Errors:** validated on submit. The error sits under its field (alert icon, `role="alert"`, linked with `aria-describedby`), and focus moves to the first invalid field.
- **Read-only:** `surface-2` with `ink-2` text.

### Navigation
- **Sidebar:**
  - Content: brand row, the accent "Add enquiry" button with an `N` keycap, grouped nav, then Weekly report, Settings and the user at the bottom.
  - Items: 14px, 500 weight, `side-ink-2`. Hover moves to `side-hi`.
  - Current item: `side-hi` surface, a hairline ring over a transparent border (so high-contrast mode keeps an edge), and a 3px rust bar on the left.
- **Top bar:**
  - Surface: glass (78% off-white with backdrop blur).
  - Left: business name › page title.
  - Right: the Ctrl+K search button, the bell (badge = things that need you) and the theme toggle.
- **Phones (≤ 860):** a graphite bottom tab bar. The current tab's rust bar sits on its top edge.
- **Command palette (Ctrl+K or `/`):** a combobox with a listbox. No open animation.

### Tables and Boards
- **Tables:** `surface-2` header with 12px `ink-3` text, then `divider` rows. Numbers are right-aligned.
- **Linked rows:** the name is a real link stretched over the row. Rows show `surface-2` and a 3px rust bar on the first cell on hover (mouse only) and on keyboard focus.
- **Boards (enquiries and jobs):** each column has a stage dot, a count, the column total in reference type, and a dashed "Nothing here" when empty. Columns have 21px corners around 10px cards. Cards lift 1px on hover.

### Icons
- **Set:** line icons from `src/lib/icons.jsx`, rendered with `<Icon name="…" />`. Each is a single `currentColor` SVG on a 24 viewBox with round caps.
- **Stroke:** a fixed `2px` beside medium and semibold labels, and `1.5px` beside regular text (contact chips, search, crumbs). `vector-effect: non-scaling-stroke` keeps it the same at every size.
- **Size:** 16px inline and in buttons, 18px in the sidebar and top bar.
- **Colour:** icons take their text's colour. The only coloured icons are the sign-in panel points.
- **Never:** no emoji in the interface, no second icon library.

### Logo
- **Wordmark:** lowercase "leadsmith" (Space Grotesk Bold drawn as paths) with the anvil as the dot of the i. Letters take the text colour; the anvil is Anvil Orange.
- **Tile:** the anvil on a graphite tile, used for the sidebar, the phone top bar and the favicons.
- **Never:** redraw it in a live font or recolour the anvil.

### Signature: Dashboard
- **Hero (8 columns):** a graphite panel with the big pipeline figure and the stacked pipeline bar with its four columns.
- **Focus card:** rust-washed, with the count as a big figure, the first task, stacked avatars and one Start now button. When nothing needs the owner, it turns neutral with a green check tile.
- **Weekly chart:** one steel series on a dashed grid with 4px rounded tops. The best week is rust with a direct label, and the current week is hatched. Each column has a graphite tooltip, and the chart offers "Show as table".

## Do's and Don'ts

### Do:
- **Do** lead every screen with the next action ("what needs me now?").
- **Do** keep the accent to one primary button, the current nav item and one key figure per screen.
- **Do** set money and counts in Geist with tabular figures, and references (`J-0088`, `Q0142`) in reference type.
- **Do** put every hover style behind `@media (hover: hover)`, and hover motion behind `(hover: hover) and (pointer: fine)`.
- **Do** keep a `1px solid transparent` border under any shadow ring that marks a selected state.
- **Do** pair every light-mode card shadow with a hairline border.
- **Do** keep text 4.5:1 and input borders and chart marks 3:1 in both themes.

### Don't:
- **Don't** use hue gradients, gradient text, glows or coloured shadows.
- **Don't** use weights of 700 or more, uppercase tracked labels or italics for emphasis.
- **Don't** use a raw hex in a component, or a font that draws a slashed or dotted zero.
- **Don't** show "£" or pounds anywhere. Money is "$".
- **Don't** add generated photography or emoji.
- **Don't** decorate with status colours, or let colour carry meaning alone.
- **Don't** redraw or recolour the logo.

## Motion

- **Gate by frequency:**
  - Opened from the keyboard or 100+ times a day (the Ctrl+K palette, pages opened with shortcut keys): no animation.
  - Tens of times a day (hover, filter chips, rows): colour only, 150ms.
  - Occasional (modals, sheets, toasts, the save bar): a real entrance and exit.
  - Rare (all caught up): a small delight; the tick draws itself.
- **Purpose:** name it first (feedback, state, where it came from, or bridging a change).
- **Curves:**
  - `--ease: cubic-bezier(.23,1,.32,1)` for entering, leaving and pressing.
  - `--ease-in-out: cubic-bezier(.77,0,.175,1)` for movement across the screen.
  - `--ease-drawer: cubic-bezier(.32,.72,0,1)` for bottom sheets.
  - Never ease-in. Linear only for the toast countdown and spinners.
- **Durations:** UI stays under 300ms unless it is a sheet.
  - Press 140ms. Hover and toggles 150ms. Tooltip 150ms. Pills 200ms.
  - Modal 240ms in, 160ms out. Sheet 320ms in, 200ms out.
  - Page enter 240ms. `.stagger` grids 260ms with 40ms steps. Chart columns 280ms.
- **Properties:** transform, opacity and colours. Never width, height, top or left. Nothing starts at `scale(0)`; use .97 with opacity 0. Chart columns growing from the baseline are the one exception, because they are data.
- **Exits** mirror entrances and are faster.
- **Retargeting:** toasts and toggles use transitions, so a second trigger retargets instead of restarting.
- **Reduced motion is gentler, not none.** The same keyframe names are redefined as plain fades at the end of `app.css`, and press, lift and nudge transforms are dropped. Only spinners, the shimmer and the toast countdown stop completely.

## Behaviour

- **Links and buttons:** going somewhere is a link, doing something is a button. Table rows, board cards, dashboard tiles and the bell are real links.
- **URLs:** filters live in the URL (Enquiries and Today `?filter=`, Jobs `?show=`, Weekly report `?ago=`).
- **Nothing irreversible happens in one click.** Emails, Mark as won and the job payment and fitting steps wait 5 seconds with an Undo. A new form address and removing a teammate ask first, with focus on the safe choice. Modals holding typed text ask before discarding it.
- **Unsaved changes:** leaving Settings with unsaved changes asks first. Autosave sends a waiting save when the page closes.
- **Back:** returns where you came from, with filters intact.
- **Focus:** a button that scrolls to a card also moves focus to it. Focus is never hidden behind the sticky bars.
- **Toasts:** they report things that finished, never validation errors. They pause while hovered or focused.
- **Dialogs:** they trap Tab, close with Esc and return focus. On phones they open as bottom sheets.

## Copy

- **Titles:** the title names the page or the period. No greetings.
- **No repeats:** say a thing once per screen, with one action per destination.
- **Punctuation:** no exclamation marks, and no full stop on labels, buttons, headlines or single-line ledes.
- **Changes:** say what changed and compared to what (`+$4,200 this week`).
- **Words:** use the workshop's own words: enquiry, quote, job, deposit, balance, fitting.
- **Customer text:** customer words keep their casing (job names appear as typed in subjects and quote lines).
