import type { FeedbackCategory, FeedbackSummary } from './types'

// Colors reference Via DS rating-scale tokens
export const positiveFeedback: FeedbackCategory[] = [
  { id: 'great-driver',   label: 'Great Driver',   count: 5793, color: 'var(--color-donut-positive-1)' },
  { id: 'friendly-staff', label: 'Friendly Staff', count: 4449, color: 'var(--color-donut-positive-2)' },
  { id: 'quick-trip',     label: 'Quick Trip',     count: 4417, color: 'var(--color-donut-positive-3)' },
  { id: 'comfy-ride',     label: 'Comfy Ride',     count: 4068, color: 'var(--color-donut-positive-4)' },
  { id: 'smooth-routing', label: 'Smooth Routing', count: 4049, color: 'var(--color-donut-positive-5)' },
  { id: 'clean-vehicle',  label: 'Clean Vehicle',  count: 3944, color: 'var(--color-donut-positive-6)' },
]

export const improvementFeedback: FeedbackCategory[] = [
  { id: 'drivers-conduct',  label: "Driver's Conduct", count: 132, color: 'var(--color-donut-improvement-1)' },
  { id: 'routing',          label: 'Routing',           count: 132, color: 'var(--color-donut-improvement-2)' },
  { id: 'wrong-eta',        label: 'Wrong ETA',         count: 100, color: 'var(--color-donut-improvement-3)' },
  { id: 'walking-distance', label: 'Walking Distance',  count:  67, color: 'var(--color-donut-improvement-4)' },
  { id: 'other-riders',     label: 'Other Riders',      count:  65, color: 'var(--color-donut-improvement-5)' },
  { id: 'vehicle-quality',  label: 'Vehicle Quality',   count:  36, color: 'var(--color-donut-improvement-6)' },
]

export const feedbackSummary: FeedbackSummary = {
  positive: positiveFeedback,
  improvement: improvementFeedback,
}
