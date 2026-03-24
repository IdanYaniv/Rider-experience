import Anthropic from '@anthropic-ai/sdk'
import type { Review } from '@/data/types'
import type { FeedbackCategory } from '@/data/types'

export interface InsightData {
  totalRides: number
  averageRating: number
  topPositiveCategory: FeedbackCategory
  topImprovementCategory: FeedbackCategory
  topDriverQuote?: { name: string; quote: string }
  dateLabel: string
}

export interface InsightSummary {
  text: string
}

// Derive InsightData from filtered reviews + feedback categories
export function buildInsightData(
  reviews: Review[],
  positive: FeedbackCategory[],
  improvement: FeedbackCategory[],
  dateLabel: string,
  topDriverName?: string,
  topDriverQuote?: string,
): InsightData {
  const total = reviews.length
  const avg = total > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / total
    : 0

  const sortedPositive = [...positive].sort((a, b) => b.count - a.count)
  const sortedImprovement = [...improvement].sort((a, b) => b.count - a.count)

  return {
    totalRides: total,
    averageRating: Math.round(avg * 100) / 100,
    topPositiveCategory: sortedPositive[0],
    topImprovementCategory: sortedImprovement[0],
    topDriverQuote: topDriverName && topDriverQuote
      ? { name: topDriverName, quote: topDriverQuote }
      : undefined,
    dateLabel,
  }
}

function buildFallbackSummary(data: InsightData): InsightSummary {
  const rating = data.averageRating.toFixed(2)
  const positive = data.topPositiveCategory.label
  const improvement = data.topImprovementCategory.label
  const rides = data.totalRides.toLocaleString()
  const driverPart = data.topDriverQuote
    ? ` ${data.topDriverQuote.name} stands out as a top performer this period — consider sending them a Driver Kudos e-card to recognize their impact.`
    : ' Consider recognizing your top-rated drivers this week with a Driver Kudos e-card.'
  const text = `During ${data.dateLabel}, riders completed ${rides} rated trips with an average score of ${rating} out of 5.0. The most praised aspect was "${positive}", reflecting strong service in that area, while "${improvement}" remains the top opportunity for improvement. ${driverPart}`
  return { text }
}

export async function generateInsightSummary(data: InsightData): Promise<InsightSummary> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!apiKey) return buildFallbackSummary(data)

  const client = new Anthropic({
    apiKey,
    dangerouslyAllowBrowser: true,
  })

  const prompt = `You are writing a brief dashboard insight summary for a transportation director reviewing rider feedback data.

Data for ${data.dateLabel}:
- Total rated rides: ${data.totalRides.toLocaleString()}
- Average rating: ${data.averageRating.toFixed(2)} / 5.0
- Top positive feedback: "${data.topPositiveCategory.label}" (${data.topPositiveCategory.count.toLocaleString()} mentions)
- Top improvement area: "${data.topImprovementCategory.label}" (${data.topImprovementCategory.count.toLocaleString()} mentions)
${data.topDriverQuote ? `- Top driver: ${data.topDriverQuote.name} — rider said: "${data.topDriverQuote.quote}"` : ''}

Write ONE flowing paragraph (3–4 sentences). Be direct, use the specific numbers, mention the top positive category AND top improvement area, include the driver name if provided, and end with a short actionable callout (e.g. sending a Driver Kudos e-card). Do not use markdown. Output only the paragraph.`

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 300,
    messages: [{ role: 'user', content: prompt }],
  })

  const text = message.content[0].type === 'text' ? message.content[0].text.trim() : ''

  return { text }
}
