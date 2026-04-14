// Driver Kudos widget — matches Figma "Driver kudos" section
// Widget header icon: viacore/driver_24 — https://www.figma.com/design/ztkugWTraA7ESoivcXAJHZ/VIA-Analytics-Work-File?node-id=6379-8575
// Clean list: name + quote + timestamp / print CTA
// No avatar (per Figma spec)

import { useState, useRef, useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
import { DriverWidgetIcon, DownloadIcon } from '@/components/icons/VocIcons'
import { topDrivers } from '@/data'
import { useSearchContext } from '@/context/SearchContext'
import type { Driver } from '@/data'
import { WidgetCard } from './WidgetCard'
import { WidgetPagination } from './WidgetPagination'
import { downloadCsv } from './RatingDistribution'
import { PrintKudosModal } from './PrintKudosModal'

const PAGE_SIZE = 25

type SortValue = 'recent' | 'top' | 'az'

const SORT_OPTIONS = [
  { value: 'recent' as SortValue, label: 'Recent' },
  { value: 'top'    as SortValue, label: 'Top reviews' },
  { value: 'az'     as SortValue, label: 'A → Z' },
]

function DriverIcon() {
  return <DriverWidgetIcon />
}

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
          aria-label="Sort drivers by"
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

function PrintIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="3" y="6" width="10" height="7" rx="1" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M5 6V3h6v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M5 10h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M5 12h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}


function ExportButton({ onClick }: { onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      aria-label="Export driver kudos as CSV"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 36,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: 'none',
        borderRadius: 8,
        background: hovered ? 'var(--color-surface-overlay)' : 'transparent',
        color: 'var(--color-text-secondary)',
        cursor: 'pointer',
        transition: 'background 120ms ease',
      }}
    >
      <DownloadIcon width={20} height={20} />
    </button>
  )
}

export function TopDriversWidget() {
  const { searchQuery } = useSearchContext()
  const [page, setPage]   = useState(1)
  const [sortBy, setSortBy] = useState<SortValue>('recent')

  const filteredDrivers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return q ? topDrivers.filter(d => d.name.toLowerCase().includes(q)) : topDrivers
  }, [searchQuery])

  const sortedDrivers = useMemo(() =>
    sortBy === 'az'  ? [...filteredDrivers].sort((a, b) => a.name.localeCompare(b.name)) :
    sortBy === 'top' ? [...filteredDrivers] :
    [...filteredDrivers].sort((a, b) => b.date.localeCompare(a.date))
  , [filteredDrivers, sortBy])

  const totalPages = Math.max(1, Math.ceil(sortedDrivers.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageDrivers = sortedDrivers.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function handleExport() {
    const rows = sortedDrivers.map(d => `${d.name},${d.date},"${d.quote}"`)
    downloadCsv(['Name,Date,Quote', ...rows].join('\n'), 'top-drivers.csv')
  }

  return (
    <WidgetCard
      title={`5 star drivers (${filteredDrivers.length})`}
      subtitle="Print a kudos card for a great driver 💙"
      icon={<DriverIcon />}
      bodyStyle={{ padding: '0 16px 16px 16px' }}
      actions={
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <SortDropdown
            value={sortBy}
            onChange={v => { setSortBy(v); setPage(1) }}
          />
          <ExportButton onClick={handleExport} />
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Scrollable driver list */}
        <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', paddingTop: 16 }}>
          {pageDrivers.map((driver, i) => (
            <DriverRow key={driver.id} driver={driver} isFirst={i === 0} />
          ))}
        </div>

        <WidgetPagination page={safePage} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </WidgetCard>
  )
}

// ── Emoji Burst ────────────────────────────────────────────────────────────────

const EMOJI_POOL = ['😊', '🫐', '💙', '✋', '🤝', '⭐', '✨', '🌟']

interface Particle { emoji: string; tx: number; ty: number; rot: number; delay: number }

function makeParticles(count = 3): Particle[] {
  const pool = [...EMOJI_POOL]
  const emojis: string[] = []
  for (let i = 0; i < count; i++) {
    const idx = Math.floor(Math.random() * pool.length)
    emojis.push(pool.splice(idx, 1)[0])
  }
  // Spread angles: fan upward from -70° to +70° off vertical, with per-particle jitter
  return emojis.map((emoji, i) => {
    const baseAngleDeg = -70 + (140 / (count - 1)) * i
    const jitterDeg = (Math.random() - 0.5) * 22
    const angleRad = (baseAngleDeg + jitterDeg) * (Math.PI / 180)
    const distance = 65 + Math.random() * 35 // 65–100 px
    return {
      emoji,
      tx: Math.sin(angleRad) * distance,
      ty: -Math.cos(angleRad) * distance, // negative = upward in screen coords
      rot: (Math.random() - 0.5) * 52,    // –26° to +26° rotation
      delay: i * 35 + Math.random() * 15,
    }
  })
}

function EmojiBurst({ x, y, particles }: { x: number; y: number; particles: Particle[] }) {
  return (
    <div
      aria-hidden="true"
      style={{ position: 'fixed', left: x, top: y, pointerEvents: 'none', zIndex: 1000 }}
    >
      {particles.map((p, i) => (
        <span
          key={i}
          className="emoji-burst-particle"
          style={{
            '--tx': `${p.tx}px`,
            '--ty': `${p.ty}px`,
            '--rot': `${p.rot}deg`,
            animationDelay: `${p.delay}ms`,
          } as React.CSSProperties}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  )
}

// ── Driver Row ─────────────────────────────────────────────────────────────────

function DriverRow({ driver, isFirst }: { driver: Driver; isFirst: boolean }) {
  const [hovered, setHovered] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [burst, setBurst] = useState<{ id: number; x: number; y: number; particles: Particle[] } | null>(null)
  const burstIdRef = useRef(0)

  function fireBurst(e: React.MouseEvent) {
    burstIdRef.current += 1
    const id = burstIdRef.current
    setBurst({ id, x: e.clientX, y: e.clientY, particles: makeParticles(3) })
    setTimeout(() => setBurst(b => b?.id === id ? null : b), 1400)
  }

  return (
    <>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          borderTop: isFirst ? 'none' : '1px solid var(--color-border)',
          padding: isFirst ? '0 0 10px 0' : '10px 0',
        }}
      >
        {/* Name row — right slot is always 24px tall to prevent jump */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
          <span style={{
            fontSize: 14,
            fontWeight: 600,
            color: hovered ? 'var(--color-text-primary)' : '#42474f',
            textDecoration: hovered ? 'underline' : 'none',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            transition: 'color 120ms ease',
          }}>
            {driver.name}
          </span>

          {/* Fixed-height right slot — prevents layout jump on hover */}
          <div style={{ height: 24, display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            {hovered ? (
              <button
                onClick={() => setModalOpen(true)}
                onMouseEnter={fireBurst}
                style={{
                  height: 24,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  borderRadius: 8,
                  padding: '0 8px',
                  background: 'var(--color-brand)',
                  color: '#fff',
                  fontSize: 12,
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'opacity 120ms ease',
                }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
              >
                <PrintIcon />
                Print Kudos
              </button>
            ) : (
              <span style={{ fontSize: 12, color: 'var(--color-text-disabled)', lineHeight: '16px' }}>
                {formatDate(driver.date)}
              </span>
            )}
          </div>
        </div>

        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: '20px', margin: 0 }}>
          {driver.quote}
        </p>
      </div>

      {burst && <EmojiBurst key={burst.id} x={burst.x} y={burst.y} particles={burst.particles} />}
      {modalOpen && <PrintKudosModal driver={driver} onClose={() => setModalOpen(false)} />}
    </>
  )
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function formatDate(isoDate: string): string {
  return new Date(isoDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
