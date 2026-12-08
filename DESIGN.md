# Atypical Life Club Design System

## 1. Atmosphere & Identity

A research command center that leads with its verdicts: information-dense, bilingual, and conclusion-first. Position carries the primary meaning (lanes, zero lines, ordering); a single stance palette and one alert colour make the book's calls and the few true exceptions scannable at a glance. Pages open with a data-generated headline, not a navigation menu.

## 2. Color

### Palette

| Role | Token | Light | Dark | Usage |
|------|-------|-------|------|-------|
| Surface/page | `--theme` | `rgb(255, 255, 255)` | `rgb(29, 30, 32)` | Page background |
| Surface/card | `--entry` | `rgb(255, 255, 255)` | `rgb(46, 46, 51)` | Cards, panels, SVG background |
| Surface/soft blue | `--surface-2` | `rgba(47, 111, 237, 0.04)` | `rgba(121, 164, 255, 0.12)` | Soft panel gradients and chart bands |
| Surface/soft teal | `--surface-3` | `rgba(15, 157, 140, 0.08)` | `rgba(89, 200, 185, 0.12)` | Secondary soft gradients |
| Text/primary | `--primary` | `rgb(30, 30, 30)` | `rgb(218, 218, 219)` | Headings |
| Text/body | `--content` | `rgb(31, 31, 31)` | `rgb(196, 196, 197)` | Body copy and table values |
| Text/secondary | `--secondary` | `rgb(108, 108, 108)` | `rgb(155, 156, 157)` | Captions, metadata, axes |
| Text/tertiary | `--tertiary` | `rgb(214, 214, 214)` | `rgb(65, 66, 68)` | Muted dividers and dashed empty states |
| Border/default | `--border` | `rgb(238, 238, 238)` | `rgb(51, 51, 51)` | Panels, rows, graph lanes |
| Accent/primary | `--accent` | `#2f6fed` | `#79a4ff` | Links, focus, structural highlights |
| Accent/soft | `--accent-soft` | `rgba(47, 111, 237, 0.12)` | `rgba(121, 164, 255, 0.22)` | Active controls, selected chips |
| Accent/secondary | `--accent-alt` | `#0f9d8c` | `#59c8b9` | Rare secondary structural accent |

### Coverage Map Handoff Tokens

The `coverage-map.html` reference uses a tighter standalone research canvas. Page-scoped coverage tokens may override the shared shell on that route:

| Role | Token | Light | Dark | Usage |
|------|-------|-------|------|-------|
| Coverage/page | `--coverage-bg` | `#f5f6f9` | `#0d0f13` | Coverage map background |
| Coverage/panel | `--coverage-panel` | `#ffffff` | `#161a20` | Header, hero, lanes, cards |
| Coverage/raised panel | `--coverage-panel-2` | `#fbfcfe` | `#1b2027` | Node cards and secondary card bodies |
| Coverage/ink | `--coverage-ink` | `#14171c` | `#eceef1` | Primary titles on the coverage route |
| Coverage/body | `--coverage-ink-2` | `#3b4048` | `#c3c7ce` | Dense card copy on the coverage route |
| Coverage/muted | `--coverage-muted` | `#6b7079` | `#8a8f98` | Metadata, captions, inactive controls |
| Coverage/faint | `--coverage-faint` | `#a7abb3` | `#565b63` | Breadcrumb separators and lane indices |
| Coverage/line | `--coverage-line` | `#e7e9ee` | `#272c34` | Handoff-style dividers and panel borders |
| Coverage/grid | `--coverage-grid` | `rgba(20, 24, 32, 0.045)` | `rgba(255, 255, 255, 0.04)` | 26px hero grid overlay |

### Stance & Alert Tokens (research-hub v8, 2026-12-08)

Defined in `static/invest/research/research-viz.css`.

| Role | Token | Light | Dark | Usage |
|------|-------|-------|------|-------|
| Stance/positive | `--stance-pos` | `#0f8f80` | `#45c4b2` | bullish, constructive |
| Stance/neutral | `--stance-neutral` | `#8a9099` | `#8f959e` | neutral-watch |
| Stance/caution | `--stance-caution` | `#c07f12` | `#e2a646` | cautious; also stale-data warnings |
| Stance/negative | `--stance-neg` | `#cf4b31` | `#f07a5f` | high-risk-watch, bearish-avoid |
| Alert | `--rv-alert` | `#b8327f` | `#ea6cb9` | breached monitoring readings and direction-wrong calls only |

Components set `.rv-tone-pos|neutral|caution|neg`, which exposes `--tone` for borders, tints and marks.

### Rules

- Stance may be colour-coded with the four stance tokens. Colour is always redundant with text or shape (chip label, ▲/◆ badges, hollow vs filled marks, hatching).
- Price and relative-performance moves are **not** coloured red/green: zh readers read red as up, en readers read red as down. Use position (left/right of a zero line), sign and bar length instead.
- `--rv-alert` is reserved for exceptions: `reading === 'breached'` and calls whose direction was wrong. Do not use it for routine overdue states; summarise those as counts.
- Stance tints stay on data marks, chips and tiles; never flood large page backgrounds.
- Use `--accent` for links, focus, active controls, structural callouts and headline numbers.
- New chart marks use the stance/alert tokens or neutral/accent tokens through `color-mix()`.

## 3. Typography

### Scale

| Level | Size | Weight | Line Height | Tracking | Usage |
|-------|------|--------|-------------|----------|-------|
| Page title | inherited theme scale | 700 | tight | 0 | Hero/page title |
| Section title | `1rem` to `1.1rem` | 650 | 1.35 | 0 | Dashboard and map panels |
| Card title | `0.92rem` to `1rem` | 650 | 1.35 | 0 | Report cards, layer titles |
| Body | `0.84rem` to `0.9rem` | 400 | 1.45-1.6 | 0 | Summaries and table cells |
| Metadata | `0.72rem` to `0.78rem` | 650 | 1.35 | 0 | Chips, labels, axis text |

### Font Stack

- Primary: inherited system sans stack from the site theme.
- Mono: inherited site monospace stack where numbers or code require it.

### Rules

- Data-heavy numbers should use tabular figures when displayed in charts or dense tables.
- Labels and captions stay compact, but visible text must remain at least `0.72rem`.

## 4. Spacing & Layout

### Base Unit

All spacing is based on the existing 4px rhythm.

| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | `0.25rem` | Tight inline spacing |
| `--space-2` | `0.5rem` | Chip and cell gaps |
| `--space-3` | `0.75rem` | Compact panel padding |
| `--space-4` | `1rem` | Section-to-body gap |
| `--space-6` | `1.5rem` | Wider panel rhythm |

### Grid

- Content follows the current Hugo shell/container.
- Dashboard panels use CSS grid, not percentage-heavy flex math.
- Mobile breakpoint for dense visuals is `760px`; graph-only views can hide below it when the card/list fallback remains.

### Rules

- Keep cards at 10-12px radius and compact row spacing.
- Dense operational views should be scannable before decorative.

## 5. Components

### Stance Chip / Neutral Chip

- **Structure**: inline-flex span with border, rounded pill, compact padding. Stance chips (`.rv-stance-chip`) add a tone dot and stance tint; low conviction renders the dot hollow.
- **Variants**: stance (toned), count, theme, role (neutral).
- **States**: chips are informational unless used inside a button group.
- **Accessibility**: do not rely on chip color alone; text carries the datum.

### Research Panel

- **Structure**: bordered article with header and body region.
- **Variants**: layer panel, verdict layer, criteria group, graph/timeline module.
- **Spacing**: `--space-3` internal padding, `--space-4` panel gap.
- **Depth**: border plus tonal background only.

### Inline SVG Data View

- **Structure**: one SVG in a named module container with text fallback/loading state.
- **Variants**: freshness strip, next-check timeline, density matrix support.
- **States**: loading/error handled by the parent page; hover/focus through links or clickable SVG groups.
- **Accessibility**: each SVG has a localized heading/description nearby and per-mark `<title>` tooltips.

### Coverage Chain Board

- **Structure**: horizontally scrolling lane board with 180px layer lanes, mono lane index, layer code, node cards, and a compact role legend.
- **Variants**: current report node, planned gap node, dimmed non-matching role node.
- **States**: role filter preserves all lane positions while lowering opacity on non-matching nodes; links keep hover/focus affordance.
- **Accessibility**: board uses real DOM links and list semantics, not a rasterized graph or screenshot.

### Research Command Hero

- **Structure**: bordered hero panel with a mono kicker, title, explanatory copy, and a compact stat grid.
- **Surface**: tonal panel with a faint 26px grid overlay using `--surface-2`, `--surface-3`, and `--border`.
- **Variants**: research index, coverage map, monitoring dashboard, report detail.
- **States**: loading stats use `--` placeholders. The research index replaces this hero with the Verdict Scorecard (below).
- **Accessibility**: stats are plain text, not icons; hero text must remain readable with Chinese and English copy.

### Research Role Filter

- **Structure**: inline button group above chain/map views.
- **Variants**: all, common constraint, risk anchor, architecture check, dashboard.
- **States**: active uses `--accent-soft` and `--accent`; inactive uses bordered neutral chips; focus rings are visible.
- **Behavior**: filtering may dim graph nodes and reduce card lists, but should not imply positive/negative investment judgment.

### Verdict Scorecard (research index, verdict ledger)

- The scorecard has a data-generated headline and one strip plot with a lane per stance. The x-axis is `verdicts.entries[].relativePct`. All lanes share a zero line, and each lane shows a median tick and value. On narrow screens the stance label and median above each lane leave room for the entire plot.
- Filled dots show correct direction, hollow alert outlines show incorrect direction, and translucent dots show neutral calls. Smaller dots indicate low conviction. Ticker labels identify the biggest misses.
- The headline calibration metric is direction hit rate against each report’s assigned benchmark, with separate counts for open and closed calls. Neutral calls and migration intervals are excluded. The secondary homepage chart shows the book median against SMH, with breaks where the historical sample expanded.
- The homepage freshness bar shows the data as-of date, scored chain calls, off-chain research, any chain reports awaiting a score, and the count of unrated monitoring items.

### Stance Tile Map (research index)

- Chain rows follow `coverage-map.layers`. Each current report has a tile with its ticker and relative performance against its assigned benchmark. The separate row labelled “Off-chain · Price change since anchor” uses dashed tile outlines and shows each report’s price change since its anchor.
- The tile tone indicates stance and a dashed left edge indicates low conviction. ▲ marks a breach awaiting reassessment. △ marks a breach without a linked stance trigger. ◆ marks a stance change within 45 days. Unfilled, dashed tiles in chain rows indicate planned coverage.
- **Behavior**: clicking a tile opens the verdict card in a `<dialog>`; modifier-click follows the link.

### Verdict Card (report detail, tile-map dialog)

- **Structure**: stance chip and stance age; anchor → last price; price change; relative to benchmark (keyed as hit/miss); monitoring reading pips and next earnings; stance-history step chart; collapsible rationale; upgrade/downgrade columns listing linked `monitoringIds` with their reading.

### Research Reading Path (retired from the index in v8)

- **Structure**: three sibling anchor panels that state a reader task, its scope, and the destination: understand the chain, browse companies, or inspect recent changes.
- **Surface**: default border and tonal background only; the arrow and focus treatment use `--accent` without encoding investment judgment.
- **States**: hover and keyboard focus use the existing micro-motion and focus-ring rules; internal list navigation stays on the current language state.
- **Accessibility**: each panel is one descriptive link with a localized task title and supporting sentence; the group has a localized navigation label.

### Research Collection Filter

- The collection filter offers all research, the chain book, the research library, and review candidates. It works with stance, ticker-initial, and search filters. The review candidates button shows the number of matches out of all current reports.
- **Semantics**: `chain` means a current report with `chainLayer`; reports without `chainLayer`, including benchmark-only ETF research, belong to `library`; `review` is determined by the shared rerun rule.
- **States**: active buttons use `--accent-soft` and `--accent`; every button exposes `aria-pressed`, and the localized visible-result count updates through a polite status region.
- **Accessibility**: controls remain native buttons, keep visible focus, and never reset another active filter when composed.

### Module Reader Shell

- **Structure**: sticky left module navigation, segmented reading-mode controls, one bordered report panel, and module sections.
- **Variants**: module view, full report, previous archive, diff comparison.
- **States**: active module uses accent-soft tonal fill; missing modules remain visible but muted.
- **Accessibility**: module buttons update the URL query and remain keyboard operable.

## 6. Motion & Interaction

| Type | Duration | Easing | Usage |
|------|----------|--------|-------|
| Micro | 160-200ms | ease | Hover and focus transitions |
| Standard | 200-260ms | ease | Card lift, control active state |

### Rules

- Animate only `transform`, `opacity`, `border-color`, and tonal color changes.
- Anchor navigation uses smooth scrolling where supported.
- Every clickable control must have hover and visible focus states.

## 7. Depth & Surface

### Strategy

Mixed, but restrained: borders and tonal shifts are the default; shadows are subtle and only on hover or focus.

| Level | Value | Usage |
|-------|-------|-------|
| Border | `1px solid var(--border)` | Panels, tables, graph lanes |
| Tonal panel | `color-mix(in srgb, var(--entry) 94%, var(--surface-2))` | Secondary panels |
| Hover shadow | `0 10px 26px -20px color-mix(in srgb, var(--accent) 65%, transparent)` | Report card lift |

### Rules

- Do not nest decorative cards inside decorative cards.
- SVG charts should sit in one module panel and avoid extra framed sub-cards.
