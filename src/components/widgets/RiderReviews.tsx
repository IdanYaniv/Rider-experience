import { useState, useMemo } from 'react'
import { useDateContext } from '@/context/DateContext'
import { filterReviews, requiresInvestigation } from '@/data'
import type { Review, StarRating } from '@/data'
import { WidgetCard } from './WidgetCard'
import { downloadCsv } from './RatingDistribution'

const PAGE_SIZE = 4

export function RiderReviewsWidget() {
  const { dateRange } = useDateContext()
  const [page, setPage] = useState(1)

  const reviews = useMemo(
    () => filterReviews(dateRange.from, dateRange.to),
    [dateRange.from, dateRange.to],
  )

  const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE))
  const safeePage = Math.min(page, totalPages)
  const pageReviews = reviews.slice((safeePage - 1) * PAGE_SIZE, safeePage * PAGE_SIZE)

  function handleExport() {
    const header = 'Date,Rating,Text,Driver,Email'
    const rows = reviews.map(r =>
      `${r.date},${r.rating},"${r.text.replace(/"/g, '""')}",${r.driverName ?? ''},"${r.riderEmail}"`
    )
    downloadCsv([header, ...rows].join('\n'), 'rider-reviews.csv')
  }

  return (
    <WidgetCard
      title="Rider reviews"
      subtitle={`${reviews.length} reviews in period`}
      className="col-span-2"
      actions={
        <div className="flex items-center gap-sm">
          <SortDropdown />
          <button
            onClick={handleExport}
            className="text-xs font-medium text-text-secondary hover:text-text-primary border border-border rounded px-xs py-[2px] hover:bg-surface-overlay transition-colors"
          >
            Export CSV
          </button>
        </div>
      }
    >
      <div className="space-y-sm">
        {pageReviews.length === 0 ? (
          <EmptyReviews />
        ) : (
          pageReviews.map(r => <ReviewCard key={r.id} review={r} />)
        )}
      </div>

      {reviews.length > 0 && (
        <div className="flex items-center justify-between mt-md pt-md border-t border-border">
          <p className="text-xs text-text-secondary">
            Showing {Math.min((safeePage - 1) * PAGE_SIZE + 1, reviews.length)}–
            {Math.min(safeePage * PAGE_SIZE, reviews.length)} of {reviews.length} reviews
          </p>
          <Pagination page={safeePage} totalPages={totalPages} onPageChange={setPage} />
        </div>
      )}
    </WidgetCard>
  )
}

// ── Review Card ───────────────────────────────────────────────────────────────

function ReviewCard({ review }: { review: Review }) {
  const flagged = requiresInvestigation(review)

  return (
    <div className={[
      'rounded-md border px-md py-sm',
      flagged ? 'border-error/30 bg-error-subtle' : 'border-border bg-surface',
    ].join(' ')}>
      <div className="flex items-start justify-between gap-md mb-xs">
        <div className="flex items-center gap-xs">
          <StarRating rating={review.rating} />
          <span className="text-xs text-text-secondary">{relativeDate(review.date)}</span>
          {review.driverName && (
            <span className="text-xs text-text-secondary">· {review.driverName}</span>
          )}
        </div>
        <div className="flex items-center gap-xs shrink-0">
          {flagged && (
            <span className="text-xs font-medium text-error-text bg-error-subtle border border-error/30 rounded-full px-xs py-[1px]">
              Requires investigation
            </span>
          )}
          <SendReplyButton review={review} />
        </div>
      </div>
      <p className="text-sm text-text-primary leading-relaxed">{review.text}</p>
    </div>
  )
}

// ── Send Reply ────────────────────────────────────────────────────────────────

function SendReplyButton({ review }: { review: Review }) {
  function handleClick() {
    const subject = encodeURIComponent('Thank you for your feedback — Suffolk SCAT')
    const body = encodeURIComponent(
      `Dear Rider,\n\nThank you for taking the time to share your experience with Suffolk SCAT. ` +
      `We truly value your feedback and are committed to continuous improvement.\n\n` +
      `${review.rating >= 4
        ? 'We are thrilled to hear you had a positive experience!'
        : 'We are sorry to hear your experience did not meet our standards. We are looking into this.'
      }\n\nWarm regards,\nSuffolk Transportation Services`
    )
    window.open(`mailto:${review.riderEmail}?subject=${subject}&body=${body}`)
  }

  return (
    <button
      onClick={handleClick}
      className="text-xs font-medium text-brand hover:underline"
      title={`Send reply to ${review.riderEmail}`}
    >
      Reply
    </button>
  )
}

// ── Pagination ────────────────────────────────────────────────────────────────

function Pagination({ page, totalPages, onPageChange }: {
  page: number
  totalPages: number
  onPageChange: (p: number) => void
}) {
  return (
    <div className="flex items-center gap-xs">
      <PageButton label="←" disabled={page <= 1} onClick={() => onPageChange(page - 1)} />
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
        <PageButton
          key={p}
          label={String(p)}
          active={p === page}
          onClick={() => onPageChange(p)}
        />
      ))}
      <PageButton label="→" disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} />
    </div>
  )
}

function PageButton({ label, active, disabled, onClick }: {
  label: string
  active?: boolean
  disabled?: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={[
        'w-7 h-7 rounded text-xs font-medium transition-colors',
        active ? 'bg-brand text-white' : '',
        !active && !disabled ? 'text-text-secondary hover:bg-surface-overlay' : '',
        disabled ? 'text-text-disabled cursor-not-allowed' : '',
      ].join(' ')}
    >
      {label}
    </button>
  )
}

// ── Sort Dropdown (Recent only in V1) ─────────────────────────────────────────

function SortDropdown() {
  return (
    <div className="flex items-center gap-xs text-xs text-text-secondary border border-border rounded px-xs py-[2px]">
      <span>Sort:</span>
      <span className="font-medium text-text-primary">Most recent</span>
    </div>
  )
}

// ── Empty State ───────────────────────────────────────────────────────────────

function EmptyReviews() {
  return (
    <div className="py-xl text-center">
      <p className="text-sm font-medium text-text-primary mb-xs">No reviews in this period</p>
      <p className="text-xs text-text-secondary">Adjust the date range to see rider reviews.</p>
    </div>
  )
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: StarRating }) {
  return (
    <span className="flex items-center gap-[2px]" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"
          fill={i < rating ? 'var(--color-warning)' : 'none'}
          stroke={i < rating ? 'var(--color-warning)' : 'var(--color-border-strong)'}
          strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  )
}

function relativeDate(isoDate: string): string {
  const now = new Date('2026-03-16')
  const date = new Date(isoDate + 'T12:00:00')
  const days = Math.floor((now.getTime() - date.getTime()) / 86_400_000)
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 7)  return `${days} days ago`
  if (days < 14) return '1 week ago'
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`
  if (days < 60) return '1 month ago'
  return `${Math.floor(days / 30)} months ago`
}
