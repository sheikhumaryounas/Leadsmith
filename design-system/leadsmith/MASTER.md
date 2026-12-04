# Leadsmith design system (v2)

The rules every Leadsmith screen follows. Tokens live in `src/styles.css` (`:root` for light, `[data-theme="dark"]` for dark) and app-only styles in `src/app.css`. When this file and the code disagree, fix one of them in the same change.

Page-specific rules go in `pages/<page>.md` and override this file for that page only.

v2 (December 2026) replaced the light sidebar and Archivo/IBM Plex with a graphite sidebar, a glass top bar, Geist, and a dark theme.

## Direction

- **Product.** Turns a small fabrication workshop's enquiries into priced quotes and booked jobs, for the owner who also runs the shop floor.
- **Character.** Plain-spoken, workmanlike, a little warm.
- **World.** A fab shop: graphite steel, chalk on steel, job sheets, the rust colour of cut steel.
- **Moments.** The graphite pipeline card and the "needs you" card on the Dashboard, and the weekly chart. These carry colour. Everything else stays quiet.
- **Signature.** References are set in Geist Mono: job, quote and invoice numbers (`J-0088`, `Q0142`, `INV-0088`), keycaps, chart axis labels and small counts. Money and big figures are Geist with tabular figures, so commas sit tight.

## Themes

- Light is the default look. Dark uses the same token names with its own values.
- The choice is stored as `leadsmith-theme` (`light`, `dark` or `system`). `system` follows the device. An inline script in `index.html` sets `data-theme` on `<html>` before first paint, so the page never flashes.
- Toggle with the sun/moon button in the top bar, the `T` key, or "Switch to dark mode" in Ctrl+K. While switching, `.theming` on `<html>` cross-fades colours for about 300ms.
- The sidebar, the hero card, toasts, tooltips and the save bar are graphite in both themes.

## Colour

One warm neutral ramp, one accent, toned semantic colours. Never use a raw hex in a component. Add a token instead, with a value for both themes.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f6f5f2` | `#0f1012` | Page background |
| `--surface` | `#ffffff` | `#17181b` | Cards, inputs, table body |
| `--surface-2` | `#f9f8f6` | `#1c1d21` | Table header, hover rows, inset boxes |
| `--stripe` | `#efede9` | `#222429` | Hover on neutral controls, board columns, segmented control track |
| `--divider` / `--line` / `--line-2` | `#f0eeea` / `#e8e5e0` / `#dcd8d1` | `#222428` / `#27292e` / `#34373d` | Rows in a card, card borders, stronger dividers |
| `--field-line` | `#8f897f` | `#6c7078` | Borders of inputs (3:1 on surface) |
| `--ink` / `--ink-2` / `--ink-3` | `#17181b` / `#55585e` / `#64666b` | `#edece8` / `#a8abb1` / `#8f939a` | Primary, secondary, muted text |
| `--on-ink` | `#f6f5f2` | `#0f1012` | Text on an `--ink` fill (selected chip, keycap) |
| `--nav-bg` | `#131416` | `#0b0c0d` | Sidebar, auth side panel |
| `--side` / `--side-hi` / `--side-line` | graphite steps | graphite steps | Hero card, modal bar, draft header, toasts, tooltips |
| `--side-ink` / `--side-ink-2` / `--side-ink-3` | `#eeede9` / `#a9acb1` / `#8a8f97` | same | Text on graphite |
| `--accent` / `--accent-hover` | `#c4501a` / `#ad4512` | `#c4501a` / `#b0470f` | Primary action, current selection, the one number that matters |
| `--accent-deep` | `#9a3b10` | `#f4965f` | Accent used as text or links |
| `--accent-tint` / `--accent-line` / `--accent-ring` | tints | tints | "Needs you" states and the focus ring on fields |
| `--green*`, `--blue*`, `--amber*`, `--red*` | see `:root` | see dark block | Status only: won, sent, due, lost or error |
| `--brand` | `#ff6b1a` | same | The anvil mark only |

### Contrast

All 27 key pairs pass in both themes (54 checks, run 2026-12-04): text 4.5:1 on every surface it sits on, input borders and chart marks 3:1. White on `--accent` is 4.66. Re-run the checker after changing any token.

### Rules

- The accent appears once or twice per screen: one primary button, the current nav item and one key figure. On lists of actions, only the first row's button is accent and the rest are ghost.
- No hue gradients, gradient text, glows or coloured shadows. A gradient is allowed only inside one neutral, as in the skeleton shimmer or the hatched "this week" column.
- Depth: light theme uses soft neutral shadows (`--shadow-xs` on controls, `--shadow-sm` on cards, `--shadow-md` on floating or lifted things, `--shadow-lg` on modals). Dark theme relies on surface steps and hairlines, with deeper shadows only for floating layers.
- Texture: a faint dot grid appears only inside graphite panels (the hero card, the auth side panel). Nowhere else.
- Status colours never decorate. A pill is green because the job is won.

## Type

| Role | Family | Size / line | Weight / tracking |
|---|---|---|---|
| Page title `h1` | Geist | 26 to 34 / 1.12 | 600, -0.035em |
| Section title `h2` | Geist | 16 (18 in the focus card) | 600, -0.015em |
| Body, nav | Geist | 14 / 1.5 | 400, 500 |
| Labels, meta, captions | Geist | 12 to 13 | 400 to 500 |
| Money and big figures | Geist, tabular figures | 14 to 60 | 500, large figures -0.025 to -0.03em |
| Job, quote and invoice numbers, small counts, axis labels | Geist Mono | 11 to 13 | 400 to 500 |

- Weights are 400 and 500, with 600 for headings and `b`/`strong`. Never 700 or more.
- Sentence case everywhere. No uppercase labels with letter spacing.
- Negative tracking only on headings and figures 16px and up.
- `font-variant-numeric:tabular-nums` is set on `body`. Money is always whole dollars through `gbp()` (`$48,210`), or `kf()` on chart axes (`$48.2K`).
- No italic for emphasis.

## Spacing

Everything sits on a 4px grid: 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64. A 2px nudge is fine inside a small control.

| Where | Value |
|---|---|
| Inside controls | 4 to 12 |
| Rows in a list | 0 to 8 between, 12 to 16 padding |
| Card padding | 20 to 24 (16 on phones) |
| Between cards | 16 |
| Between page sections | 28 to 40 |
| Icon to label | 8 (12 in sidebar nav) |

- Sidebar is 248 wide, 72 when collapsed. Nav rows are 36 tall with 2 between them. Group labels sit 20 above and 8 below their items.
- Top bar is 60 tall (56 on phones). Page content is capped at 1200 wide.

## Radius

| Element | Token | Value |
|---|---|---|
| Keycap, tag, source chip | — | 4 to 6 |
| Small button, menu row | `--r-sm` | 8 |
| Button, input, segmented control, row | `--r` | 10 |
| Card, table wrapper, board column | `--r-card` | 14 |
| Hero, focus card, modal, palette, settings card, draft | `--r-panel` | 18 |
| Status pill, filter chip, avatar | full | 999 |

An inner radius is the outer radius minus the padding between them, and never below 4.

## Icons

- Line icons from `src/lib/icons.jsx`, rendered with `<Icon name="…" />`. Add new ones there in the same style: 24 viewBox, stroke 1.7, round caps.
- 16px inline and in buttons, 18px in the sidebar and top bar.
- Icons take their text's colour. The only coloured icons are the auth side panel points; the current nav item's icon is `--side-ink`.
- No emoji in the interface.
- Decorative icons get `aria-hidden="true"`. An icon-only button needs an `aria-label`.

## Logo

The same marks as the marketing site, from `src/components/Logo.jsx` (paths in `logoPaths.js`, copied from the site's `assets/brand/final`).

- **Wordmark.** Lowercase "leadsmith" in Space Grotesk Bold, drawn as paths, with the anvil as the dot of the i. Letters take the text colour, the anvil is `--brand`. Sized by font-size (1em tall). Used on sign in, sign up and invite, and small under the business name in the sidebar.
- **Tile.** The anvil in `--brand` on a graphite tile: the sidebar brand row, the phone top bar and the favicon (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`).
- Don't redraw the wordmark in a live font or recolour the anvil.

## Shell

- **Sidebar.** Graphite (`--nav-bg`). Brand row, the accent "Add enquiry" button with an `N` keycap, grouped nav, then Weekly report, Settings and the user at the bottom. The current item gets a `--side-hi` surface, a hairline and a 3px accent bar on its left edge. `[` collapses it to icons.
- **Top bar.** Sticky glass (`--glass` with backdrop blur) over the content. Left: business name › page title. Right: the Ctrl+K search button, the bell (goes to Today, badge = things that need you), the theme toggle.
- **Command palette (Ctrl+K or `/`).** Jump to any page, run an action (add enquiry, theme, sidebar, shortcuts) or open an enquiry by name, job or town. Arrow keys move, Enter opens, Esc closes. It is a combobox with a listbox, so screen readers follow the active option.
- **Phones (≤ 860).** The sidebar becomes a bottom tab bar of the five main pages, and the top bar shows the logo, page title, search, bell, theme and an accent add button. Settings and the weekly report are reached through search and the Dashboard.

## Components

- **Buttons.** `btn-accent` is the primary action, one per view. `btn-ghost` is secondary. `btn-dark` and `btn-green` are kept for the draft and won flows, and `btn-bar` goes on graphite bars. Buttons are 38 tall (`btn-sm` 32, `btn-lg` 44, 44 on touch). Pressing one scales it to .98. A disabled primary turns neutral (`--stripe` with muted text), never faded orange.
- **Cards.** `.card` is a surface with a `--line` border, `--r-card` and `--shadow-sm`.
- **Dashboard bento.** A 12-column grid: hero (8) + focus card (4), three stat tiles (4 each), needs-you list (7) + money to collect (5), chart (12). Under 1100 the pairs stack; under 860 the tiles stack.
- **Focus card.** Accent-tinted. The count as a big figure, what needs doing, the first task, stacked avatars, then one Start now button (Open Today lives on the Needs you card). When nothing needs you it turns neutral with a green check tile and no button.
- **Stat tiles.** A label, a figure and one line saying what it counts. No icons or sparklines. An extra line is allowed only when it is real data: a green delta pill with what it compares to, or the paid meter on "Still to collect". Linked tiles show an arrow and lift 2px on hover.
- **Tables.** Header `--surface-2` with `--ink-3` 12px text, then `--divider` rows. Rows that link somewhere get `data-go`: `--surface-2` hover plus a 3px accent bar on the first cell, also on keyboard focus. Right-align numbers with `.r`.
- **Boards.** Enquiries (pipeline) and Jobs both have a board view. Each column has a stage dot in its pipeline colour, a count, the column total in mono, and a dashed "Nothing here" when empty. Cards lift 1px on hover.
- **Pills.** `StagePill` is for status only, one per row, with a small dot in its own colour.
- **Filter chips.** Fully round, with a count bubble. Selected is an `--ink` fill.
- **Segmented control.** A `--stripe` track; the selected option is a raised `--surface` pill.
- **Modal.** Rounded `--r-panel`, blurred scrim, a graphite bar with the title and Close, then the body and an optional footer. Esc closes it and focus goes back to where it came from. On phones it opens as a bottom sheet.
- **Toast.** Graphite at the bottom centre (above the tab bar on phones), with an optional Undo and a countdown bar, announced through a live region. Use it for things that finished, never for validation errors.
- **Form fields.** A visible label and a muted `optional` tag on optional fields. Focus shows an accent border plus a 3px `--accent-ring`. Validate on submit, put each error under its own field (`.err` with an alert icon, linked through `aria-describedby`), then move focus to the first invalid field. See `NewEnquiryModal`.
- **Save bar.** A long settings-style form shows a sticky graphite bar at the bottom while changes are unsaved, with Discard and Save.
- **Jump to action.** A button that scrolls to a card also moves focus to it (`tabIndex={-1}` on the target), and only scrolls smoothly when reduced motion is off.
- **Charts.** One series in `--steel` on a dashed muted grid with mono axis labels, 4px rounded column tops. The best week gets the accent and a direct label; the current week is hatched. Each column has a graphite tooltip on hover and focus. A summary line above gives the total, and every chart has "Show as table".
- **Auth.** Split screen: a graphite panel with what Leadsmith does and three sample rows, and the form on the page background. Under 900 the panel hides and the form becomes a card.

## Motion

Rules follow Emil Kowalski's animation skills (open-design `animate`, `emil-design-eng`).

- **Gate first.** How often is it seen? Opened from the keyboard or 100+ times a day (Ctrl+K palette): no animation. Tens of times a day (hover, filter chips, rows): colour only, 150ms. Occasional (modals, sheets, toasts, save bar): a real entrance and exit. Rare (all caught up): a small delight, the tick draws itself.
- **Name the purpose** before adding motion: feedback, state, where it came from, or bridging a change. "Looks nice" is not a purpose.
- **Curves.** `--ease: cubic-bezier(.23,1,.32,1)` for entering, leaving and pressing. `--ease-in-out: cubic-bezier(.77,0,.175,1)` for something moving across the screen. `--ease-drawer: cubic-bezier(.32,.72,0,1)` for bottom sheets. Never ease-in. Linear only for the toast countdown and spinners.
- **Durations.** Press 140ms. Hover and toggles 150ms. Tooltip 150ms. Pills 200ms. Modal 240ms in, 160ms out. Sheet 320ms in, 200ms out. Page enter 220ms, `.stagger` grids 260ms with 40ms steps, chart columns 320ms with 30ms steps. UI stays under 300ms unless it is a sheet.
- **Properties.** Transform and opacity, plus colours. Never width, height, top or left. Nothing starts at `scale(0)`: use .97 with opacity 0. The chart columns growing from their baseline are the one exception, they are data.
- **Exits mirror entrances and are faster.** Modals closed with Esc, the backdrop or Close play `pop-out`. On phones the sheet leaves downwards. A parent that closes a modal after a save skips the exit.
- **Toasts and toggles use transitions**, so a second trigger retargets instead of restarting.
- **Hover motion is gated** with `@media (hover:hover) and (pointer:fine)`. On touch, row arrows show all the time.
- **Tooltips keep their own transform.** A keyframe on an element that is already translated must repeat that translate (`tip-in` keeps `translateX(-50%)`).
- **Reduced motion is gentler, not none.** At the end of `app.css` the same keyframe names are redefined as plain fades, and press, lift and nudge transforms are dropped. Colour transitions stay. Only spinners, shimmer and the toast countdown stop completely.
- **Order matters.** `app.css` loads after `styles.css`, so keyframe overrides for reduced motion must live at the end of `app.css`.

## Behaviour

- **Going somewhere is a link, doing something is a button.** Table rows carry a `.row-link` on the name, stretched over the row, so click, middle-click and "open in new tab" work. Board cards, dashboard tiles, todo and cash rows, "Open Today" and the bell are `<Link>`s.
- **Filters live in the URL.** Enquiries `?filter=`, Today `?filter=`, Jobs `?show=`, Weekly report `?ago=` (weeks back).
- **Nothing irreversible happens in one click.** Emails, Mark as won and the job payment and fitting steps wait 5 seconds with an Undo (`hold`). A new form address and removing a teammate ask first (`ConfirmModal`, focus on the safe choice). Modals holding typed text ask before discarding it (`keepTyped`).
- **Leaving Settings with unsaved changes asks first** (`useBlocker`; the app runs on a data router with one catch-all route). Closing the tab is covered by `beforeunload`.
- **Back returns where you came from.** `<Back>` in `Layout.jsx` names the previous page ("Back to quotes") and goes back in history, filters intact. Opened directly, it falls back to the page's own list.
- **Customer words keep their casing.** Job names appear as typed in email subjects and quote lines.
- **Autosave never drops a change.** `useDebounced` sends a waiting save when the page closes or the person moves on.
- **Shortcut keys open pages instantly**, a click fades the page in. Dashboard figures show their value at once and only roll when they change.

## Accessibility

- Every interactive element shows a visible `:focus-visible` ring: 2px `--accent`, offset 2. Fields use the accent border and ring instead.
- Touch targets are at least 44×44 on touch devices. Small desktop controls grow under `@media (pointer:coarse)`.
- Every input has a visible `<label>`. Errors sit under the field, have `role="alert"`, and are linked with `aria-invalid` and `aria-describedby`.
- Buttons that start a request show a busy state (`aria-busy`, a disabled look and a "Saving…" label) until it finishes.
- Colour never carries meaning alone. Pills have words, confidence chips have a number, board columns have names, and charts have a table.
- Respect `prefers-reduced-motion` (see Motion).
- Focus is never hidden behind sticky bars: `html` has `scroll-padding-top:72px`, and on phones `scroll-padding-bottom` clears the tab bar.
- Toasts pause while the pointer or focus is on them (Undo must stay reachable). Error toasts are announced with `role="alert"`.
- Dialogs trap Tab: `trapTab` in `ui.jsx` for modals; the palette keeps focus in its search box and arrows move through results.

## Responsive

| Width | Layout |
|---|---|
| > 1100 | Sidebar, full bento |
| 861 to 1100 | Bento pairs stack, detail grids drop to one column under 1000 |
| ≤ 860 | Bottom tab bar, compact top bar, stat tiles two-up then stacked |
| ≤ 560 | One column, 16px card padding, tables reflow into stacked rows, modals open as bottom sheets |

- No horizontal page scroll at 360px and up. Boards scroll sideways inside their own wrapper.
- Text on phones is never below 11px (tab bar labels) and 12px elsewhere.

## Copy

- The title names the page or the period. No greetings.
- Say a thing once per screen. If a card already says "All caught up", the title and the other cards say something else or nothing.
- One action per destination on a screen: no second "Open Today" or "Weekly report" when the sidebar or a card header already links there.
- No exclamation marks, and no full stop on labels, buttons, headlines or single-line ledes.
- Say what changed and compared to what, like `+$4,200 this week`.
- Use the workshop's own words: enquiry, quote, job, deposit, balance, fitting.
