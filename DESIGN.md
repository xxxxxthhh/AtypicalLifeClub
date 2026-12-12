# Atypical Life Club Design System

## 1. Atmosphere & Identity

The research centre opens on one recent publication. Readers can search immediately, trace how a view changed, check the source and return to the same story. The library and track record have separate, shareable views. Every reading path supports Chinese and English, light and dark themes, keyboard navigation and narrow screens.

## 2. Color

### Reading page

The research index overrides the common foreground tokens on `.research-home`. Light mode uses `#152136` for headings, `#34455e` for copy, `#58677b` for metadata and `#2056b9` for links. Dark mode uses `#f4f6fb`, `#d1d9e8`, `#b0bdd1` and `#9cbfff` on `#141a24`. Use text and shapes alongside stance colours.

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
- **Variants**: coverage map, monitoring dashboard, report detail.
- **States**: loading stats use `--` placeholders.
- **Accessibility**: stats are plain text, not icons; hero text must remain readable with Chinese and English copy.

### Research Role Filter

- **Structure**: inline button group above chain/map views.
- **Variants**: all, common constraint, risk anchor, architecture check, dashboard.
- **States**: active uses `--accent-soft` and `--accent`; inactive uses bordered neutral chips; focus rings are visible.
- **Behavior**: filtering may dim graph nodes and reduce card lists, but should not imply positive/negative investment judgment.

### Research centre navigation

- The default updates view (`?view=news`) leads with one publication, its evidence date, significance and links to the timeline, report and signal. Two more titles follow. Let readers expand the other stories from that day in place.
- Put an explicit stance publication first, then order by evidence date descending, ticker and update ID. Label the day of publication in UTC+8 separately from the date of the evidence. When today is empty, identify the most recent issue. A reader-selected empty day and a failed load each have distinct messages.
- The seven bars count publications on consecutive calendar dates. Label each day and count, let the reader choose a day, and offer a native date list. Below 801px, stack the calendar and watch list after the stories and keep a shortcut near the lead.
- Search opens the library (`?view=library`). Group report matches, topic matches and mentions in publication titles separately. A mention belongs to its report and can refer to another company. Keep the report list available if market data or publication verification fails.
- Reuse the current query, filters and date when moving between sections. Browser Back should restore the open record and its position. Keep direct links to the map, ledger, monitoring dashboard, reviews and RSS.

### Judgment evolution

- The compact path begins at the first stance with conviction. Include each subsequent formal change. A transition from a legacy record without conviction is a framework migration. Keep those records and same-stance reviews in the detailed history.
- Interleave stance records and verified publications by their own dates, newest day first. Preserve the original order within the same day. A nearby signal alone cannot establish why a judgment changed. Show recorded notes when available and acknowledge missing explanations.
- The report accepts `#changes`, `#evolution` and `?id=…&update=…#evolution`. A publication ID identifies a single update even if multiple updates reuse a signal. Keep both dates, impact, next checks, the evidence link and the report's industry layer within reach.

### Verdict Scorecard (track record and verdict ledger)

- The scorecard has a data-generated headline and one strip plot with a lane per stance. The x-axis is `verdicts.entries[].relativePct`. All lanes share a zero line, and each lane shows a median tick and value. On narrow screens aligned median bars precede an expandable distribution. Individual rows provide a keyboard-accessible route to the same verdicts. Label relative return gaps in percentage points and price moves in percent.
- Filled dots show correct direction, hollow alert outlines show incorrect direction, and translucent dots show neutral calls. Smaller dots indicate low conviction. Ticker labels identify the biggest misses.
- The headline calibration metric is direction hit rate against each report’s assigned benchmark, with separate counts for open and closed calls. Neutral calls and migration intervals are excluded. The secondary chart gives the SMH-relative median and its interval count, including neutral calls and excluding migration intervals. Breaks mark large sample expansions.
- The track record freshness bar shows the data as-of date, scored chain calls, off-chain research, any chain reports awaiting a score, and the count of unrated monitoring items.

### Stance Tile Map (track record)

- Chain rows follow `coverage-map.layers`. Each current report has a tile with its ticker and relative performance against its assigned benchmark. The separate row labelled “Off-chain · Price change since anchor” uses dashed tile outlines and shows each report’s price change since its anchor.
- The tile tone indicates stance and a dashed left edge indicates low conviction. ▲ marks a breach awaiting reassessment. △ marks a breach without a linked stance trigger. ◆ marks a stance change within 45 days. Unfilled, dashed tiles in chain rows indicate planned coverage.
- **Behavior**: clicking a tile opens the verdict card in a `<dialog>`; modifier-click follows the link.

### Verdict Card (report detail, tile-map dialog)

- **Structure**: stance chip and stance age; anchor → last price; price change; relative to benchmark (keyed as hit/miss); monitoring reading pips and next earnings; stance-history step chart; collapsible rationale; upgrade/downgrade columns listing linked `monitoringIds` with their reading.

### Research Collection Filter

- The collection filter offers all research, the chain book, the research library, and review candidates. It works with stance, ticker-initial, layer and search filters. The review candidates button shows the number of matches out of all current reports.
- **Semantics**: `chain` means a current report with `chainLayer`; reports without `chainLayer`, including benchmark-only ETF research, belong to `library`; `review` is determined by the shared rerun rule.
- **States**: active buttons use `--accent-soft` and `--accent`; every button exposes `aria-pressed`, and the localized visible-result count updates through a polite status region.
- **Accessibility**: controls remain native buttons, keep visible focus, and never reset another active filter when composed.

### Module Reader Shell

- **Structure**: a sticky module list on desktop, a native module selector above the article on narrow screens, reading-mode controls and a report panel. Keep the detailed verdict and related signals expandable.
- **Variants**: module view, full report, previous archive, diff comparison.
- **States**: active module uses accent-soft tonal fill; missing modules remain visible but muted.
- **Accessibility**: module selectors update the URL query and move focus to the selected heading. Wide financial tables scroll within labelled regions.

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
