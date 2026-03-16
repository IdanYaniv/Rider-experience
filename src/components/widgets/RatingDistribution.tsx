import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  Legend, ResponsiveContainer, type TooltipProps,
} from 'recharts'
import { useDateContext } from '@/context/DateContext'
import { getRatingDistribution } from '@/data'
import type { RatingPeriod } from '@/data'
import { WidgetCard } from './WidgetCard'

// Via DS color tokens for the rating scale
const STAR_COLORS = {
  star1: 'var(--color-rating-1)',
  star2: 'var(--color-rating-2)',
  star3: 'var(--color-rating-3)',
  star4: 'var(--color-rating-4)',
  star5: 'var(--color-rating-5)',
}

const STAR_LABELS = {
  star1: '1★', star2: '2★', star3: '3★', star4: '4★', star5: '5★',
}

type StarKey = keyof typeof STAR_COLORS

export function RatingDistributionWidget() {
  const { grouping } = useDateContext()
  const [activeStars, setActiveStars] = useState<Set<StarKey>>(
    new Set(['star1', 'star2', 'star3', 'star4', 'star5'])
  )

  const data = getRatingDistribution(grouping)

  function toggleStar(key: StarKey) {
    setActiveStars(prev => {
      const next = new Set(prev)
      if (next.has(key)) {
        if (next.size > 1) next.delete(key) // keep at least one active
      } else {
        next.add(key)
      }
      return next
    })
  }

  function handleExport() {
    exportToCsv(data)
  }

  return (
    <WidgetCard
      title="Rating distribution"
      className="col-span-2"
      actions={
        <div className="flex items-center gap-sm">
          {/* Star filter toggles */}
          <div className="flex items-center gap-xs">
            {(Object.keys(STAR_COLORS) as StarKey[]).map(key => (
              <button
                key={key}
                onClick={() => toggleStar(key)}
                title={`Toggle ${STAR_LABELS[key]}`}
                className={[
                  'px-xs py-[2px] rounded text-xs font-medium border transition-colors',
                  activeStars.has(key)
                    ? 'text-white border-transparent'
                    : 'bg-surface border-border text-text-secondary',
                ].join(' ')}
                style={activeStars.has(key) ? { background: STAR_COLORS[key], borderColor: STAR_COLORS[key] } : {}}
              >
                {STAR_LABELS[key]}
              </button>
            ))}
          </div>
          <button
            onClick={handleExport}
            className="text-xs font-medium text-text-secondary hover:text-text-primary border border-border rounded px-xs py-[2px] hover:bg-surface-overlay transition-colors"
          >
            Export CSV
          </button>
        </div>
      }
    >
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: 'var(--color-text-secondary)' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)}
            />
            <Tooltip content={<RatingTooltip />} cursor={{ fill: 'var(--color-surface-overlay)' }} />
            <Legend content={<RatingLegend activeStars={activeStars} onToggle={toggleStar} />} />
            {(Object.keys(STAR_COLORS) as StarKey[]).map(key => (
              activeStars.has(key) && (
                <Bar
                  key={key}
                  dataKey={key}
                  name={STAR_LABELS[key]}
                  stackId="ratings"
                  fill={STAR_COLORS[key]}
                  radius={key === 'star5' ? [4, 4, 0, 0] : [0, 0, 0, 0]}
                />
              )
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </WidgetCard>
  )
}

// ── Tooltip ───────────────────────────────────────────────────────────────────

function RatingTooltip({ active, payload, label }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null
  const total = payload.reduce((s, p) => s + (p.value ?? 0), 0)
  return (
    <div className="bg-surface border border-border rounded-md shadow-dropdown px-sm py-xs text-xs">
      <p className="font-semibold text-text-primary mb-xs">{label} · {total.toLocaleString()} rides</p>
      {[...payload].reverse().map(p => (
        <div key={p.dataKey} className="flex items-center justify-between gap-md">
          <span className="flex items-center gap-xs">
            <span className="inline-block w-2 h-2 rounded-sm" style={{ background: p.fill }} />
            <span className="text-text-secondary">{p.name}</span>
          </span>
          <span className="font-medium text-text-primary">{(p.value ?? 0).toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

// ── Legend ────────────────────────────────────────────────────────────────────

function RatingLegend({ activeStars, onToggle }: { activeStars: Set<StarKey>; onToggle: (k: StarKey) => void }) {
  return (
    <div className="flex items-center justify-center gap-md pt-xs">
      {(Object.keys(STAR_COLORS) as StarKey[]).reverse().map(key => (
        <button
          key={key}
          onClick={() => onToggle(key)}
          className={`flex items-center gap-xs text-xs transition-opacity ${activeStars.has(key) ? 'opacity-100' : 'opacity-40'}`}
        >
          <span className="inline-block w-3 h-3 rounded-sm" style={{ background: STAR_COLORS[key] }} />
          <span className="text-text-secondary">{STAR_LABELS[key]}</span>
        </button>
      ))}
    </div>
  )
}

// ── CSV Export ────────────────────────────────────────────────────────────────

function exportToCsv(data: RatingPeriod[]) {
  const header = 'Period,Total,5★,4★,3★,2★,1★'
  const rows = data.map(r =>
    `${r.label},${r.total},${r.star5},${r.star4},${r.star3},${r.star2},${r.star1}`
  )
  const csv = [header, ...rows].join('\n')
  downloadCsv(csv, 'rating-distribution.csv')
}

export function downloadCsv(csv: string, filename: string) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
