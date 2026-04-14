// Widget header icon: viacore/rider_24 — https://www.figma.com/design/ztkugWTraA7ESoivcXAJHZ/VIA-Analytics-Work-File?node-id=6311-18815

import { useMemo, useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { RiderWidgetIcon, DownloadIcon } from '@/components/icons/VocIcons'
import { useDateContext } from '@/context/DateContext'
import { useSearchContext } from '@/context/SearchContext'
import { filterReviews, requiresInvestigation } from '@/data'
import type { Review, StarRating } from '@/data'
import { WidgetCard } from './WidgetCard'
import { WidgetPagination } from './WidgetPagination'
import { downloadCsv } from './RatingDistribution'

const PAGE_SIZE = 20
type SortValue = 'recent' | 'high_to_low' | 'low_to_high'

const SORT_OPTIONS: { value: SortValue; label: string }[] = [
  { value: 'recent',      label: 'Recent' },
  { value: 'high_to_low', label: 'Highest rated' },
  { value: 'low_to_high', label: 'Lowest rated' },
]

function RiderIcon() {
  return <RiderWidgetIcon />
}

// ── DS-style sort dropdown (single-select, portal) ────────────────────────────

function ChevronDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}


function SortDropdown({
  value,
  onChange,
}: {
  value: SortValue
  onChange: (v: SortValue) => void
}) {
  const [open, setOpen]   = useState(false)
  const [pos, setPos]     = useState({ top: 0, right: 0 })
  const [hovered, setHovered] = useState<SortValue | null>(null)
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
    if (open) { setOpen(false); return }
    const rect = triggerRef.current?.getBoundingClientRect()
    if (rect) setPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right })
    setOpen(true)
  }

  const currentLabel = SORT_OPTIONS.find(o => o.value === value)?.label ?? 'Sort'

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
        {currentLabel}
        <ChevronDownIcon />
      </button>

      {open && createPortal(
        <div
          ref={dropdownRef}
          role="listbox"
          aria-label="Sort reviews by"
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
          {SORT_OPTIONS.map(({ value: v, label }) => (
            <div
              key={v}
              role="option"
              aria-selected={v === value}
              onClick={() => { onChange(v); setOpen(false) }}
              onMouseEnter={() => setHovered(v)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '7px 12px',
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: v === value ? 600 : 400,
                color: v === value ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                background: hovered === v ? 'var(--color-surface-overlay)' : 'transparent',
                transition: 'background 120ms ease',
              }}
            >
              {label}
            </div>
          ))}
        </div>,
        document.body,
      )}
    </>
  )
}

// ── Widget ─────────────────────────────────────────────────────────────────────

export function RiderReviewsWidget() {
  const { dateRange } = useDateContext()
  const { searchQuery } = useSearchContext()
  const [page, setPage]     = useState(1)
  const [sortBy, setSortBy] = useState<SortValue>('recent')

  const reviews = useMemo(() => {
    const byDate = filterReviews(dateRange.from, dateRange.to)
    if (!searchQuery.trim()) return byDate
    const q = searchQuery.trim().toLowerCase()
    return byDate.filter(r => r.driverName?.toLowerCase().includes(q))
  }, [dateRange.from, dateRange.to, searchQuery])

  const sortedReviews = useMemo(() => {
    const byRecent = (a: Review, b: Review) => {
      if (a.date === b.date) return b.id.localeCompare(a.id)
      return b.date.localeCompare(a.date)
    }
    if (sortBy === 'high_to_low') return [...reviews].sort((a, b) => (b.rating - a.rating) || byRecent(a, b))
    if (sortBy === 'low_to_high') return [...reviews].sort((a, b) => (a.rating - b.rating) || byRecent(a, b))
    return [...reviews].sort(byRecent)
  }, [reviews, sortBy])

  const totalPages  = Math.max(1, Math.ceil(sortedReviews.length / PAGE_SIZE))
  const safePage    = Math.min(page, totalPages)
  const pageReviews = sortedReviews.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function handleExport() {
    const header = 'Date,Rating,Text,Driver,Email'
    const rows = reviews.map(r =>
      `${r.date},${r.rating},"${r.text.replace(/"/g, '""')}",${r.driverName ?? ''},"${r.riderEmail}"`
    )
    downloadCsv([header, ...rows].join('\n'), 'rider-reviews.csv')
  }

  return (
    <WidgetCard
      title={`Ride reviews (${sortedReviews.length})`}
      subtitle="Comments and star rating"
      icon={<RiderIcon />}
      bodyStyle={{ padding: '0 16px 16px 16px' }}
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <SortDropdown
            value={sortBy}
            onChange={v => { setSortBy(v); setPage(1) }}
          />
          {/* Ghost secondary icon button — 36px to match sort trigger */}
          <button
            onClick={handleExport}
            aria-label="Export reviews as CSV"
            style={{
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              borderRadius: 8,
              background: 'transparent',
              color: 'var(--color-text-secondary)',
              cursor: 'pointer',
              transition: 'background 120ms ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--color-surface-overlay)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
          >
            <DownloadIcon width={20} height={20} />
          </button>
        </div>
      }
    >
      {/* Scroll area contains both reviews and pagination — pagination reveals on scroll */}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto' }}>
        {pageReviews.length === 0 ? (
          <EmptyReviews />
        ) : (
          <>
            {pageReviews.map((r, i) => (
              <ReviewRow key={r.id} review={r} isLast={i === pageReviews.length - 1} />
            ))}
            <WidgetPagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </WidgetCard>
  )
}

// ── Review Row ────────────────────────────────────────────────────────────────

function ReviewRow({ review, isLast }: { review: Review; isLast: boolean }) {
  const [hovered, setHovered] = useState(false)
  const flagged    = requiresInvestigation(review)
  const riderName  = displayRiderName(review)
  const profileUrl = riderProfileUrl(review)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderBottom: isLast ? 'none' : '1px solid var(--color-border)',
      }}
    >
      <div style={{ padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>

        {/* Top row: name + badge | date */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <InlineAvatar text={riderName.charAt(0).toUpperCase()} seed={review.riderEmail} size={24} />

            {/* Rider name — external link icon visible when row is hovered */}
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-0 items-center gap-1 no-underline"
              aria-label={`Open rider profile for ${riderName} in a new tab`}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  lineHeight: '20px',
                  textDecoration: hovered ? 'underline' : 'none',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {riderName}
              </span>
              {/* External link icon — row-level hover drives visibility */}
              <span
                style={{
                  display: 'inline-flex',
                  flexShrink: 0,
                  color: 'var(--color-text-secondary)',
                  opacity: hovered ? 1 : 0,
                  transition: 'opacity 120ms ease',
                }}
                aria-hidden
              >
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M7 3H3v10h10V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10 2h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14 2L8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
            </a>

            {flagged && <InlineBadge label="Requires investigation" />}
          </div>

          <span className="shrink-0" style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: '16px' }}>
            {relativeDate(review.date)}
          </span>
        </div>

        <p style={{ fontSize: 14, fontWeight: 400, color: flagged ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', lineHeight: '20px' }}>
          {review.text}
        </p>

        <StarRating rating={review.rating} />
      </div>
    </div>
  )
}

// ── Star Rating ───────────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: StarRating }) {
  return (
    <span className="flex items-center" style={{ gap: 2 }} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"
          fill={i < rating ? '#F59E0B' : '#E5E7EB'}
          stroke="none"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </span>
  )
}

// ── Empty State ───────────────────────────────────────────────────────────────

function EmptyReviews() {
  return (
    <div style={{ padding: '32px 0', textAlign: 'center' }}>
      <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 4 }}>
        No reviews in this period
      </p>
      <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
        Adjust the date range to see rider reviews.
      </p>
    </div>
  )
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function relativeDate(isoDate: string): string {
  const now  = new Date('2026-03-16')
  const date = new Date(isoDate + 'T12:00:00')
  const mins = Math.floor((now.getTime() - date.getTime()) / 60_000)
  if (mins < 2)  return 'Just now'
  if (mins < 60) return `${mins} min ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`
  const days = Math.floor(hours / 24)
  if (days === 1) return '1 day ago'
  if (days < 7)   return `${days} days ago`
  if (days < 14)  return '1 week ago'
  if (days < 30)  return `${Math.floor(days / 7)} weeks ago`
  if (days < 60)  return '1 month ago'
  return `${Math.floor(days / 30)} months ago`
}

function displayRiderName(review: Review): string {
  if (review.driverName) return review.driverName
  return review.riderEmail.split('@')[0]
}

/** Demo deep-link — replace with operator CRM URL when backend provides it */
function riderProfileUrl(review: Review): string {
  const id = encodeURIComponent(review.id)
  return `https://operator.ridewithvia.dev/riders/${id}`
}

function InlineBadge({ label }: { label: string }) {
  return (
    <span
      style={{
        height: 20,
        borderRadius: 4,
        padding: '0 6px',
        display: 'inline-flex',
        alignItems: 'center',
        fontSize: 12,
        fontWeight: 600,
        color: 'var(--color-warning-text)',
        background: 'var(--color-warning-subtle)',
        border: '1px solid var(--color-border)',
      }}
    >
      {label}
    </span>
  )
}

function InlineAvatar({ text, seed, size }: { text: string; seed: string; size: number }) {
  const palette  = ['#DDEBFF', '#E4F5EF', '#FDECC8', '#FCE7F3', '#EDE9FE']
  const charTotal = seed.split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
  const bg = palette[charTotal % palette.length]
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: bg,
        color: 'var(--color-text-primary)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 12,
        fontWeight: 600,
        flexShrink: 0,
      }}
    >
      {text}
    </span>
  )
}
