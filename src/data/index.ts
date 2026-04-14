export type { Review, RatingPeriod, FeedbackCategory, FeedbackSummary, Driver, DashboardData, StarRating, DatePreset, DateGrouping, KudosMotif } from './types'
export { allReviews } from './reviews'
export { ratingByDay, ratingByWeek, ratingByMonth } from './ratingDistribution'
export { positiveFeedback, improvementFeedback, feedbackSummary } from './feedbackCategories'
export { topDrivers } from './drivers'

import type { DatePreset, DateGrouping, RatingPeriod, Review } from './types'
import { allReviews } from './reviews'
import { ratingByDay, ratingByWeek, ratingByMonth } from './ratingDistribution'
import { topDrivers } from './drivers'

/** All unique driver names for search autocomplete — from kudos list + review driverName fields */
export function getSearchSuggestions(): string[] {
  const fromDrivers = topDrivers.map(d => d.name)
  const fromReviews = allReviews
    .map(r => r.driverName)
    .filter((n): n is string => !!n)
  return [...new Set([...fromDrivers, ...fromReviews])].sort()
}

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
    case '6m': {
      const d = new Date(today); d.setMonth(d.getMonth() - 6)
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
    case '6m':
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

/** Returns rating distribution for the given date range and grouping.
 *  Uses pre-computed large-scale data that matches the Figma design. */
export function getRatingDistribution(
  from: string,
  to: string,
  grouping: DateGrouping
): RatingPeriod[] {
  switch (grouping) {
    case 'day':
      return ratingByDay
    case 'week':
      return ratingByWeek
    case 'month':
    default: {
      const fromDate = new Date(from)
      const firstComplete = new Date(fromDate.getFullYear(), fromDate.getMonth() + 1, 1)
      const startStr = firstComplete.toISOString().slice(0, 10)
      return ratingByMonth.filter(p => p.date >= startStr && p.date <= to)
    }
  }
}

/** Returns true if a review should be flagged for investigation */
export function requiresInvestigation(review: Review): boolean {
  return review.rating <= 2
}
