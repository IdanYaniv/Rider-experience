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
  overallRating: string
  topDriverShoutout: string
  topImprovementArea: string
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

export async function generateInsightSummary(data: InsightData): Promise<InsightSummary> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('VITE_ANTHROPIC_API_KEY is not set')

  const client = new Anthropic({
    apiKey,
    dangerouslyAllowBrowser: true,
  })

  const prompt = `You are writing a brief dashboard insight summary for a transportation director reviewing rider feedback data.

Data for ${data.dateLabel}:
- Total rated rides: ${data.totalRides}
- Average rating: ${data.averageRating.toFixed(2)} / 5.0
- Top positive feedback category: "${data.topPositiveCategory.label}" (${data.topPositiveCategory.count.toLocaleString()} mentions)
- Top improvement area: "${data.topImprovementCategory.label}" (${data.topImprovementCategory.count.toLocaleString()} mentions)
${data.topDriverQuote ? `- Top driver highlight: ${data.topDriverQuote.name} — rider said: "${data.topDriverQuote.quote}"` : ''}

Write exactly 3 concise, factual sentences — one for each line. Be direct and use the specific numbers. Do not use markdown. Output only the 3 sentences, each on its own line, numbered 1. 2. 3.

Line 1: Overall rating summary (mention total rides and average rating)
Line 2: Top driver shout-out (use driver name if provided, otherwise highlight the top positive feedback category)
Line 3: Top improvement area (mention what riders say needs improvement)`

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 300,
    messages: [{ role: 'user', content: prompt }],
  })

  const raw = message.content[0].type === 'text' ? message.content[0].text : ''
  const lines = raw.split('\n').filter(l => l.trim()).map(l => l.replace(/^\d+\.\s*/, '').trim())

  return {
    overallRating:        lines[0] ?? '',
    topDriverShoutout:    lines[1] ?? '',
    topImprovementArea:   lines[2] ?? '',
  }
}
