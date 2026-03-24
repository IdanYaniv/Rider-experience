// ─────────────────────────────────────────────────────────────────────────────
// Rider Experience Dashboard — Data Interfaces
// Shaped to mirror the future API contract. No backend changes needed
// when real data replaces these mock values.
// ─────────────────────────────────────────────────────────────────────────────

export type StarRating = 1 | 2 | 3 | 4 | 5

export type DatePreset = 'today' | 'yesterday' | '7d' | '30d' | '3m' | '6m' | 'custom'

export type DateGrouping = 'day' | 'week' | 'month'

// ── Review ───────────────────────────────────────────────────────────────────

export interface Review {
  id: string
  rating: StarRating
  text: string
  /** ISO 8601 date string, e.g. "2026-03-14" */
  date: string
  /** Placeholder email — real address from API when BE connects */
  riderEmail: string
  driverName?: string
}

// ── Rating Distribution ───────────────────────────────────────────────────────

export interface RatingPeriod {
  /** Display label: day name, week range, or month name */
  label: string
  /** ISO date string for the period start */
  date: string
  total: number
  star5: number
  star4: number
  star3: number
  star2: number
  star1: number
}

// ── Feedback Category ────────────────────────────────────────────────────────

export interface FeedbackCategory {
  id: string
  label: string
  count: number
  /** CSS color token var, e.g. "var(--color-rating-5)" */
  color: string
}

export interface FeedbackSummary {
  positive: FeedbackCategory[]
  improvement: FeedbackCategory[]
}

// ── Driver Kudos ─────────────────────────────────────────────────────────────

export type KudosMotif = 'hero' | 'captain' | 'heart'

export interface Driver {
  id: string
  name: string
  /** Rider's exact words from their 5-star review */
  quote: string
  /** ISO 8601 date string */
  date: string
  /** Name of the rider who left the kudos */
  riderName: string
}

// ── Dashboard Snapshot ───────────────────────────────────────────────────────

/** The complete data payload for the selected date range */
export interface DashboardData {
  dateRange: { from: string; to: string }
  grouping: DateGrouping
  reviews: Review[]
  ratingDistribution: RatingPeriod[]
  feedback: FeedbackSummary
  topDrivers: Driver[]
}
