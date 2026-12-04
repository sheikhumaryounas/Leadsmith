# Leadsmith design system

The rules every Leadsmith screen follows. Tokens live in `src/styles.css` (`:root`) and app-only styles in `src/app.css`. When this file and the code disagree, fix one of them in the same change.

Page-specific rules go in `pages/<page>.md` and override this file for that page only.

## Direction

- **Product.** Turns a small fabrication workshop's enquiries into priced quotes and booked jobs, for the owner who also runs the shop floor.
- **Character.** Plain-spoken, workmanlike, a little warm.
- **World.** A fab shop: sheet steel, chalk on steel, job sheets, the rust colour of cut steel.
- **Moments.** The dark pipeline card on the Dashboard and the weekly chart. These carry colour. Everything else stays quiet.
- **Signature.** Every $ figure, job number and count is set in IBM Plex Mono with tabular figures.

## Colour

One warm neutral ramp, one accent, toned semantic colours. Never use a raw hex in a component. Add a token instead.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#f5f3ef` | Page background |
| `--surface` | `#ffffff` | Cards, inputs, table body |
| `--surface-2` | `#f7f5f1` | Table header, hover rows, inset boxes |
| `--stripe` | `#efece6` | Nav hover, board columns |
| `--divider` | `#f0ede7` | Rows inside a card |
| `--line` | `#e7e3db` | Card borders |
| `--line-2` | `#ddd8cf` | Stronger dividers, chart base line |
| `--field-line` | `#8f897f` | Borders of inputs, selects and textareas (3:1 on white) |
| `--ink` | `#1b1d21` | Primary text |
| `--ink-2` | `#5a5d63` | Secondary text |
| `--ink-3` | `#67696e` | Muted text, meta, placeholders |
| `--side` | `#1b1e22` | Dark surfaces: pipeline card, modal bar, draft header |
| `--side-hi` / `--side-line` | `#2c3138` / `#353a42` | Steps and hairlines on dark surfaces |
| `--side-ink` / `--side-ink-2` / `--side-ink-3` | `#ecebe7` / `#a9acb1` / `#858b93` | Text on dark surfaces |
| `--accent` | `#c4501a` | Primary action, current selection, the one number that matters |
| `--accent-deep` | `#9a3b10` | Accent used as text or links on light surfaces |
| `--accent-tint` / `--accent-line` | `#fbe9df` / `#efc6ae` | "Needs you" states only |
| `--green*`, `--blue*`, `--amber*`, `--red*` | see `:root` | Status only: won, sent, due, lost or error |

### Contrast (checked 2026-11-27)

| Pair | Ratio | Needs |
|---|---|---|
| `--ink` on `--bg` | 15.6 | 4.5 |
| `--ink-2` on `--bg` | 5.96 | 4.5 |
| `--ink-3` on `--bg` / `--stripe` | 4.96 / 4.66 | 4.5 |
| White on `--accent` | 4.66 | 4.5 |
| `--accent-deep` on white | 6.98 | 4.5 |
| `--amber` on `--amber-tint` | 4.87 | 4.5 |
| `--side-ink-3` on `--side` | 4.87 | 4.5 |
| `--field-line` on white | 3.47 | 3.0 (non-text) |

Any new text colour must reach 4.5:1 on every surface it sits on. Input borders, focus rings and chart marks need 3:1.

### Rules

- The accent appears once or twice per screen. Hover states on chips, rows and secondary buttons use neutral steps, not accent tints.
- No hue gradients, gradient text, glows or coloured shadows. A gradient is allowed only inside one neutral, as in the loading skeleton shimmer.
- Shadows are neutral and small. Only floating things get one: tooltips, modals, toasts.
- Status colours never decorate. A pill is green because the job is won.

## Type

| Role | Family | Size / line | Weight |
|---|---|---|---|
| Page title `h1` | Archivo, `font-stretch:112%` | 26 to 32 / 1.15 | 600 |
| Section title `h2` | Archivo, `font-stretch:112%` | 16 | 600 |
| Body, nav | IBM Plex Sans | 14 / 1.5 | 400, 500 |
| Labels, meta, captions | IBM Plex Sans | 12 to 13 | 400 to 500 |
| Figures, money, counts, job numbers | IBM Plex Mono | 12 to 56 | 400 to 600 |

- Weights are 400 and 500, with 600 for headings and `b`/`strong`. Never 700 or more.
- Sentence case everywhere. No uppercase labels with letter spacing.
- No negative letter spacing below 40px.
- `font-variant-numeric:tabular-nums` is set on `body`. Money is always whole dollars through `gbp()` (`$48,210`), or `kf()` on chart axes (`$48.2K`).
- No italic for emphasis.

## Spacing

Everything sits on a 4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. A 2px nudge is fine inside a small control.

| Where | Value |
|---|---|
| Inside controls | 4 to 12 |
| Rows in a list | 0 to 8 between, 12 to 16 padding |
| Card padding | 20 to 24 (16 on phones) |
| Between cards | 16 to 24 |
| Between page sections | 32 to 40 |
| Icon to label | 8 (10 in sidebar nav) |

- Sidebar is 256 wide, 76 when collapsed. Nav rows are 36 tall with 2 between them, and group labels sit 16 above and 8 below their items.
- Page content is capped at 1180 wide.

## Radius

| Element | Radius |
|---|---|
| Keycap, tag, source chip | 4 to 6 |
| Button, input, chip, row, small inset box | 8 |
| Card, table wrapper, modal | 12 |
| Hero panel, auth card | 16 |
| Status pill, avatar | Full |

An inner radius is the outer radius minus the padding between them, and never below 4.

## Icons

- Line icons from `src/lib/icons.jsx`, rendered with `<Icon name="…" />`. Add new ones there in the same style: 24 viewBox, stroke 1.7, round caps.
- 16px inline and in buttons, 18px in the sidebar.
- Icons take their text's colour. The only coloured icon is the current nav item, in the accent.
- No emoji in the interface.
- Decorative icons get `aria-hidden="true"`. An icon-only button needs an `aria-label`.

## Components

- **Buttons.** `btn-accent` is the primary action, one per view. `btn-ghost` is secondary, and `btn-dark` and `btn-green` are kept for the draft and won flows. `btn-bar` goes on dark bars. Buttons are 40 tall (`btn-lg` 44). Pressing one scales it to .98.
- **Cards.** `.card` is a white surface with a `--line` border and radius 12. No shadow.
- **Stat tiles.** A label, a mono figure and one line saying what it counts. No icons, sparklines or mini charts.
- **Tables.** The header is `--surface-2` with `--ink-2` 12px text, followed by `--divider` rows. Rows that link somewhere get `data-go` with a `--surface-2` hover. Right-align numbers with `.r`.
- **Pills.** `StagePill` is for status only, one per row.
- **Modal.** A dark bar holds the title and a quiet Close button, then the body and an optional footer. Esc closes it and focus goes back to where it came from.
- **Toast.** An ink surface at the bottom centre, with an optional Undo and a countdown bar. It is announced through a live region. Use it for things that finished, never for validation errors.
- **Form fields.** Show a visible label, with a muted `optional` tag on optional fields. Validate on submit and put each error under its own field (`.err` with an alert icon, linked through `aria-describedby`), then move focus to the first invalid field. See `NewEnquiryModal` for the pattern.
- **Save bar.** A long settings-style form shows a sticky ink bar at the bottom while changes are unsaved, with Discard and Save.
- **Jump to action.** A button that scrolls to a card also moves focus to it (`tabIndex={-1}` on the target), and only scrolls smoothly when reduced motion is off.
- **Charts.** Muted grid, mono axis labels, one series in `--steel`. The bar that matters gets the accent. Every chart has a "Show as table" fallback.

## Motion

- One easing curve: `--ease: cubic-bezier(.22,1,.36,1)`.
- Durations: 120ms for press, 150ms for hover and toggles, 160 to 200ms for tooltips and toasts, 300ms for content entering.
- Animate colour, background, border, opacity and transform only. Never width, height, top or left.
- Hover changes colour or surface. Nothing lifts, scales up or glows.
- Loading spinners and skeleton shimmer are the only loops. `prefers-reduced-motion` turns every animation off.

## Accessibility

- Every interactive element shows a visible `:focus-visible` ring: 2px `--accent`, offset 2.
- Touch targets are at least 44×44 on touch devices. Small desktop controls grow under `@media (pointer:coarse)`.
- Every input has a visible `<label>`. Errors sit under the field, have `role="alert"`, and are linked with `aria-invalid` and `aria-describedby`.
- Buttons that start a request show a busy state (`aria-busy`, a disabled look and a "Saving…" label) until it finishes.
- Colour never carries meaning alone. Pills have words, confidence chips have a number, and charts have a table.
- Respect `prefers-reduced-motion`.

## Responsive

| Width | Layout |
|---|---|
| > 1000 | Sidebar and multi-column grids |
| 861 to 1000 | Detail grids drop to one column |
| ≤ 860 | The sidebar becomes a sticky top bar showing icons only, and stat grids go to two columns |
| ≤ 560 | One column, 16px card padding, tables reflow into stacked rows, modals open as bottom sheets |

- No horizontal page scroll at 360px and up.
- Text on phones is never below 12px.

## Copy

- The title names the page or the period. No greetings.
- No exclamation marks, and no full stop on labels, buttons or single-line ledes.
- Say what changed and compared to what, like `+$4,200 vs last week`.
- Use the workshop's own words: enquiry, quote, job, deposit, balance, fitting.
