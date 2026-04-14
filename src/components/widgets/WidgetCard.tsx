import type { CSSProperties, ReactNode } from 'react'

// Renders title text with the parenthesised count in regular weight
// e.g. "Rider reviews (65)" → "Rider reviews" bold + " (65)" regular
function TitleWithCount({ title }: { title: string }) {
  const match = title.match(/^(.*?)(\s*\([\d,]+\))(.*)$/)
  if (!match) return <>{title}</>
  return (
    <>
      {match[1]}
      <span style={{ fontWeight: 400 }}>{match[2]}</span>
      {match[3]}
    </>
  )
}

interface WidgetCardProps {
  title: string
  subtitle?: string
  icon?: ReactNode
  actions?: ReactNode
  children: ReactNode
  className?: string
  bodyStyle?: CSSProperties
}

// Shared widget shell — matches Via DS Card pattern from Figma
// Header: 44px icon square + title/subtitle + actions slot
// Header + divider fixed; only body scrolls — content stays below divider, no white overlap
// Via DS: will use ViaCard once via-react-design-system is installed
export function WidgetCard({ title, subtitle, icon, actions, children, className = '', bodyStyle }: WidgetCardProps) {
  return (
    <div
      className={`flex flex-col ${className}`}
      style={{
        height: '100%',
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 12,
        overflow: 'hidden',
      }}
    >
      {/* Header — fixed, no scroll */}
      <div
        className="flex items-center shrink-0"
        style={{
          padding: '16px 16px 0 16px',
          gap: 16,
        }}
      >
        {/* Icon square */}
        {icon && (
          <div
            className="shrink-0 flex items-center justify-center"
            style={{
              width: 44,
              height: 44,
              background: 'var(--color-surface-overlay)',
              borderRadius: 8,
              color: 'var(--color-text-secondary)',
            }}
          >
            {icon}
          </div>
        )}

        {/* Title + subtitle */}
        <div className="flex-1 min-w-0">
          <h3
            className="truncate"
            style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: '20px' }}
          >
            <TitleWithCount title={title} />
          </h3>
          {subtitle && (
            <p style={{ fontSize: 14, fontWeight: 400, color: 'var(--color-text-secondary)', lineHeight: '20px', marginTop: 2 }}>
              {subtitle}
            </p>
          )}
        </div>

        {/* Actions */}
        {actions && <div className="shrink-0">{actions}</div>}
      </div>

      {/* Divider — fixed, content scrolls only below this line */}
      <div style={{ height: 1, background: 'var(--color-border)', margin: '16px 0 0 0', flexShrink: 0 }} />

      {/* Body — only scroll container; content scrolls below divider, never behind header */}
      <div style={{ padding: 16, flex: 1, minHeight: 0, overflowX: 'hidden', overflowY: 'auto', ...bodyStyle }}>{children}</div>
    </div>
  )
}
