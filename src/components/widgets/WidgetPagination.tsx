/** Shared pagination for list widgets — mirrors TopDrivers pagination style. */
export function WidgetPagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}) {
  if (totalPages <= 1) return null

  const pages: (number | '...')[] = []
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else {
    pages.push(1)
    if (page > 3) pages.push('...')
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i)
    if (page < totalPages - 2) pages.push('...')
    pages.push(totalPages)
  }

  return (
    <div className="flex items-center justify-center gap-1" style={{ paddingTop: 12, borderTop: '1px solid var(--color-border)', marginTop: 8, flexShrink: 0 }}>
      <PaginationIconButton direction="prev" disabled={page <= 1} onClick={() => onPageChange(page - 1)} />
      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} style={{ width: 28, textAlign: 'center', fontSize: 12, color: 'var(--color-text-disabled)' }}>...</span>
        ) : (
          <button key={p} onClick={() => onPageChange(p)} style={{ width: 28, height: 28, borderRadius: 6, border: p === page ? '1px solid var(--color-brand)' : '1px solid transparent', background: p === page ? 'var(--color-brand-subtle)' : 'transparent', color: p === page ? 'var(--color-brand)' : 'var(--color-text-secondary)', fontSize: 12, fontWeight: p === page ? 600 : 400, cursor: 'pointer' }}>{p}</button>
        )
      )}
      <PaginationIconButton direction="next" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} />
    </div>
  )
}

function PaginationIconButton({ direction, disabled, onClick }: { direction: 'prev' | 'next'; disabled: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-label={direction === 'prev' ? 'Previous page' : 'Next page'} style={{ width: 28, height: 28, borderRadius: 6, border: '1px solid transparent', background: 'transparent', color: disabled ? 'var(--color-text-disabled)' : 'var(--color-text-secondary)', cursor: disabled ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {direction === 'prev'
        ? <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        : <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      }
    </button>
  )
}
