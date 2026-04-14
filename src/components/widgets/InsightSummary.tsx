// Insight summary banner — Figma node 6445-9476 (expanded) / 6445-9517 (collapsed)
// Default: expanded (full text, "Show less")
// Collapsed: 1 line truncated, "Show more"
// Re-generates when date range changes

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
} from '@/lib/insights'

// ── Icons ─────────────────────────────────────────────────────────────────────

// ui/via-suggestion_full24 — gradient sparkle from Via DS
function AiSuggestionIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ai-suggestion-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00A8E2" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ai-suggestion-gradient)"
        fillRule="evenodd"
        d="m9.273 4.727 2.273 5 5 2.273-5 2.273-2.273 5-2.273-5L2 12l5-2.273 2.273-5Zm0 10.155.9-1.982 1.982-.9-1.982-.9-.9-1.982-.9 1.982-1.982.9 1.982.9.9 1.982Z"
        clipRule="evenodd"
      />
      <path
        fill="url(#ai-suggestion-gradient)"
        d="m18.364 9.273 1.136-2.5L22 5.636 19.5 4.5 18.364 2l-1.136 2.5-2.5 1.136 2.5 1.137 1.136 2.5ZM18.364 14.727l-1.136 2.5-2.5 1.137 2.5 1.136 1.136 2.5 1.136-2.5 2.5-1.136-2.5-1.137-1.136-2.5Z"
      />
    </svg>
  )
}

// ui/expand_content_24 — exact paths from Via DS (via Figma)
function ExpandContentIcon({ collapsed }: { collapsed: boolean }) {
  return collapsed ? (
    // Show more: top-left + bottom-right brackets pointing outward
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M7.33398 7.33335L7.33398 3.33335H6.00065L6.00065 6.00002H3.33398L3.33398 7.33335H7.33398ZM10.0007 12.6667V9.99998L12.6673 9.99998V8.66665H8.66732V12.6667L10.0007 12.6667Z"
        fill="currentColor"
      />
    </svg>
  ) : (
    // Show less: bottom-left + top-right brackets pointing inward — exact Figma SVG
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M7.33398 8.66665L7.33398 12.6666H6.00065L6.00065 9.99998H3.33398L3.33398 8.66665H7.33398ZM10.0007 3.33331V5.99998L12.6673 5.99998V7.33331L8.66732 7.33331V3.33331L10.0007 3.33331Z"
        fill="currentColor"
      />
    </svg>
  )
}

// ── Types ─────────────────────────────────────────────────────────────────────

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; text: string }
  | { status: 'error'; message: string }

// ── Widget ───────────────────────────────────────────────────────────────────

export function InsightSummaryWidget() {
  const { dateRange, label } = useDateContext()
  const [state, setState]       = useState<State>({ status: 'idle' })
  const [expanded, setExpanded] = useState(true)

  const generate = useCallback(async () => {
    setState({ status: 'loading' })
    try {
      const reviews   = filterReviews(dateRange.from, dateRange.to)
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
      setState({ status: 'success', text: summary.text })
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error'
      setState({ status: 'error', message: msg })
    }
  }, [dateRange.from, dateRange.to, label])

  useEffect(() => {
    setExpanded(true)
    generate()
  }, [generate])

  const canToggle = state.status === 'success' || state.status === 'loading'

  return (
    <div
      aria-live="polite"
      style={{
        display: 'flex',
        alignItems: expanded ? 'flex-start' : 'center',
        gap: 24,
        padding: '12px 16px',
        marginBottom: 16,
        borderRadius: 12,
        border: '1px solid transparent',
        background: 'linear-gradient(var(--color-surface), var(--color-surface)) padding-box, linear-gradient(90deg, #00A8E2, #D6B6E2) border-box',
      }}
    >
      {/* Left: sparkle icon + "AI summary" label */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        flexShrink: 0,
        paddingTop: expanded ? 2 : 0,
      }}>
        <AiSuggestionIcon />
        <span style={{
          fontSize: 14,
          fontWeight: 600,
          color: 'var(--color-text-primary)',
          whiteSpace: 'nowrap',
        }}>
          AI summary
        </span>
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0, paddingTop: expanded ? 2 : 0 }}>
        {state.status === 'loading' && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', height: 20 }}>
            <SkeletonLine width="55%" />
            <SkeletonLine width="30%" />
          </div>
        )}
        {state.status === 'success' && (
          <span style={{
            fontSize: 14,
            color: 'var(--color-text-primary)',
            lineHeight: '20px',
            display: expanded ? 'block' : '-webkit-box',
            WebkitLineClamp: expanded ? undefined : 1,
            WebkitBoxOrient: expanded ? undefined : 'vertical' as const,
            overflow: expanded ? 'visible' : 'hidden',
          }}>
            {state.text}
          </span>
        )}
        {state.status === 'error' && (
          <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
            Could not generate insight.{' '}
            <button
              onClick={generate}
              style={{ color: 'var(--color-brand)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, padding: 0 }}
            >
              Retry
            </button>
          </span>
        )}
      </div>

      {/* Show more / Show less — DS Button/Icon prefix spec */}
      {canToggle && (
        <button
          onClick={() => setExpanded(x => !x)}
          aria-label={expanded ? 'Collapse insight' : 'Expand insight'}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            flexShrink: 0,
            height: 28,
            paddingLeft: 6,
            paddingRight: 8,
            paddingTop: 6,
            paddingBottom: 6,
            borderRadius: 8,
            border: 'none',
            background: 'transparent',
            color: 'var(--color-text-secondary)',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            alignSelf: expanded ? 'flex-start' : 'center',
          }}
        >
          <ExpandContentIcon collapsed={!expanded} />
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  )
}

function SkeletonLine({ width }: { width: string }) {
  return (
    <div style={{ height: 10, borderRadius: 4, background: 'var(--color-border)', opacity: 0.7, width }} />
  )
}
