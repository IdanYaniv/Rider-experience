import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, type TooltipProps } from 'recharts'
import { WidgetCard } from './WidgetCard'
import type { FeedbackCategory } from '@/data'

interface FeedbackDonutWidgetProps {
  title: string
  subtitle: string
  categories: FeedbackCategory[]
}

export function FeedbackDonutWidget({ title, subtitle, categories }: FeedbackDonutWidgetProps) {
  const total = categories.reduce((s, c) => s + c.count, 0)

  return (
    <WidgetCard title={title} subtitle={subtitle}>
      {/* Donut chart */}
      <div className="h-48 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categories}
              dataKey="count"
              nameKey="label"
              cx="50%"
              cy="50%"
              innerRadius="58%"
              outerRadius="80%"
              strokeWidth={0}
            >
              {categories.map(cat => (
                <Cell key={cat.id} fill={cat.color} />
              ))}
            </Pie>
            <Tooltip content={<DonutTooltip total={total} />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-xl font-bold text-text-primary">{total.toLocaleString()}</span>
          <span className="text-xs text-text-secondary">total</span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-sm divide-y divide-border">
        {categories.map(cat => (
          <div key={cat.id} className="flex items-center gap-sm py-xs">
            <span className="shrink-0 w-3 h-3 rounded-sm" style={{ background: cat.color }} aria-hidden="true" />
            <span className="flex-1 text-sm text-text-primary truncate">{cat.label}</span>
            <span className="text-sm font-medium text-text-primary">{cat.count.toLocaleString()}</span>
            <span className="text-xs text-text-secondary w-10 text-right">
              {Math.round(cat.count / total * 100)}%
            </span>
          </div>
        ))}
      </div>
    </WidgetCard>
  )
}

function DonutTooltip({ active, payload, total }: TooltipProps<number, string> & { total: number }) {
  if (!active || !payload?.length) return null
  const item = payload[0]
  return (
    <div className="bg-surface border border-border rounded-md shadow-dropdown px-sm py-xs text-xs">
      <p className="font-semibold text-text-primary mb-[2px]">{item.name}</p>
      <p className="text-text-secondary">
        {(item.value ?? 0).toLocaleString()} · {Math.round((item.value ?? 0) / total * 100)}%
      </p>
    </div>
  )
}
