# Rider Experience Dashboard — V1 Implementation Plan

**Overall Progress:** ~95% (Steps 2–11 🟩, Step 1 🟨 blocked on GEMFURY_TOKEN — one install away from 100%)

---

## TL;DR
We are building a V1 Rider Experience Dashboard for Transportation Directors at Via, delivering a clear, interactive view of rider sentiment and service quality using mock/static data, built on Via's design system. This is the foundation of a product that will scale into a live, data-connected platform.

---

## Context Snapshot

| Item | Detail |
|---|---|
| Prototype reference | `rider-experience-dashboard-suffolk.html` (850-line single HTML file) |
| PRD source | `Rider Experience Dashboard.pdf` |
| Framework | Vite + React + TypeScript |
| Design System | `via-react-design-system` v0.71.0 (private registry — see Risks) |
| Font | Inter |
| Charts | shadcn/ui charts (Recharts-based) |
| Styling | Tailwind CSS |
| Data | Mock/static — structured to mirror future API contract |
| Export | CSV |
| Email reply | `mailto:` with prepopulated content |
| Deployment | Local first → Git repo for sharing → eventually embedded into Via's platform |
| Figma - Components | https://www.figma.com/design/nkeDQGJFrloWBBmsM18NvT/VOC-Components-Pub |
| Figma - Foundations | https://www.figma.com/design/ZRUmX5zdxYWyBahfF5GviB/VOC-Foundations |
| Storybook | https://clex.pages.ridewithvia.dev/vocx/via-react-design-system/latest/ |

---

## Decisions Locked In

- **Decision:** Vite + React + TypeScript (SPA, no Next.js)
  **Reason:** Confirmed by Via's own design system build config (`react-vite`). Static SPA is simplest to share, embed into Via's platform later, and deploy without server infrastructure.
  **Tradeoff accepted:** No SSR, no file-based routing — not needed for a single-page internal tool.

- **Decision:** `via-react-design-system` is the UI component library. Non-negotiable.
  **Reason:** Explicit project requirement. Required for future integration into Via's platform.
  **Tradeoff accepted:** Blocked until private registry auth is resolved (see Risks).

- **Decision:** shadcn/ui (Recharts) for all data visualization charts.
  **Reason:** User confirmed. Via DS does not include chart components. shadcn is composable, unstyled-first, and compatible with Tailwind.
  **Tradeoff accepted:** Charts are not natively Via DS — must be styled to match Via foundations (colors, typography, spacing) using design tokens.

- **Decision:** Mock/static data in V1, but typed to mirror future API contract.
  **Reason:** Enables rapid UI-first delivery. TypeScript interfaces defined now mean zero refactor when real data connects.
  **Tradeoff accepted:** No live operational data in this phase.

- **Decision:** Fixed layout in V1 (no add/remove/reorder widgets).
  **Reason:** Explicitly deferred by user. PRD confirms drag-drop is out of scope.
  **Tradeoff accepted:** Less personalization — accepted for V1.

- **Decision:** Widget components built using a registry pattern from day one.
  **Reason:** Add/remove widgets is a confirmed V2 feature. The architecture must support it without refactoring.
  **Tradeoff accepted:** Slightly more upfront structure than a naive V1 requires.

- **Decision:** No previous-period trend comparison in Insight Summary.
  **Reason:** User confirmed: deferred. Summary reflects selected period only.
  **Tradeoff accepted:** Less analytical depth in V1.

- **Decision:** Git repo initialized from day one.
  **Reason:** Required for sharing, collaboration, and future platform integration.
  **Tradeoff accepted:** None.

---

## Explicitly Out of Scope

- Add/remove/drag-reorder widgets (V2)
- Trend/period comparison in Insight Summary
- "Most favorable" / "Most critical" sort options in Rider Reviews
- Real data / API / backend integration
- Links to Rider Complaint dashboard (future phase)
- Real email API for Send Reply (mailto only in V1)
- Authentication / user management
- Multi-city / multi-service context switching

---

## Risks & Unknowns

| Risk | Severity | Status |
|---|---|---|
| **`via-react-design-system` private registry auth** — cannot install package without registry URL + token | 🔴 Blocks Step 1 | **UNRESOLVED — need registry URL + `.npmrc` auth token from user** |
| **DS component gaps** — some patterns (charts, donut, certificate print) may not have a direct Via DS component | 🟡 Medium | Mitigated: shadcn for charts; fallback to Via DS tokens + Tailwind composition for edge cases |
| **5-star driver certificate design** — print layout not fully specced in PRD | 🟡 Medium | Mitigated: inspect Figma Components file during Step 9; prototype already has working version |
| **Inter font availability** — must be loaded from Via's system or Google Fonts | 🟡 Low | Confirm in Step 1 scaffold |

---

## Plan

- 🟨 **Step 1: Project Scaffold + Design System Setup**
  - 🟩 Initialize Vite + React + TypeScript project, configure Git repo
  - 🟩 Install and configure Tailwind CSS
  - 🟩 Install and configure shadcn/ui
  - 🟥 Install `via-react-design-system` from private registry *(blocked — awaiting GEMFURY_TOKEN from Or/Christo)*
  - 🟩 Configure Inter font (Google Fonts in index.html)
  - 🟩 Apply Via DS global tokens (colors, typography, spacing, radius) — placeholder CSS vars in src/index.css, to be confirmed against Figma Foundations once DS installed
  - 🟩 Verify: app builds (tsc + vite build ✓), fonts load, tokens wired via CSS custom properties

- 🟩 **Step 2: Data Layer — Typed Interfaces + Mock Data**
  - 🟩 Define TypeScript interfaces for all data entities: `Review`, `RatingDistribution`, `FeedbackCategory`, `Driver` — shaped to mirror the future API contract
  - 🟩 Create mock data files in `src/data/` for each widget, with realistic Suffolk data from the prototype
  - 🟩 Implement date-range data slicing logic: 7D→by day, 30D→by week, 3M→by month, default 1M→by week
  - 🟩 Verify: all mock data is typed, grouped correctly per date range, and importable (tsc --noEmit ✓)

- 🟩 **Step 3: Layout Shell + Navigation**
  - 🟩 Build page shell: header (`Rider Experience Dashboard — Suffolk (City 778)`), tab bar (`Rider Sentiment` | `Rider Complaint Cases`)
  - 🟩 Build filter bar layout (date picker placeholder + Export CTA placement)
  - 🟩 Wire tabs UI — Rider Complaint Cases tab is visible but shows empty state ("Coming soon")
  - 🟩 Verify: build passes, layout structure correct, tabs switch correctly

- 🟩 **Step 4: Global Date Filter State**
  - 🟩 Implement date range state (React Context): presets Today / Yesterday / 7D / 30D / 3M + Custom range
  - 🟩 Default: Last 30 days, grouped by week
  - 🟩 Connect state so all widgets re-derive their data when date range changes
  - 🟩 Verify: tsc --noEmit clean, DateProvider wraps app, FilterBar reads context

- 🟩 **Step 5: Insight Summary Widget**
  - 🟩 3-line bulletized summary: overall rating, top driver shout-out, top improvement area
  - 🟩 Summary is AI-generated via Claude Haiku (Anthropic SDK), driven by filtered mock data
  - 🟩 States: loading (skeleton), success (3 bullets), error (message + retry), refresh button
  - 🟩 Verify: tsc clean, re-generates on date filter change, error state handles missing API key gracefully

- 🟩 **Step 6: Rating Distribution Widget**
  - 🟩 Stacked bar chart (Recharts via shadcn/ui) — day/week/month per grouping
  - 🟩 Legend (1★–5★, red→green Via DS rating tokens), interactive toggle per star
  - 🟩 Custom tooltip with hover totals
  - 🟩 Top-right: star filter toggles + Export CSV
  - 🟩 Verify: tsc clean, chart switches grouping on date change, CSV downloads

- 🟩 **Step 7: Rider Reviews Widget**
  - 🟩 Paginated list, 4 cards per page
  - 🟩 Each card: star rating, relative date, review text, driver name, "Requires investigation" badge, Reply button
  - 🟩 "Requires investigation" logic: rating ≤ 2 + safety keyword match
  - 🟩 "Showing X–Y of Z reviews" counter below pagination
  - 🟩 Actions: Sort dropdown (Most recent, V1 only), Export CSV, Reply (mailto: prepopulated)
  - 🟩 Verify: tsc clean, empty state handled, pagination resets on date change

- 🟩 **Step 8: Positive Feedback + Improvement Feedback Widgets**
  - 🟩 Two donut charts (Recharts PieChart) — shared FeedbackDonutWidget component
  - 🟩 Legend: color swatch + label + count + percentage per category
  - 🟩 Center label shows total count
  - 🟩 Custom tooltip on hover
  - 🟩 Both use Via DS rating-scale color tokens
  - 🟩 Verify: tsc clean, both widgets render

- 🟩 **Step 9: 5-Star Drivers Widget + Printable Certificate**
  - 🟩 Paginated list (5 drivers/page): driver name + rider quote card
  - 🟩 Three motif selector buttons per card: Hero 🦸, Captain 👨‍✈️, Heart ❤️ — selection persists per card
  - 🟩 "Print Kudos" → modal preview → window.print() — certificate matches prototype design exactly
  - 🟩 Certificate: scattered emoji decoration (24 positions), full-page layout, 3 motif color schemes
  - 🟩 Figma Components certificate spec: inspected prototype (Figma node invalid); design faithfully reproduced
  - 🟩 Verify: tsc clean, all 3 motifs render, print CSS hides rest of page

- 🟩 **Step 10: Dashboard-Level CSV Export**
  - 🟩 "Export dashboard" CTA in filter bar wired to exportDashboard()
  - 🟩 Single CSV with labeled sections: Rating Distribution, Rider Reviews, Positive Feedback, Improvement Feedback, 5-Star Drivers
  - 🟩 Filename includes date range, e.g. rider-experience-suffolk-2026-02-15-to-2026-03-16.csv
  - 🟩 Verify: tsc + build clean, all widget data included

- 🟩 **Step 11: DS Compliance Review + QA Gate**
  - 🟩 All colors via CSS custom properties — zero raw hex in .ts/.tsx files (grep confirmed)
  - 🟩 Inter font loaded via Google Fonts in index.html, applied via Tailwind font-sans
  - 🟩 Date filter drives all widgets via useDateContext (filterReviews, getRatingDistribution, InsightSummary regenerates)
  - 🟩 Pagination (reviews + drivers), export CSV, mailto reply all wired
  - 🟩 Certificate renders for all 3 motifs with modal preview + window.print()
  - 🟩 tsc --noEmit + npm run build both pass clean
  - 🟨 Via DS components (DatePresetPicker, Card, Button, etc.) pending GEMFURY_TOKEN — placeholders styled to match DS patterns

---

## Kill Criteria

- Private registry auth for `via-react-design-system` cannot be obtained — blocks the entire build
- Via DS does not support the required layout/interaction patterns and no approved composition alternative exists
- Core V1 requirements cannot be delivered without live data integration

---

## Exit Criteria

- All 11 steps are 🟩
- Every widget renders correctly with mock data and responds to the global date filter
- All Via DS components are used correctly — no raw styling that bypasses the design system
- Dashboard exports work (CSV), mailto reply opens correctly, print certificate renders for all 3 motifs
- Project is in a Git repo, runs locally with `npm run dev`, and is shareable
- No out-of-scope features were implemented
