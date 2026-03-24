// Insight summary banner — Figma node 6445-9476 / 6445-9517
// Collapsed (default): 1 line truncated + "Show more"
// Expanded: full paragraph + "Show less"
// Clicking anywhere toggles — only the expand button shows hover state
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

// ── Icons ────────────────────────────────────────────────────────────────────

function SparkleIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 1v3M8 12v3M1 8h3M12 8h3M3.5 3.5l2 2M10.5 10.5l2 2M10.5 3.5l-2 2M5.5 10.5l-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function ExpandIcon({ expanded }: { expanded: boolean }) {
  // Two chevrons: pointing apart (expand) or together (collapse)
  return expanded ? (
    <svg width={14} height={14} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 6l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 10l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ) : (
    <svg width={14} height={14} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 12l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

// ── Widget ───────────────────────────────────────────────────────────────────

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; text: string }
  | { status: 'error'; message: string }

export function InsightSummaryWidget() {
  const { dateRange, label } = useDateContext()
  const [state, setState]     = useState<State>({ status: 'idle' })
  const [expanded, setExpanded] = useState(false)
  const [rowHovered, setRowHovered] = useState(false)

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

  // Re-generate + reset collapse whenever date range changes
  useEffect(() => {
    setExpanded(false)
    generate()
  }, [generate])

  const canToggle = state.status === 'success' || state.status === 'loading'

  return (
    <div
      onClick={() => canToggle && setExpanded(e => !e)}
      onMouseEnter={() => setRowHovered(true)}
      onMouseLeave={() => setRowHovered(false)}
      aria-live="polite"
      style={{
        display: 'flex',
        alignItems: expanded ? 'flex-start' : 'center',
        gap: 10,
        minHeight: 44,
        padding: expanded ? '12px 14px' : '0 14px',
        marginBottom: 16,
        background: 'var(--color-brand-subtle)',
        border: '1px solid var(--color-border)',
        borderRadius: 8,
        cursor: canToggle ? 'pointer' : 'default',
        transition: 'padding 120ms ease',
      }}
    >
      {/* Left: sparkle + label */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        flexShrink: 0,
        color: 'var(--color-brand)',
        paddingTop: expanded ? 2 : 0,
      }}>
        <SparkleIcon />
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-brand)', whiteSpace: 'nowrap' }}>
          Insight
        </span>
      </div>

      {/* Vertical divider */}
      <div style={{ width: 1, alignSelf: 'stretch', background: 'var(--color-border)', flexShrink: 0, margin: expanded ? '2px 0' : '10px 0' }} />

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        {state.status === 'loading' && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', height: expanded ? 'auto' : 20 }}>
            <SkeletonLine width="55%" />
            <SkeletonLine width="30%" />
          </div>
        )}
        {state.status === 'success' && (
          <span style={{
            fontSize: 14,
            color: 'var(--color-text-secondary)',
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
            Could not generate insight.
          </span>
        )}
      </div>

      {/* Expand / collapse button — only this shows hover state */}
      {canToggle && (
        <button
          onClick={e => { e.stopPropagation(); setExpanded(x => !x) }}
          aria-label={expanded ? 'Collapse insight' : 'Expand insight'}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            flexShrink: 0,
            height: 28,
            padding: '0 8px',
            borderRadius: 6,
            border: 'none',
            background: rowHovered ? 'rgba(0,105,226,0.08)' : 'transparent',
            color: 'var(--color-brand)',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            alignSelf: expanded ? 'flex-start' : 'center',
            transition: 'background 120ms ease',
          }}
        >
          <ExpandIcon expanded={expanded} />
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  )
}

function SkeletonLine({ width }: { width: string }) {
  return <div style={{ height: 10, borderRadius: 4, background: 'var(--color-border)', opacity: 0.7, width }} />
}
