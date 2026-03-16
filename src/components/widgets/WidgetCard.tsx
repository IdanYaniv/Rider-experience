import type { ReactNode } from 'react'

interface WidgetCardProps {
  title: string
  subtitle?: string
  actions?: ReactNode
  children: ReactNode
  className?: string
}

// Shared widget shell — Via DS: will use Card component once DS is installed
export function WidgetCard({ title, subtitle, actions, children, className = '' }: WidgetCardProps) {
  return (
    <div className={`bg-surface border border-border rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow ${className}`}>
      {/* Header */}
      <div className="flex items-center gap-sm px-lg py-md border-b border-border">
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-text-primary truncate">{title}</h3>
          {subtitle && <p className="text-xs text-text-secondary mt-[2px]">{subtitle}</p>}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>

      {/* Body */}
      <div className="px-lg py-md">{children}</div>
    </div>
  )
}
