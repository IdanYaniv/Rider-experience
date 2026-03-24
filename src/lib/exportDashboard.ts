import type { DateGrouping } from '@/data/types'
import { filterReviews, getRatingDistribution, positiveFeedback, improvementFeedback, topDrivers } from '@/data'
import { downloadCsv } from '@/components/widgets/RatingDistribution'

export function exportDashboard(from: string, to: string, grouping: DateGrouping, dateLabel: string) {
  const sections: string[] = []

  // ── Header ──────────────────────────────────────────────────────────────────
  sections.push(`Rider Experience Dashboard — Suffolk (City 778)`)
  sections.push(`Period: ${dateLabel} (${from} to ${to})`)
  sections.push(`Exported: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`)
  sections.push('')

  // ── Rating Distribution ──────────────────────────────────────────────────────
  sections.push('RATING DISTRIBUTION')
  sections.push(`Period,Total,5★,4★,3★,2★,1★`)
  const ratingData = getRatingDistribution(from, to, grouping)
  ratingData.forEach(r => {
    sections.push(`${r.label},${r.total},${r.star5},${r.star4},${r.star3},${r.star2},${r.star1}`)
  })
  sections.push('')

  // ── Rider Reviews ────────────────────────────────────────────────────────────
  sections.push('RIDER REVIEWS')
  sections.push('Date,Rating,Text,Driver,Email')
  const reviews = filterReviews(from, to)
  reviews.forEach(r => {
    sections.push(`${r.date},${r.rating},"${r.text.replace(/"/g, '""')}",${r.driverName ?? ''},"${r.riderEmail}"`)
  })
  sections.push('')

  // ── Positive Feedback ────────────────────────────────────────────────────────
  sections.push('POSITIVE FEEDBACK CATEGORIES')
  sections.push('Category,Count')
  positiveFeedback.forEach(c => sections.push(`${c.label},${c.count}`))
  sections.push('')

  // ── Improvement Feedback ─────────────────────────────────────────────────────
  sections.push('IMPROVEMENT FEEDBACK CATEGORIES')
  sections.push('Category,Count')
  improvementFeedback.forEach(c => sections.push(`${c.label},${c.count}`))
  sections.push('')

  // ── Top Drivers ───────────────────────────────────────────────────────────────
  sections.push('5-STAR DRIVERS')
  sections.push('Name,Date,Quote')
  topDrivers.forEach(d => {
    sections.push(`${d.name},${d.date},"${d.quote.replace(/"/g, '""')}"`)
  })

  const filename = `rider-experience-suffolk-${from}-to-${to}.csv`
  downloadCsv(sections.join('\n'), filename)
}
