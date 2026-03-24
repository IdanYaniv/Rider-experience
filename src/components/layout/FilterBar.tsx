// Filter bar — matches Figma node 6301:9218 (VIA-Analytics-Work-File)
// VOC design system: Search, Toggle group, Add filter, Settings, Export
// Tokens: --radius-md (8px), --spacing-*, stroke.weak, text.extraWeak, action.tertiary.strong

import { useEffect, useRef, useState } from 'react'
import { useDateContext } from '@/context/DateContext'
import type { DatePreset } from '@/data'
import { ViaSearch } from '@/components/inputs/ViaSearch'
import {
  DateTimeIcon,
  AddIcon,
  ConfigurationsIcon,
  DownloadIcon,
  DriversIcon,
  RidesIcon,
  MapsIcon,
} from '@/components/icons/VocIcons'
import { ViaDateRangePicker } from '@/components/inputs/ViaDateRangePicker'

interface FilterBarProps {
  onExport: () => void
}

// Figma: 7D, 1M, 3M, 6M — Toggle button group
const TIME_PILLS: { label: string; preset: DatePreset }[] = [
  { label: 'Recent 7D', preset: '7d' },
  { label: '1M', preset: '30d' },
  { label: '3M', preset: '3m' },
  { label: '6M', preset: '6m' },
]

const CONTROL_HEIGHT = 36
const SEARCH_WIDTH = 260
const GAP = 8
const RADIUS = 8

// ── Filter dropdown ───────────────────────────────────────────────────────────

// Star icon — stroke style, matches DS icon weight
function StarFilterIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 1.5l1.84 3.73 4.11.6-2.98 2.9.7 4.1L8 10.77l-3.67 1.93.7-4.1L2.05 5.83l4.11-.6L8 1.5z" />
    </svg>
  )
}

const FILTER_OPTIONS: { id: string; label: string; Icon: React.FC }[] = [
  { id: 'rating', label: 'Star rating', Icon: StarFilterIcon },
  { id: 'driver', label: 'Driver',      Icon: () => <DriversIcon width={16} height={16} /> },
  { id: 'trip',   label: 'Trip type',   Icon: () => <RidesIcon width={16} height={16} /> },
  { id: 'region', label: 'Region',      Icon: () => <MapsIcon width={16} height={16} /> },
]

function FilterDropdown({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 'calc(100% + 4px)',
        left: 0,
        zIndex: 20,
        width: 200,
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: RADIUS,
        boxShadow: '0px 8px 12px rgba(21,22,26,0.15)',
        overflow: 'hidden',
        padding: '4px 0',
      }}
    >
      {FILTER_OPTIONS.map(({ id, label, Icon }) => (
        <button
          key={id}
          onClick={() => onSelect(id)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '7px 12px',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            fontSize: 14,
            color: 'var(--color-text-primary)',
            textAlign: 'left',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-surface-overlay)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
        >
          <span style={{ color: 'var(--color-text-secondary)', display: 'flex', flexShrink: 0 }}>
            <Icon />
          </span>
          {label}
        </button>
      ))}
    </div>
  )
}

// ── FilterBar ─────────────────────────────────────────────────────────────────

export function FilterBar({ onExport }: FilterBarProps) {
  const { preset, setPreset, dateRange, setCustomRange, label } = useDateContext()
  const [customPickerOpen, setCustomPickerOpen] = useState(false)
  const [filterOpen, setFilterOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [isSticky, setIsSticky] = useState(false)
  const customButtonRef = useRef<HTMLButtonElement>(null)
  const filterWrapperRef = useRef<HTMLDivElement>(null)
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

  // Close filter dropdown on outside click
  useEffect(() => {
    if (!filterOpen) return
    function handleMouseDown(e: MouseEvent) {
      if (!filterWrapperRef.current?.contains(e.target as Node)) {
        setFilterOpen(false)
      }
    }
    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [filterOpen])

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
          Rider experience dashboard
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
              placeholder="Search rider or driver"
              value={searchValue}
              onChange={setSearchValue}
              width={SEARCH_WIDTH}
              dataTestId="filter-bar-search"
              ariaLabel="Search rider or driver"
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

            <div style={{ width: 1, height: 28, background: 'var(--color-border)', flexShrink: 0 }} />

            {/* Add filter — secondary ghost with dropdown */}
            <div ref={filterWrapperRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setFilterOpen(o => !o)}
                aria-expanded={filterOpen}
                aria-haspopup="listbox"
                style={{
                  height: CONTROL_HEIGHT,
                  padding: '0 12px',
                  border: 'none',
                  background: filterOpen ? 'var(--color-surface-overlay)' : 'transparent',
                  color: 'var(--color-text-secondary)',
                  fontSize: 14,
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                  cursor: 'pointer',
                  borderRadius: RADIUS,
                  transition: 'background 120ms ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-surface-overlay)' }}
                onMouseLeave={e => { if (!filterOpen) e.currentTarget.style.background = 'transparent' }}
              >
                <AddIcon style={{ width: 20, height: 20 }} />
                Add filter
              </button>

              {filterOpen && (
                <FilterDropdown onSelect={() => setFilterOpen(false)} />
              )}
            </div>
          </div>

          {/* Right: Settings | Export */}
          <div className="flex items-center" style={{ gap: GAP }}>

            {/* Settings — secondary ghost: no border, transparent bg, hover only */}
            <button
              aria-label="Settings"
              style={{
                width: CONTROL_HEIGHT,
                height: CONTROL_HEIGHT,
                border: 'none',
                borderRadius: RADIUS,
                background: 'transparent',
                color: 'var(--color-text-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background 120ms ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-surface-overlay)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
            >
              <ConfigurationsIcon style={{ width: 20, height: 20 }} />
            </button>

            {/* Export — primary filled */}
            <button
              onClick={onExport}
              style={{
                height: CONTROL_HEIGHT,
                padding: '0 16px',
                border: 'none',
                borderRadius: RADIUS,
                background: 'var(--color-brand)',
                color: 'var(--color-on-brand)',
                fontSize: 14,
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
                transition: 'opacity 120ms ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.88' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
            >
              <DownloadIcon style={{ width: 20, height: 20 }} />
              Export
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
