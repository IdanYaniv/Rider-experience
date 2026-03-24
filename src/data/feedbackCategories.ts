import type { FeedbackCategory, FeedbackSummary } from './types'

// Feedback category counts represent 7D volume — proportional to ~11,400 rides/week
// ~6% of rides leave a feedback tag
// Improvement tags: ~3% of rides (low-rating) → ~350 total
// Positive tags:    ~6% of rides (high-rating) → ~652 total

export const improvementFeedback: FeedbackCategory[] = [
  { id: 'walking-distance', label: 'Walking distance',  count: 204, color: 'var(--color-donut-improvement-1)' },
  { id: 'driver-behaviour', label: 'Driver behaviour',  count:  61, color: 'var(--color-donut-improvement-2)' },
  { id: 'vehicle-quality',  label: 'Vehicle quality',   count:  35, color: 'var(--color-donut-improvement-3)' },
  { id: 'arrived-late',     label: 'Arrived late',      count:  33, color: 'var(--color-donut-improvement-4)' },
  { id: 'pickup-incident',  label: 'Pickup incident',   count:  27, color: 'var(--color-donut-improvement-5)' },
]

export const positiveFeedback: FeedbackCategory[] = [
  { id: 'arrived-on-time',    label: 'Arrived on time',    count: 321, color: 'var(--color-donut-positive-1)' },
  { id: 'access-to-hospital', label: 'Access to hospital', count: 151, color: 'var(--color-donut-positive-2)' },
  { id: 'short-route',        label: 'Short Route',        count: 104, color: 'var(--color-donut-positive-3)' },
  { id: 'affordable-price',   label: 'Affordable price',   count:  76, color: 'var(--color-donut-positive-4)' },
  { id: 'polite-driver',      label: 'Polite driver',      count:  58, color: 'var(--color-donut-positive-5)' },
]

export const feedbackSummary: FeedbackSummary = {
  positive: positiveFeedback,
  improvement: improvementFeedback,
}
