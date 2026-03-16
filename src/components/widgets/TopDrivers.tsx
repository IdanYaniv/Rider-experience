import { useState } from 'react'
import { topDrivers } from '@/data'
import type { Driver, KudosMotif } from '@/data'
import { WidgetCard } from './WidgetCard'

const PAGE_SIZE = 5

const MOTIFS: Record<KudosMotif, { emoji: string; tagline: string; bg: string; color: string }> = {
  hero:    { emoji: '🦸', tagline: "You're a Hero!",    bg: 'var(--color-cert-hero-bg)',    color: 'var(--color-cert-hero-text)' },
  captain: { emoji: '👨‍✈️', tagline: 'Aye Aye Captain!', bg: 'var(--color-cert-captain-bg)', color: 'var(--color-cert-captain-text)' },
  heart:   { emoji: '❤️',  tagline: "You're all Heart!", bg: 'var(--color-cert-heart-bg)',   color: 'var(--color-cert-heart-text)' },
}

// Scattered emoji positions — matches prototype exactly
const EMOJI_POSITIONS = [
  { t: '3%',  l: '5%',  r: '-15deg', s: '42px' }, { t: '2%',  l: '40%', r: '20deg',  s: '36px' },
  { t: '5%',  l: '78%', r: '-10deg', s: '40px' }, { t: '2%',  l: '92%', r: '25deg',  s: '34px' },
  { t: '15%', l: '2%',  r: '10deg',  s: '32px' }, { t: '14%', l: '88%', r: '-20deg', s: '38px' },
  { t: '28%', l: '1%',  r: '30deg',  s: '36px' }, { t: '30%', l: '93%', r: '-25deg', s: '34px' },
  { t: '45%', l: '0%',  r: '-5deg',  s: '40px' }, { t: '44%', l: '95%', r: '15deg',  s: '36px' },
  { t: '60%', l: '2%',  r: '20deg',  s: '34px' }, { t: '58%', l: '90%', r: '-30deg', s: '38px' },
  { t: '72%', l: '4%',  r: '-12deg', s: '36px' }, { t: '74%', l: '92%', r: '18deg',  s: '32px' },
  { t: '85%', l: '8%',  r: '25deg',  s: '38px' }, { t: '88%', l: '45%', r: '-8deg',  s: '34px' },
  { t: '86%', l: '80%', r: '12deg',  s: '40px' }, { t: '92%', l: '20%', r: '-22deg', s: '32px' },
  { t: '95%', l: '60%', r: '28deg',  s: '36px' }, { t: '94%', l: '92%', r: '-15deg', s: '34px' },
  { t: '20%', l: '15%', r: '8deg',   s: '28px' }, { t: '38%', l: '88%', r: '-18deg', s: '30px' },
  { t: '50%', l: '8%',  r: '22deg',  s: '28px' }, { t: '68%', l: '94%', r: '-8deg',  s: '30px' },
]

export function TopDriversWidget() {
  const [page, setPage] = useState(1)
  const [motifs, setMotifs] = useState<Record<string, KudosMotif>>({})
  const [printTarget, setPrintTarget] = useState<{ driver: Driver; motif: KudosMotif } | null>(null)

  const totalPages = Math.max(1, Math.ceil(topDrivers.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageDrivers = topDrivers.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  function setMotif(id: string, motif: KudosMotif) {
    setMotifs(prev => ({ ...prev, [id]: motif }))
  }

  function handlePrint(driver: Driver) {
    const motif = motifs[driver.id] ?? 'hero'
    setPrintTarget({ driver, motif })
  }

  return (
    <>
      <WidgetCard title="5-Star drivers" subtitle="Not all heroes wear capes" className="col-span-1">
        <div className="divide-y divide-border">
          {pageDrivers.map(driver => (
            <DriverKudosCard
              key={driver.id}
              driver={driver}
              selectedMotif={motifs[driver.id] ?? 'hero'}
              onMotifChange={m => setMotif(driver.id, m)}
              onPrint={() => handlePrint(driver)}
            />
          ))}
        </div>

        {topDrivers.length > PAGE_SIZE && (
          <div className="flex items-center justify-between mt-md pt-md border-t border-border">
            <p className="text-xs text-text-secondary">
              {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, topDrivers.length)} of {topDrivers.length} drivers
            </p>
            <div className="flex items-center gap-xs">
              <NavButton label="←" disabled={safePage <= 1} onClick={() => setPage(p => p - 1)} />
              <span className="text-xs text-text-secondary">{safePage} / {totalPages}</span>
              <NavButton label="→" disabled={safePage >= totalPages} onClick={() => setPage(p => p + 1)} />
            </div>
          </div>
        )}
      </WidgetCard>

      {printTarget && (
        <CertificateModal
          driver={printTarget.driver}
          motif={printTarget.motif}
          onClose={() => setPrintTarget(null)}
        />
      )}
    </>
  )
}

// ── Driver Kudos Card ─────────────────────────────────────────────────────────

function DriverKudosCard({ driver, selectedMotif, onMotifChange, onPrint }: {
  driver: Driver
  selectedMotif: KudosMotif
  onMotifChange: (m: KudosMotif) => void
  onPrint: () => void
}) {
  return (
    <div className="py-sm first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-sm mb-xs">
        <span className="text-sm font-semibold text-text-primary">{driver.name}</span>
        <div className="flex items-center gap-xs shrink-0">
          {(Object.keys(MOTIFS) as KudosMotif[]).map(m => (
            <button
              key={m}
              title={MOTIFS[m].tagline}
              onClick={() => onMotifChange(m)}
              className={[
                'w-7 h-7 rounded text-base transition-all',
                selectedMotif === m
                  ? 'ring-2 ring-brand ring-offset-1 scale-110'
                  : 'opacity-60 hover:opacity-100',
              ].join(' ')}
            >
              {MOTIFS[m].emoji}
            </button>
          ))}
          <button
            onClick={onPrint}
            className="flex items-center gap-xs text-xs font-medium text-brand hover:underline ml-xs"
          >
            <PrintIcon />
            Print Kudos
          </button>
        </div>
      </div>
      <p className="text-sm text-text-secondary italic leading-relaxed line-clamp-2">
        "{driver.quote}"
      </p>
      <p className="text-xs text-text-disabled mt-xs">{formatDate(driver.date)}</p>
    </div>
  )
}

// ── Certificate Modal ─────────────────────────────────────────────────────────

function CertificateModal({ driver, motif, onClose }: {
  driver: Driver
  motif: KudosMotif
  onClose: () => void
}) {
  const m = MOTIFS[motif]
  const printDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  function handlePrint() {
    window.print()
  }

  return (
    <>
      {/* Print styles: only show certificate when printing */}
      <style>{`
        @media print {
          body > * { display: none !important; }
          #certificate-print-root { display: flex !important; }
        }
      `}</style>

      {/* Screen: modal backdrop */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        onClick={e => { if (e.target === e.currentTarget) onClose() }}
        role="dialog"
        aria-modal="true"
        aria-label={`Kudos certificate for ${driver.name}`}
      >
        <div className="relative max-w-2xl w-full mx-lg rounded-xl overflow-hidden shadow-2xl">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-sm right-sm z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
            aria-label="Close"
          >
            ✕
          </button>

          {/* Certificate */}
          <Certificate driver={driver} motif={motif} printDate={printDate} />

          {/* Print CTA */}
          <div className="flex justify-center py-md" style={{ background: m.bg }}>
            <button
              onClick={handlePrint}
              className="flex items-center gap-xs px-lg py-sm rounded-md text-sm font-semibold transition-colors"
              style={{ background: m.color, color: 'var(--color-on-brand)' }}
            >
              <PrintIcon />
              Print certificate
            </button>
          </div>
        </div>
      </div>

      {/* Print root — visible only when printing */}
      <div id="certificate-print-root" style={{ display: 'none', position: 'fixed', inset: 0, zIndex: 9999 }}>
        <Certificate driver={driver} motif={motif} printDate={printDate} />
      </div>
    </>
  )
}

function Certificate({ driver, motif, printDate }: {
  driver: Driver
  motif: KudosMotif
  printDate: string
}) {
  const m = MOTIFS[motif]

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        background: m.bg,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Inter, sans-serif',
        padding: '48px 0',
      }}
    >
      {/* Scattered emoji decoration */}
      {EMOJI_POSITIONS.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: p.t, left: p.l,
            fontSize: p.s,
            transform: `rotate(${p.r})`,
            opacity: 0.7,
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        >
          {m.emoji}
        </div>
      ))}

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 60px', maxWidth: 640 }}>
        <div style={{ fontSize: 18, fontWeight: 600, color: m.color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>
          5-Star Driver Recognition
        </div>
        <div style={{ fontSize: 32, fontWeight: 800, color: m.color, marginBottom: 8 }}>
          {m.tagline}
        </div>
        <div style={{ fontSize: 14, color: m.color, opacity: 0.7, marginBottom: 36 }}>
          Suffolk County Transit — City 778
        </div>
        <div style={{ width: 120, height: 3, background: m.color, margin: '0 auto 36px', borderRadius: 2, opacity: 0.4 }} />
        <div style={{ fontSize: 40, fontWeight: 800, color: m.color, marginBottom: 28 }}>
          {driver.name}
        </div>
        <div style={{ fontSize: 22, color: m.color, lineHeight: 1.7, fontStyle: 'italic', marginBottom: 28, opacity: 0.85 }}>
          "{driver.quote}"
        </div>
        <div style={{ fontSize: 17, color: m.color, fontWeight: 600, marginBottom: 36 }}>
          This rave review was posted on {formatDate(driver.date)}
        </div>
        <div style={{ width: 120, height: 3, background: m.color, margin: '0 auto 24px', borderRadius: 2, opacity: 0.4 }} />
        <div style={{ fontSize: 13, color: m.color, opacity: 0.5 }}>
          Printed from Rider Experience Dashboard · {printDate}
        </div>
      </div>
    </div>
  )
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function NavButton({ label, disabled, onClick }: { label: string; disabled: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-7 h-7 rounded text-xs font-medium text-text-secondary hover:bg-surface-overlay disabled:text-text-disabled disabled:cursor-not-allowed transition-colors"
    >
      {label}
    </button>
  )
}

function PrintIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="6 9 6 2 18 2 18 9" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" />
    </svg>
  )
}

function formatDate(isoDate: string): string {
  return new Date(isoDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
