import { useEffect, useState, useCallback } from 'react'
import { useDateContext } from '@/context/DateContext'
import {
  filterReviews,
  positiveFeedback,
  improvementFeedback,
  topDrivers,
} from '@/data'
import {
  buildInsightData,
  generateInsightSummary,
  type InsightSummary,
} from '@/lib/insights'

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; summary: InsightSummary }
  | { status: 'error'; message: string }

export function InsightSummaryWidget() {
  const { dateRange, label } = useDateContext()
  const [state, setState] = useState<State>({ status: 'idle' })

  const generate = useCallback(async () => {
    setState({ status: 'loading' })
    try {
      const reviews = filterReviews(dateRange.from, dateRange.to)
      const topDriver = topDrivers[0]
      const insightData = buildInsightData(
        reviews,
        positiveFeedback,
        improvementFeedback,
        label,
        topDriver?.name,
        topDriver?.quote,
      )
      const summary = await generateInsightSummary(insightData)
      setState({ status: 'success', summary })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error'
      setState({ status: 'error', message: msg })
    }
  }, [dateRange.from, dateRange.to, label])

  // Auto-generate on mount and when date range changes
  useEffect(() => {
    generate()
  }, [generate])

  return (
    // Via DS component: will use Banner/Callout once DS is installed
    <div className="rounded-lg bg-info-subtle border border-info/20 px-lg py-md mb-lg">
      <div className="flex items-start gap-sm">
        <span className="text-base leading-none mt-[2px]" aria-hidden="true">✨</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-info-text mb-xs">Insight</p>

          {state.status === 'loading' && (
            <div className="space-y-xs" aria-live="polite" aria-label="Generating insight…">
              <SkeletonLine width="w-3/4" />
              <SkeletonLine width="w-4/5" />
              <SkeletonLine width="w-2/3" />
            </div>
          )}

          {state.status === 'success' && (
            <ul className="space-y-xs list-none" aria-live="polite">
              <InsightLine text={state.summary.overallRating} />
              <InsightLine text={state.summary.topDriverShoutout} />
              <InsightLine text={state.summary.topImprovementArea} />
            </ul>
          )}

          {state.status === 'error' && (
            <div className="flex items-center justify-between gap-md" aria-live="assertive">
              <p className="text-sm text-error-text">
                {state.message.includes('VITE_ANTHROPIC_API_KEY')
                  ? 'Add your Anthropic API key to .env.local to enable AI insights.'
                  : 'Could not generate insight. Check your connection and try again.'}
              </p>
              <button
                onClick={generate}
                className="shrink-0 text-xs font-medium text-info-text underline hover:no-underline"
              >
                Retry
              </button>
            </div>
          )}
        </div>

        {state.status === 'success' && (
          <button
            onClick={generate}
            className="shrink-0 text-xs font-medium text-info-text hover:underline mt-[2px]"
            title="Regenerate insight"
          >
            Refresh
          </button>
        )}
      </div>
    </div>
  )
}

function InsightLine({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-xs text-sm text-info-text leading-relaxed">
      <span className="mt-[6px] shrink-0 w-1 h-1 rounded-full bg-info-text opacity-60" aria-hidden="true" />
      <span>{text}</span>
    </li>
  )
}

function SkeletonLine({ width }: { width: string }) {
  return (
    <div className={`h-3 rounded-sm bg-info/20 animate-pulse ${width}`} />
  )
}
