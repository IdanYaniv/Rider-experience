// Filter bar — matches Figma node 6301:9218 (VIA-Analytics-Work-File)
// VOC design system: Search, Toggle group, Add filter, Settings, Export
// Tokens: --radius-md (8px), --spacing-*, stroke.weak, text.extraWeak, action.tertiary.strong

import { useEffect, useRef, useState, useMemo } from 'react'
import { useDateContext } from '@/context/DateContext'
import { useSearchContext } from '@/context/SearchContext'
import type { DatePreset } from '@/data'
import { getSearchSuggestions } from '@/data'
import { ViaSearch } from '@/components/inputs/ViaSearch'
import {
  DateTimeIcon,
} from '@/components/icons/VocIcons'
import { ViaDateRangePicker } from '@/components/inputs/ViaDateRangePicker'

// ── Last Updated ──────────────────────────────────────────────────────────────

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M8 5v3.5l2 1.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LastUpdated() {
  const [label] = useState(() => {
    const d = new Date(Date.now() - 2 * 60 * 60 * 1000)
    const month = d.toLocaleString('en-US', { month: 'short' })
    const day   = d.getDate()
    let hours   = d.getHours()
    const ampm  = hours >= 12 ? 'pm' : 'am'
    hours = hours % 12 || 12
    const mins  = String(d.getMinutes()).padStart(2, '0')
    return `${month} ${day}, ${hours}:${mins}${ampm}`
  })

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--color-text-secondary)', fontSize: 13 }}>
      <ClockIcon />
      <span>Last updated: <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{label}</span></span>
    </div>
  )
}

interface FilterBarProps {
  onExport?: () => void
}

// Figma: 7D, 1M, 3M, 6M — Toggle button group
const TIME_PILLS: { label: string; preset: DatePreset }[] = [
  { label: '7D', preset: '7d' },
  { label: '1M', preset: '30d' },
  { label: '3M', preset: '3m' },
  { label: '6M', preset: '6m' },
]

const CONTROL_HEIGHT = 36
const SEARCH_WIDTH = 260
const GAP = 8
const RADIUS = 8


// ── FilterBar ─────────────────────────────────────────────────────────────────

export function FilterBar(_props: FilterBarProps) {
  const { preset, setPreset, dateRange, setCustomRange, label } = useDateContext()
  const { searchQuery, setSearchQuery } = useSearchContext()
  const [customPickerOpen, setCustomPickerOpen] = useState(false)
  const [isSticky, setIsSticky] = useState(false)
  const suggestions = useMemo(() => getSearchSuggestions(), [])
  const customButtonRef = useRef<HTMLButtonElement>(null)

  const sentinelRef = useRef<HTMLDivElement>(null)

  // Sticky detection via sentinel — no padding change, no jump
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { threshold: 1, rootMargin: '-56px 0px 0px 0px' },
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])


  return (
    <>
      {/* Page title */}
      <div style={{ padding: '20px 24px 16px' }}>
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            lineHeight: '28px',
          }}
        >
          Rider Experience
        </h1>
      </div>

      {/* Sentinel — sits at the natural position of the control bar */}
      <div ref={sentinelRef} style={{ height: 0 }} />

      {/* Control bar — sticky; background only appears after scrolling past sentinel */}
      <div
        style={{
          position: 'sticky',
          top: 56,
          zIndex: 9,
          padding: '10px 24px',
          background: isSticky ? 'var(--color-surface)' : 'transparent',
          borderBottom: isSticky ? '1px solid var(--color-border)' : '1px solid transparent',
          transition: 'background 150ms ease, border-color 150ms ease',
        }}
      >
        <div className="flex items-center justify-between" style={{ gap: GAP, width: '100%' }}>

          {/* Left: Search | Divider | Toggle group | Divider | Add filter */}
          <div className="flex items-center" style={{ gap: GAP }}>

            <ViaSearch
              placeholder="Search by rider or driver name"
              value={searchQuery}
              onChange={setSearchQuery}
              onSelectSuggestion={setSearchQuery}
              suggestions={suggestions}
              width={SEARCH_WIDTH}
              dataTestId="filter-bar-search"
              ariaLabel="Search by rider or driver name"
            />

            <div style={{ width: 1, height: 28, background: 'var(--color-border)', flexShrink: 0 }} />

            {/* Toggle button group — Custom + 7D | 1M | 3M | 6M */}
            <div
              className="flex items-center"
              style={{
                height: CONTROL_HEIGHT,
                border: '1px solid var(--color-border)',
                borderRadius: RADIUS,
                overflow: 'hidden',
              }}
            >
              {/* Custom — date-time icon (exact Figma ui/date-and-time_24) */}
              <div className="relative">
                <button
                  ref={customButtonRef}
                  onClick={() => setCustomPickerOpen(o => !o)}
                  aria-pressed={preset === 'custom'}
                  aria-label={preset === 'custom' ? `Custom range: ${label}` : 'Select custom date range'}
                  style={{
                    height: CONTROL_HEIGHT,
                    padding: '0 16px',
                    border: 'none',
                    borderRight: '1px solid var(--color-border)',
                    background: preset === 'custom' ? 'var(--color-brand-subtle)' : 'transparent',
                    color: preset === 'custom' ? 'var(--color-brand)' : 'var(--color-text-secondary)',
                    fontSize: 14,
                    fontWeight: preset === 'custom' ? 600 : 400,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'background 120ms ease',
                  }}
                  onMouseEnter={e => {
                    if (preset !== 'custom') e.currentTarget.style.background = 'var(--color-surface-overlay)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = preset === 'custom' ? 'var(--color-brand-subtle)' : 'transparent'
                  }}
                >
                  <DateTimeIcon style={{ width: 20, height: 20 }} />
                  {preset === 'custom' ? label : 'Custom'}
                </button>
                {customPickerOpen && (
                  <ViaDateRangePicker
                    from={dateRange.from}
                    to={dateRange.to}
                    anchorRef={customButtonRef}
                    onApply={(from, to) => {
                      setCustomRange(from, to)
                      setCustomPickerOpen(false)
                    }}
                    onCancel={() => setCustomPickerOpen(false)}
                  />
                )}
              </div>

              {/* Time pills */}
              {TIME_PILLS.map(({ label: pillLabel, preset: p }, i) => {
                const isActive = preset === p
                const isLast = i === TIME_PILLS.length - 1
                return (
                  <button
                    key={pillLabel}
                    onClick={() => setPreset(p)}
                    style={{
                      height: CONTROL_HEIGHT,
                      padding: '0 16px',
                      border: 'none',
                      borderLeft: '1px solid var(--color-border)',
                      borderTopRightRadius: isLast ? RADIUS : 0,
                      borderBottomRightRadius: isLast ? RADIUS : 0,
                      background: isActive ? 'var(--color-brand-subtle)' : 'transparent',
                      color: isActive ? 'var(--color-brand)' : 'var(--color-text-secondary)',
                      fontSize: 14,
                      fontWeight: isActive ? 600 : 400,
                      cursor: 'pointer',
                      transition: 'background 120ms ease',
                    }}
                    onMouseEnter={e => {
                      if (!isActive) e.currentTarget.style.background = 'var(--color-surface-overlay)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = isActive ? 'var(--color-brand-subtle)' : 'transparent'
                    }}
                  >
                    {pillLabel}
                  </button>
                )
              })}
            </div>

          </div>

          {/* Right: Last Updated */}
          <LastUpdated />
        </div>
      </div>
    </>
  )
}
