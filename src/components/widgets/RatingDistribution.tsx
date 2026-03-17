import { useMemo, useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, type TooltipProps,
} from 'recharts'
import { useDateContext } from '@/context/DateContext'
import { getRatingDistribution } from '@/data'
import type { RatingPeriod } from '@/data'
import { WidgetCard } from './WidgetCard'

// ── Color tokens — Figma-confirmed Via DS values ───────────────────────────────
// star1 #DA3939  feedback.negative.medium
// star2 #F5771D  misc.orange.medium
// star3 #F9BF29  feedback.warning.medium
// star4 #2CBF8B  feedback.positive.semi-weak
// star5 #17A673  feedback.positive.medium
const STAR_COLORS = {
  star1: 'var(--color-rating-1)',
  star2: 'var(--color-rating-2)',
  star3: 'var(--color-rating-3)',
  star4: 'var(--color-rating-4)',
  star5: 'var(--color-rating-5)',
}

const STAR_LABELS = {
  star1: '1 Star', star2: '2 Stars', star3: '3 Stars', star4: '4 Stars', star5: '5 Stars',
}

// Figma spec: 1★ at top, 5★ at bottom → render star5 first (bottom), star1 last (top)
const STAR_RENDER_ORDER: StarKey[] = ['star5', 'star4', 'star3', 'star2', 'star1']
// Legend order: 5→1 (Figma left-to-right)
const STAR_LEGEND_ORDER: StarKey[] = ['star5', 'star4', 'star3', 'star2', 'star1']

type StarKey = keyof typeof STAR_COLORS

// ── Icons ──────────────────────────────────────────────────────────────────────

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <polygon
        points="10 2 12.5 7.5 18 8.3 14 12.1 15 17.5 10 14.8 5 17.5 6 12.1 2 8.3 7.5 7.5"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
      />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ── DS-styled checkbox (Via DS: 16×16, radius 4, brand blue when checked) ─────

function DSCheckbox({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <div style={{ position: 'relative', width: 16, height: 16, flexShrink: 0 }}>
      {/* Hidden native input — handles click from parent <label> + accessibility */}
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0,
          width: '100%',
          height: '100%',
          cursor: 'pointer',
          margin: 0,
        }}
      />
      {/* Custom visual — pointer-events:none so input stays clickable underneath */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 4,
          border: checked ? 'none' : '1.5px solid var(--color-border-strong)',
          background: checked ? 'var(--color-brand)' : 'var(--color-surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          transition: 'background 120ms ease, border-color 120ms ease',
        }}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
            <path
              d="M1 4l2.5 2.5L9 1"
              stroke="white"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  )
}

// ── Rating filter dropdown — multi-select checkboxes ──────────────────────────

const FILTER_OPTIONS = [
  { star: 5, label: '5 Stars', color: 'var(--color-rating-5)' },
  { star: 4, label: '4 Stars', color: 'var(--color-rating-4)' },
  { star: 3, label: '3 Stars', color: 'var(--color-rating-3)' },
  { star: 2, label: '2 Stars', color: 'var(--color-rating-2)' },
  { star: 1, label: '1 Star',  color: 'var(--color-rating-1)' },
]

function RatingFilterDropdown({
  selected,
  onChange,
}: {
  selected: number[]
  onChange: (stars: number[]) => void
}) {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ top: 0, right: 0 })
  const [hoveredStar, setHoveredStar] = useState<number | null>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    function onMouseDown(e: MouseEvent) {
      if (
        !triggerRef.current?.contains(e.target as Node) &&
        !dropdownRef.current?.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onMouseDown)
    return () => document.removeEventListener('mousedown', onMouseDown)
  }, [open])

  function handleToggle() {
    if (open) {
      setOpen(false)
      return
    }
    // Use fixed positioning to escape WidgetCard's overflow:hidden
    const rect = triggerRef.current?.getBoundingClientRect()
    if (rect) {
      setPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
    }
    setOpen(true)
  }

  function toggleStar(star: number) {
    const next = selected.includes(star)
      ? selected.filter(s => s !== star)
      : [...selected, star]
    // If all deselected → reset to empty (= "All ratings", no checkboxes checked)
    onChange(next.length === 0 ? [] : next)
  }

  const isAll = selected.length === 0
  const triggerLabel = isAll
    ? 'All ratings'
    : `${selected.length} rating${selected.length !== 1 ? 's' : ''}`

  return (
    <>
      <button
        ref={triggerRef}
        onClick={handleToggle}
        aria-expanded={open}
        aria-haspopup="listbox"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          height: 36,
          padding: '0 8px 0 12px',
          border: '1px solid var(--color-border-strong)',
          borderRadius: 8,
          background: open ? 'var(--color-surface-overlay)' : 'var(--color-surface)',
          color: 'var(--color-text-secondary)',
          fontSize: 14,
          fontWeight: 400,
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          transition: 'background 120ms ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-surface-overlay)' }}
        onMouseLeave={e => { if (!open) e.currentTarget.style.background = 'var(--color-surface)' }}
      >
        {triggerLabel}
        <ChevronDownIcon />
      </button>

      {open && createPortal(
        <div
          ref={dropdownRef}
          role="listbox"
          aria-multiselectable="true"
          style={{
            position: 'fixed',
            top: pos.top,
            right: pos.right,
            zIndex: 1000,
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 8,
            boxShadow: '0px 8px 12px rgba(21,22,26,0.15)',
            padding: '4px 0',
            minWidth: 160,
          }}
        >
          {FILTER_OPTIONS.map(({ star, label, color }) => {
            const checked = selected.includes(star)
            return (
              <label
                key={star}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '7px 12px',
                  cursor: 'pointer',
                  fontSize: 14,
                  color: 'var(--color-text-primary)',
                  background: hoveredStar === star ? 'var(--color-surface-overlay)' : 'transparent',
                  transition: 'background 120ms ease',
                }}
                onMouseEnter={() => setHoveredStar(star)}
                onMouseLeave={() => setHoveredStar(null)}
              >
                <DSCheckbox checked={checked} onChange={() => toggleStar(star)} />
                <span
                  style={{
                    display: 'inline-block',
                    width: 10,
                    height: 10,
                    borderRadius: 2,
                    background: color,
                    flexShrink: 0,
                  }}
                />
                {label}
              </label>
            )
          })}
        </div>,
        document.body,
      )}
    </>
  )
}

// ── Bar total label — white pill with shadow above each bar ───────────────────

function BarTotalLabel({ x, y, width, index, displayData }: {
  x?: number
  y?: number
  width?: number
  index?: number
  displayData: RatingPeriod[]
}) {
  if (x == null || y == null || width == null || index == null) return null
  const period = displayData[index]
  if (!period) return null
  // Sum only the visible (non-zeroed) bars
  const visibleTotal = period.star1 + period.star2 + period.star3 + period.star4 + period.star5
  if (visibleTotal === 0) return null

  const cx = x + width / 2
  const pillW = 54
  const pillH = 22
  const pillY = y - pillH - 4
  const labelText = visibleTotal.toLocaleString()

  return (
    <g>
      {/* White pill background with nav-panel shadow: 0 2px 4px rgba(21,22,26,0.15) */}
      <rect
        x={cx - pillW / 2}
        y={pillY}
        width={pillW}
        height={pillH}
        rx={11}
        fill="white"
        filter="url(#barPillShadow)"
      />
      {/* Total label — 13px Inter, text.default (#42474f) */}
      <text
        x={cx}
        y={pillY + 15}
        textAnchor="middle"
        fontSize={13}
        fontFamily="Inter, sans-serif"
        fill="#42474f"
      >
        {labelText}
      </text>
    </g>
  )
}

// ── Widget ─────────────────────────────────────────────────────────────────────

export function RatingDistributionWidget() {
  const { dateRange, grouping, preset } = useDateContext()
  // Default: empty = "All ratings" (no checkboxes checked); non-empty = specific filter
  const [selectedStars, setSelectedStars] = useState<number[]>([])

  const data = useMemo(() => {
    const full = getRatingDistribution(dateRange.from, dateRange.to, grouping)
    const days =
      Math.round(
        (new Date(dateRange.to).getTime() - new Date(dateRange.from).getTime()) / 86_400_000,
      ) + 1
    // Always slice daily data by actual day count (covers both presets and custom).
    // ratingByDay has 13 entries — '7d' slices to 7, custom 10-day slices to 10, etc.
    if (grouping === 'day') return full.slice(-Math.min(days, full.length))
    // For weekly, only slice on custom ranges (preset weeks use all available entries)
    if (preset === 'custom' && grouping === 'week') {
      return full.slice(-Math.min(Math.ceil(days / 7), full.length))
    }
    return full
  }, [dateRange.from, dateRange.to, grouping, preset])

  // Zero-out bars for deselected stars; empty selection = all shown (no filter)
  const displayData = useMemo(() => {
    if (selectedStars.length === 0) return data
    return data.map(period => ({
      ...period,
      star1: selectedStars.includes(1) ? period.star1 : 0,
      star2: selectedStars.includes(2) ? period.star2 : 0,
      star3: selectedStars.includes(3) ? period.star3 : 0,
      star4: selectedStars.includes(4) ? period.star4 : 0,
      star5: selectedStars.includes(5) ? period.star5 : 0,
    }))
  }, [data, selectedStars])

  // Compute clean Y-axis domain + ticks from actual displayed data max
  const yAxis = useMemo(() => {
    const dataMax = displayData.reduce(
      (m, d) => Math.max(m, d.star1 + d.star2 + d.star3 + d.star4 + d.star5), 0,
    )
    if (dataMax === 0) return { max: 10, ticks: [0] }
    const rawStep = dataMax / 5
    const mag = Math.pow(10, Math.floor(Math.log10(rawStep)))
    let step: number
    if      (rawStep <= mag)       step = mag
    else if (rawStep <= 2 * mag)   step = 2 * mag
    else if (rawStep <= 2.5 * mag) step = 2.5 * mag
    else if (rawStep <= 5 * mag)   step = 5 * mag
    else                           step = 10 * mag
    const max = Math.ceil(dataMax / step) * step
    const ticks: number[] = []
    for (let t = 0; t <= max; t += step) ticks.push(t)
    return { max, ticks }
  }, [displayData])

  // Title total always reflects the full period (not filtered)
  const total = data.reduce((s, d) => s + d.total, 0)

  return (
    <WidgetCard
      title={`Rating distribution (${total.toLocaleString()})`}
      subtitle="Distribution of submitted rider ratings"
      icon={<StarIcon />}
      className="lg:col-span-2"
      actions={
        <RatingFilterDropdown
          selected={selectedStars}
          onChange={setSelectedStars}
        />
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Chart — fills available space; top margin accommodates pill labels */}
        <div style={{ flex: 1, minHeight: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={displayData} margin={{ top: 40, right: 8, bottom: 0, left: -16 }}>
              {/* SVG filter for pill shadow: 0 2px 4px rgba(21,22,26,0.15) */}
              <defs>
                <filter id="barPillShadow" x="-20%" y="-50%" width="140%" height="200%">
                  <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#15161A" floodOpacity="0.15" />
                </filter>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 14, fontWeight: 600, fill: '#42474f' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#42474f' }}
                axisLine={false}
                tickLine={false}
                domain={[0, yAxis.max]}
                ticks={yAxis.ticks}
                tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(1).replace(/\.0$/, '')}k` : String(v)}
              />
              <Tooltip content={<RatingTooltip />} cursor={{ fill: 'var(--color-surface-overlay)' }} />

              {/* Bars: star5 at bottom → star1 at top (Figma spec) */}
              {STAR_RENDER_ORDER.map(key => {
                const isTop = key === 'star1'
                return (
                  <Bar
                    key={key}
                    dataKey={key}
                    name={STAR_LABELS[key]}
                    stackId="ratings"
                    fill={STAR_COLORS[key]}
                    radius={isTop ? [4, 4, 0, 0] : undefined}
                    label={isTop
                      ? (props: Record<string, unknown>) =>
                          <BarTotalLabel {...props as Parameters<typeof BarTotalLabel>[0]} displayData={displayData} />
                      : undefined
                    }
                  />
                )
              })}
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend — 5→1 order, text.weak (#6c7380) per Figma, 4px swatch radius */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          paddingTop: 8,
          flexShrink: 0,
        }}>
          {STAR_LEGEND_ORDER.map(key => (
            <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {/* 12×12 rounded square — Figma spec: size-[12px] rounded-[4px] */}
              <span style={{
                display: 'inline-block',
                width: 12,
                height: 12,
                borderRadius: 4,
                background: STAR_COLORS[key],
                flexShrink: 0,
              }} />
              {/* Caption/Regular 12px, lineHeight 16px, text.weak = --color-text-disabled */}
              <span style={{ fontSize: 12, lineHeight: '16px', color: 'var(--color-text-disabled)' }}>
                {STAR_LABELS[key]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </WidgetCard>
  )
}

// ── Tooltip — matches Figma 6311:17615 ────────────────────────────────────────
// Layout: header (date left | "Rides: N" right), then legend rows (swatch + label | count)
// Shadow: 0px 5px 10px rgba(21,22,26,0.15) · padding: 8px 12px · gap: 10px

function RatingTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null
  const total = payload.reduce((s, p) => s + (p.value ?? 0), 0)

  // Derive "Mon, Mar 9" label from the period's ISO date
  const period = payload[0]?.payload as RatingPeriod | undefined
  const dateLabel = period?.date
    ? new Date(period.date + 'T12:00:00').toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric',
      })
    : ''

  // Render 5→1 order (reversed payload is 1→5, so reverse again)
  const rows = [...payload].reverse()

  return (
    <div style={{
      background: 'var(--color-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 8,
      boxShadow: '0px 5px 10px rgba(21,22,26,0.15)',
      padding: '8px 12px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      minWidth: 200,
    }}>
      {/* Header row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 8,
        paddingBottom: 8,
        gap: 16,
      }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--color-text-primary)', whiteSpace: 'nowrap' }}>
          {dateLabel}
        </span>
        <span style={{ fontSize: 12, color: 'var(--color-text-primary)', whiteSpace: 'nowrap' }}>
          <span style={{ fontWeight: 400 }}>Rides: </span>
          <span style={{ fontWeight: 600 }}>{total.toLocaleString()}</span>
        </span>
      </div>

      {/* Legend rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 4, paddingBottom: 4 }}>
        {rows.map(p => {
          if (!p.value) return null
          return (
            <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {/* 12×12 swatch, radius 4 — matches Figma legend dot */}
                <span style={{
                  display: 'inline-block',
                  width: 12,
                  height: 12,
                  borderRadius: 4,
                  background: p.fill,
                  flexShrink: 0,
                }} />
                <span style={{ fontSize: 12, lineHeight: '16px', color: 'var(--color-text-secondary)' }}>
                  {p.name}
                </span>
              </div>
              <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                {(p.value).toLocaleString()}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── CSV Export (re-exported for use by other widgets) ─────────────────────────

export function downloadCsv(csv: string, filename: string) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function exportToCsv(data: RatingPeriod[]) {
  const header = 'Period,Total,5★,4★,3★,2★,1★'
  const rows = data.map(r =>
    `${r.label},${r.total},${r.star5},${r.star4},${r.star3},${r.star2},${r.star1}`
  )
  downloadCsv([header, ...rows].join('\n'), 'rating-distribution.csv')
}

// Suppress unused warning — available for future export button
void exportToCsv
