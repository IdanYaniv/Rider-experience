# Rider Experience Dashboard — AI Working Rules

> These rules apply to every agent working on this project.
> Source of truth: this file. Keep `.cursor/rules/project.mdc` in sync on every edit.

---

## Project

**What it is:** Rider Experience Dashboard for Via / Suffolk SCAT — an analytics dashboard for transit operators to monitor rider sentiment, rating distribution, feedback categories, and driver kudos.

**Figma source:** `https://www.figma.com/design/ztkugWTraA7ESoivcXAJHZ/VIA-Analytics-Work-File?node-id=6311-12012`
Always fetch the Figma node before making visual changes. Follow it with obsession.

---

## Stack

- **Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + CSS custom properties (Via DS tokens)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Design system:** `via-react-design-system@0.71.0` — **installed**. Import from `'via-react-design-system'`. Installed via Gemfury (`npm.fury.io/viatransportation`) with `--legacy-peer-deps` (React 19 project, DS requires ≤18 — components work in practice).
- **AI insights:** Anthropic Claude API via `VITE_ANTHROPIC_API_KEY` in `.env.local`

---

## Via Design System Tokens

The DS package is not installed. Use CSS custom properties and raw values from the table below.

### Colors (CSS custom properties in use)

| CSS variable | Via DS token | Value |
|---|---|---|
| `--color-brand` | `action.primary.medium` | `#0069E2` |
| `--color-brand-subtle` | `background.surface.selectWeak` | `#EDF5FF` |
| `--color-surface` | `background.surface.idle` | `#FFFFFF` |
| `--color-surface-raised` | `background.canvas.default` | `#F7F8FA` |
| `--color-surface-overlay` | `background.other.weak` | `#F2F3F5` |
| `--color-border` | `stroke.weak` | `#E8E9EB` |
| `--color-text-primary` | `text.strong` | `#222429` |
| `--color-text-secondary` | `text.weak` | `#6C7380` |
| `--color-text-disabled` | `text.extraWeak` | `#9BA0AA` |

### Typography

| Use | Size | Weight | Line height |
|---|---|---|---|
| Page title (H1) | 22px | 700 | 28px |
| Widget title | 16px | 700 | 20px |
| Widget subtitle | 14px | 400 | 20px |
| Body text | 14px | 400 | 20px |
| Label / meta | 13px | 400 | 16px |
| Caption | 12px | 400 | 16px |

Font: `Inter, sans-serif`

### Spacing scale

| Name | px |
|---|---|
| xs | 4 |
| sm | 8 |
| md | 12 |
| lg | 16 |
| xl | 24 |
| 2xl | 32 |

### Border radius

| Use | Value |
|---|---|
| Badge, chip | 4px |
| Input, button, icon square | 8px |
| Card, widget | 12px |
| Nav item active | `2px 12px 2px 12px` (Figma spec) |
| Avatar (circle) | 50% |

### Shadows

| Use | Value |
|---|---|
| Card | `0px 1px 2px rgba(21,22,26,0.15)` |
| Nav panel | `0px 2px 4px rgba(21,22,26,0.15)` |
| Dropdown | `0px 8px 12px rgba(21,22,26,0.15)` |

---

## Layout Rules

| Element | Spec |
|---|---|
| Left nav width | `56px`, fixed, `z-20` |
| Top header height | `56px`, fixed, `left: 56px`, `z-10` |
| Content offset | `marginLeft: 56`, `paddingTop: 56` |
| Main padding | `16px 32px 48px` |
| Widget grid gap | `24px` |
| Widget card height | `480px` (fixed, `gridAutoRows: 480`) |
| Grid columns | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` |
| Rating Distribution | `lg:col-span-2` |

---

## Component Patterns

### WidgetCard

Every widget uses `WidgetCard`. It handles the card shell — header, divider, scrollable body.

```tsx
<WidgetCard
  title="Widget title"
  subtitle="Optional subtitle"
  icon={<SomeIcon />}        // renders in 44×44px surface-overlay square
  actions={<SomeButton />}   // right side of header
  className="lg:col-span-2"  // grid placement
  bodyStyle={{ padding: 0 }} // override body padding if needed
>
  {/* children fill the flex body — use height: 100% + overflow if scrolling */}
</WidgetCard>
```

- Root has `height: 100%` — fills the 480px grid cell
- Body has `flex: 1`, `minHeight: 0`, `overflow: auto`
- Do NOT put a fixed height on chart containers — use `flex: 1` to fill

### Left Nav

- 56px wide, `position: fixed`, rounded right corners (`borderTopRightRadius: 16`, `borderBottomRightRadius: 16`)
- Via logo at top (blue `#00A8E2` rounded square, "via" white text)
- 12 icon buttons with Lucide icons, `strokeWidth: 1.5`, `size: 24`
- Active item: `color: var(--color-brand)`, `background: var(--color-brand-subtle)`
- "CB" user avatar at bottom (`36×36`, white bg, shadow, `#0054B4` text)

### AI Summary Strip

Horizontal 44px banner at the top of the main content area. Sparkle icon + "AI Summary" label + truncated text + "Full summary" button + dismiss ×. Dismissible per session.

---

## Data Architecture

| Source | What it feeds |
|---|---|
| `ratingByDay/Week/Month` (pre-computed) | Rating Distribution chart — large-scale ride counts |
| `allReviews` (seed + synthetic) | Rider Reviews widget — qualitative reviews |
| `positiveFeedback / improvementFeedback` | Feedback Donut widgets — static 7D snapshot |
| `topDrivers` | Driver Kudos widget |

`getRatingDistribution` uses pre-computed static data (not computed from reviews). Do not change this — the two datasets are intentionally separate (all rides vs. reviewed rides).

---

## Design System Enforcement

> A PostToolUse hook runs `scripts/check-ds-alignment.mjs` after every Edit/Write.
> If it exits 1, **stop and fix the violations before continuing.**

### DS package status
`via-react-design-system` is **NOT installed** — it uses `ReactDOM.findDOMNode` which was removed in React 19 and crashes at runtime. Until the DS ships a React 19-compatible version, all components are hand-rolled native equivalents that match the DS spec exactly.

### When building any UI component, follow this decision tree

1. **Check Figma first** — fetch the node before writing any code.
2. **Does `VocIcons.tsx` have the icon?** → import it, never inline a new SVG.
3. **Is there an existing pattern in the codebase?** (e.g. `RatingFilterDropdown`, `WidgetPagination`) → copy that pattern exactly.
4. **If blocked by DS incompatibility** → implement the closest native equivalent, flag it with a `// DS-BLOCKED:` comment, and note what the DS component would be.

### Icon sizes (enforced by hook)

| Context | Size | Source |
|---|---|---|
| Widget header icons | 20×20 | `VocIcons.tsx` — pass no size props (default is 20) |
| Action button icons | 20×20 | `VocIcons.tsx` |
| Decoration icons (chevrons, ×) | 16×16 | Inline SVG is OK |
| Left nav icons | 24×24 | `VocIcons.tsx` |

**Never** use `width="14"` or `height="14"` on an SVG icon.

### Colors (enforced by hook)

All DS token colors **must** use CSS custom properties — never raw hex in JSX style props:

| Raw hex | Must use |
|---|---|
| `#0069E2` | `var(--color-brand)` |
| `#222429` | `var(--color-text-primary)` |
| `#6C7380` | `var(--color-text-secondary)` |
| `#9BA0AA` | `var(--color-text-disabled)` |
| `#E8E9EB` | `var(--color-border)` |
| `#F2F3F5` | `var(--color-surface-overlay)` |
| `#F7F8FA` | `var(--color-surface-raised)` |
| `#FFFFFF` / `#fff` | `var(--color-surface)` *(except in print HTML strings)* |

### Dropdowns (enforced by hook)

Never use a native `<select>`. Always use the portal + styled options pattern:
- Reference: `src/components/widgets/RatingDistribution.tsx` › `RatingFilterDropdown`
- Single-select variant: `src/components/widgets/RiderReviews.tsx` › `SortDropdown`

---

## Non-Negotiables

1. **Always read the Figma node before making visual changes.** Use `mcp__claude_ai_Figma__get_design_context` or `get_screenshot`.
2. **Responsive by default.** Every layout uses `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`. No fixed widths on containers.
3. **Use CSS custom properties**, not raw hex values, for all colors.
4. **Follow the spacing scale.** No magic numbers like `padding: 13px`.
5. **WidgetCard is the only card shell.** Do not create new card components.
6. **Height chain must be maintained.** Grid → card (`height: 100%`) → body (`flex: 1, minHeight: 0`). Never break this chain.
7. **TypeScript must compile clean.** Run `npx tsc --noEmit` after every change.
8. **Update both `CLAUDE.md` and `.cursor/rules/project.mdc` together** whenever rules change.

---

## File Map

```
src/
  App.tsx                          — layout, grid, date provider
  context/DateContext.tsx           — date range state
  data/
    index.ts                       — getRatingDistribution, filterReviews, requiresInvestigation
    reviews.ts                     — seed + synthetic reviews
    ratingDistribution.ts          — pre-computed large-scale ride data
    feedbackCategories.ts          — improvement + positive feedback (7D snapshot)
    drivers.ts                     — top driver kudos
  components/
    layout/
      LeftNav.tsx                  — 56px fixed nav
      PageHeader.tsx               — 56px fixed top bar
      FilterBar.tsx                — page title + date/filter controls
    widgets/
      WidgetCard.tsx               — shared card shell (SINGLE source)
      RatingDistribution.tsx       — stacked bar chart, lg:col-span-2
      RiderReviews.tsx             — scrollable review list
      FeedbackDonut.tsx            — donut + category legend
      TopDrivers.tsx               — paginated driver kudos list
      InsightSummary.tsx           — AI summary banner
  lib/
    insights.ts                    — Anthropic API call for AI summary
    exportDashboard.ts             — CSV export
```
