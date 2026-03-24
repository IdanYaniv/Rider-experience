// ViaDateRangePicker — calendar range + Apply/Cancel, matches ViaDatePresetPicker right side
// https://clex.pages.ridewithvia.dev/vocx/via-react-design-system/latest/?path=/story/components-inputs-viadatepresetpicker--default-today
// No preset list — only calendar range + actions below
// Renders via portal to escape overflow:hidden on parent

import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'

interface ViaDateRangePickerProps {
  /** Initial from date (ISO string) */
  from?: string
  /** Initial to date (ISO string) */
  to?: string
  /** Called when Apply is clicked with (from, to) ISO strings */
  onApply: (from: string, to: string) => void
  /** Called when Cancel is clicked or outside click */
  onCancel: () => void
  /** Anchor element for positioning (e.g. the Custom button) */
  anchorRef?: React.RefObject<HTMLElement | null>
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

function formatISO(d: Date): string {
  return d.toISOString().slice(0, 10)
}

function parseDate(iso: string): Date {
  return new Date(iso + 'T12:00:00')
}

export function ViaDateRangePicker({ from, to, onApply, onCancel, anchorRef }: ViaDateRangePickerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const today = new Date('2026-03-16') // mock today for demo

  const [fromDate, setFromDate] = useState<string>(() => from ?? formatISO(today))
  const [toDate, setToDate] = useState<string>(() => to ?? formatISO(today))
  const [viewMonth, setViewMonth] = useState(() => {
    const d = from ? parseDate(from) : today
    return new Date(d.getFullYear(), d.getMonth(), 1)
  })

  // Position relative to anchor when mounted
  useEffect(() => {
    if (anchorRef?.current) {
      const rect = anchorRef.current.getBoundingClientRect()
      setPosition({
        top: rect.bottom + 4,
        left: rect.left,
      })
    }
  }, [anchorRef])

  useEffect(() => {
    function handler(e: MouseEvent) {
      const target = e.target as Node
      if (ref.current && !ref.current.contains(target) && anchorRef?.current && !anchorRef.current.contains(target)) {
        onCancel()
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [onCancel, anchorRef])

  const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate()
  const firstDay = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1).getDay()
  const days: (number | null)[] = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let d = 1; d <= daysInMonth; d++) days.push(d)

  const fromStr = fromDate
  const toStr = toDate

  function handleDayClick(day: number) {
    const d = formatISO(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), day))
    if (!fromDate || (fromDate && toDate && fromDate !== toDate)) {
      setFromDate(d)
      setToDate(d)
    } else if (d < fromDate) {
      setFromDate(d)
      setToDate(fromDate)
    } else {
      setToDate(d)
    }
  }

  function handleApply() {
    const f = fromDate <= toDate ? fromDate : toDate
    const t = fromDate <= toDate ? toDate : fromDate
    onApply(f, t)
  }

  function prevMonth() {
    setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))
  }

  function nextMonth() {
    setViewMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))
  }

  function isInRange(day: number): boolean {
    const d = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), day)
    const dStr = formatISO(d)
    const [lo, hi] = fromStr <= toStr ? [fromStr, toStr] : [toStr, fromStr]
    return dStr >= lo && dStr <= hi
  }

  function isStartOrEnd(day: number): boolean {
    const d = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), day)
    const dStr = formatISO(d)
    return dStr === fromStr || dStr === toStr
  }

  const monthLabel = viewMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const pickerContent = (
    <div
      ref={ref}
      role="dialog"
      aria-label="Select date range"
      style={{
        position: anchorRef ? 'fixed' : 'absolute',
        top: anchorRef ? position.top : '100%',
        left: anchorRef ? position.left : 0,
        marginTop: anchorRef ? 0 : 4,
        zIndex: 9999,
        minWidth: 280,
        padding: 16,
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 8,
        boxShadow: 'var(--shadow-dropdown)',
      }}
    >
      {/* Month header */}
      <div
        className="flex items-center justify-between"
        style={{ marginBottom: 12 }}
      >
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Previous month"
          style={{
            width: 32,
            height: 32,
            border: 'none',
            borderRadius: 4,
            background: 'transparent',
            cursor: 'pointer',
            color: 'var(--color-text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)' }}>
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Next month"
          style={{
            width: 32,
            height: 32,
            border: 'none',
            borderRadius: 4,
            background: 'transparent',
            cursor: 'pointer',
            color: 'var(--color-text-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7" style={{ gap: 4, marginBottom: 8 }}>
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--color-text-disabled)',
              textAlign: 'center',
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7" style={{ gap: 4 }}>
        {days.map((day, i) => {
          if (day === null) {
            return <div key={`empty-${i}`} style={{ width: 32, height: 32 }} />
          }
          const inRange = isInRange(day)
          const isStartOrEndDay = isStartOrEnd(day)
          const d = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), day)
          const isToday = formatISO(d) === formatISO(today)

          return (
            <button
              key={day}
              type="button"
              onClick={() => handleDayClick(day)}
              style={{
                width: 32,
                height: 32,
                border: isToday && !isStartOrEndDay ? '1px solid var(--color-brand)' : 'none',
                borderRadius: 4,
                background: isStartOrEndDay
                  ? 'var(--color-brand)'
                  : inRange
                    ? 'var(--color-brand-subtle)'
                    : 'transparent',
                color: isStartOrEndDay
                  ? 'var(--color-on-brand)'
                  : inRange
                    ? 'var(--color-brand)'
                    : 'var(--color-text-primary)',
                fontSize: 13,
                fontWeight: isStartOrEndDay ? 600 : 400,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {day}
            </button>
          )
        })}
      </div>

      {/* Actions below */}
      <div
        className="flex justify-end gap-2"
        style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid var(--color-border)' }}
      >
        <button
          type="button"
          onClick={onCancel}
          style={{
            height: 36,
            padding: '0 16px',
            border: '1px solid var(--color-border)',
            borderRadius: 8,
            background: 'var(--color-surface)',
            color: 'var(--color-text-secondary)',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleApply}
          style={{
            height: 36,
            padding: '0 16px',
            border: 'none',
            borderRadius: 8,
            background: 'var(--color-brand)',
            color: 'var(--color-on-brand)',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Apply
        </button>
      </div>
    </div>
  )

  return anchorRef
    ? createPortal(pickerContent, document.body)
    : pickerContent
}
