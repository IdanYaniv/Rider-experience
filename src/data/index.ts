export type { Review, RatingPeriod, FeedbackCategory, FeedbackSummary, Driver, DashboardData, StarRating, DatePreset, DateGrouping, KudosMotif } from './types'
export { allReviews } from './reviews'
export { ratingByDay, ratingByWeek, ratingByMonth } from './ratingDistribution'
export { positiveFeedback, improvementFeedback, feedbackSummary } from './feedbackCategories'
export { topDrivers } from './drivers'

import type { DatePreset, DateGrouping, RatingPeriod, Review } from './types'
import { allReviews } from './reviews'
import { ratingByDay, ratingByWeek, ratingByMonth } from './ratingDistribution'

// ── Date range helpers ────────────────────────────────────────────────────────

export function presetToDateRange(preset: DatePreset): { from: string; to: string } {
  const today = new Date('2026-03-16') // mock "today" matches the data
  const fmt = (d: Date) => d.toISOString().slice(0, 10)

  switch (preset) {
    case 'today':
      return { from: fmt(today), to: fmt(today) }
    case 'yesterday': {
      const d = new Date(today); d.setDate(d.getDate() - 1)
      return { from: fmt(d), to: fmt(d) }
    }
    case '7d': {
      const d = new Date(today); d.setDate(d.getDate() - 6)
      return { from: fmt(d), to: fmt(today) }
    }
    case '3m': {
      const d = new Date(today); d.setMonth(d.getMonth() - 3)
      return { from: fmt(d), to: fmt(today) }
    }
    case '30d':
    default: {
      const d = new Date(today); d.setDate(d.getDate() - 29)
      return { from: fmt(d), to: fmt(today) }
    }
  }
}

/** Returns the appropriate date grouping for a preset */
export function presetToGrouping(preset: DatePreset): DateGrouping {
  switch (preset) {
    case 'today':
    case 'yesterday':
    case '7d':
      return 'day'
    case '3m':
      return 'month'
    case '30d':
    default:
      return 'week'
  }
}

/** Filters reviews to those within [from, to] inclusive */
export function filterReviews(from: string, to: string): Review[] {
  return allReviews.filter(r => r.date >= from && r.date <= to)
}

/** Returns the correct rating distribution dataset for the grouping */
export function getRatingDistribution(grouping: DateGrouping): RatingPeriod[] {
  switch (grouping) {
    case 'day':   return ratingByDay
    case 'month': return ratingByMonth
    case 'week':
    default:      return ratingByWeek
  }
}

// Safety keywords that flag a review for investigation
const SAFETY_KEYWORDS = [
  'cell phone', 'phone', 'speeding', 'too fast', 'hard brak', 'braker',
  'unsafe', 'safety', 'fell', 'fall', 'wheelchair', 'seatbelt', 'accident',
  'aggressive', 'rude', 'screaming', 'inappropriate',
]

/** Returns true if a review should be flagged for investigation */
export function requiresInvestigation(review: Review): boolean {
  if (review.rating > 2) return false
  const lower = review.text.toLowerCase()
  return SAFETY_KEYWORDS.some(kw => lower.includes(kw))
}
