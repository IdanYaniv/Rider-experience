import { createContext, useContext, useState, type ReactNode } from 'react'
import {
  type DatePreset,
  type DateGrouping,
  presetToDateRange,
  presetToGrouping,
} from '@/data'

interface DateRange {
  from: string
  to: string
}

interface DateContextValue {
  preset: DatePreset
  /** Resolved ISO date range for the current preset */
  dateRange: DateRange
  grouping: DateGrouping
  /** Display label shown in the filter bar trigger */
  label: string
  setPreset: (preset: DatePreset) => void
  /** For custom range: set explicit dates and switch to 'custom' preset */
  setCustomRange: (from: string, to: string) => void
}

const DateContext = createContext<DateContextValue | null>(null)

const PRESET_LABELS: Record<DatePreset, string> = {
  today:     'Today',
  yesterday: 'Yesterday',
  '7d':      'Last 7 days',
  '30d':     'Last 30 days',
  '3m':      'Last 3 months',
  '6m':      'Last 6 months',
  custom:    'Custom range',
}

interface DateProviderProps {
  children: ReactNode
  defaultPreset?: DatePreset
}

export function DateProvider({ children, defaultPreset = '30d' }: DateProviderProps) {
  const [preset, setPresetState] = useState<DatePreset>(defaultPreset)
  const [customRange, setCustomRangeState] = useState<DateRange | null>(null)

  const dateRange = preset === 'custom' && customRange
    ? customRange
    : presetToDateRange(preset)

  const grouping: DateGrouping = preset === 'custom'
    ? inferGroupingFromRange(dateRange)
    : presetToGrouping(preset)

  const label = preset === 'custom' && customRange
    ? formatCustomLabel(customRange.from, customRange.to)
    : PRESET_LABELS[preset]

  function setPreset(next: DatePreset) {
    setPresetState(next)
    if (next !== 'custom') setCustomRangeState(null)
  }

  function setCustomRange(from: string, to: string) {
    setCustomRangeState({ from, to })
    setPresetState('custom')
  }

  return (
    <DateContext.Provider value={{ preset, dateRange, grouping, label, setPreset, setCustomRange }}>
      {children}
    </DateContext.Provider>
  )
}

export function useDateContext(): DateContextValue {
  const ctx = useContext(DateContext)
  if (!ctx) throw new Error('useDateContext must be used inside <DateProvider>')
  return ctx
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function inferGroupingFromRange(range: DateRange): DateGrouping {
  const from = new Date(range.from)
  const to = new Date(range.to)
  const days = Math.ceil((to.getTime() - from.getTime()) / 86_400_000)
  if (days <= 13)  return 'day'
  if (days <= 90)  return 'week'
  return 'month'
}

function formatCustomLabel(from: string, to: string): string {
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }
  const f = new Date(from + 'T12:00:00').toLocaleDateString('en-US', opts)
  const t = new Date(to + 'T12:00:00').toLocaleDateString('en-US', opts)
  return `${f} – ${t}`
}
