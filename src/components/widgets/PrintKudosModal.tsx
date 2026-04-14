// Print Kudos Modal — triggered from TopDrivers widget
// Emoji selector → pastel bg + emoji frame → editable kudos title → rider quote (primary) → A4 print

import { useState, useRef, useEffect } from 'react'
import { EditIcon } from '@/components/icons/VocIcons'
import type { Driver } from '@/data'

// ── Emoji config ──────────────────────────────────────────────────────────────

interface KudosEmoji {
  emoji: string
  label: string
  bg: string
  frameEmojis: [string, string, string]
  tagline: (name: string) => string
}

const KUDOS_EMOJIS: KudosEmoji[] = [
  {
    emoji: '⭐',
    label: 'Star',
    bg: '#FFFDE7',
    frameEmojis: ['✨', '🌟', '⭐'],
    tagline: name => `${name}, you make every ride shine.`,
  },
  {
    emoji: '❤️',
    label: 'Heart',
    bg: '#FFE4E6',
    frameEmojis: ['💙', '❤️', '😊'],
    tagline: name => `${name}, riders feel your care on every mile.`,
  },
  {
    emoji: '🦄',
    label: 'Unicorn',
    bg: '#F3E8FF',
    frameEmojis: ['✨', '🌟', '🦄'],
    tagline: name => `${name}, you're one of a kind.`,
  },
  {
    emoji: '👑',
    label: 'Crown',
    bg: '#FEF3C7',
    frameEmojis: ['⭐', '✨', '👑'],
    tagline: name => `${name}, you set the gold standard.`,
  },
  {
    emoji: '🙌',
    label: 'Praise',
    bg: '#FFF3E0',
    frameEmojis: ['✋', '🤝', '🙌'],
    tagline: name => `${name}, you truly deserve a standing ovation.`,
  },
]

// ── Feature flag ─────────────────────────────────────────────────────────────
// Set to true to restore: editable kudos tagline, regular-weight quote, full rider name
const SHOW_KUDOS_TAGLINE = false

function formatDate(isoDate: string) {
  return new Date(isoDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

function firstName(fullName: string) {
  return fullName.split(' ')[0]
}

// ── Print ─────────────────────────────────────────────────────────────────────

function printKudosCard(driver: Driver, emoji: KudosEmoji, kudosText: string) {
  const win = window.open('', '_blank', 'width=800,height=1100')
  if (!win) return

  const frameRow  = Array.from({ length: 24 }, (_, i) => emoji.frameEmojis[i % 3]).join(' ')
  const frameSide = Array.from({ length: 14 }, (_, i) => emoji.frameEmojis[i % 3])

  win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Driver Kudos — ${driver.name}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap');
    * { margin: 0; padding: 0; box-sizing: border-box; }
    @page { size: A4 portrait; margin: 0; }
    html, body { width: 210mm; height: 297mm; }
    body {
      font-family: Inter, sans-serif;
      background: ${emoji.bg};
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .card { width: 210mm; height: 297mm; background: ${emoji.bg}; display: grid; grid-template-rows: auto 1fr auto; }
    .frame-row { font-size: 22px; letter-spacing: 2px; padding: 10px 16px; text-align: center; line-height: 1.4; word-spacing: 4px; }
    .middle { display: flex; align-items: stretch; }
    .frame-col { font-size: 22px; display: flex; flex-direction: column; justify-content: space-around; padding: 0 12px; line-height: 2; }
    .content { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 32px 24px; text-align: center; gap: 20px; }
    .hero-emoji { font-size: 120px; line-height: 1; display: block; }
    .kudos-title { font-size: 24px; font-weight: 700; font-style: italic; color: #222429; line-height: 1.4; max-width: 520px; }
    .divider { width: 60px; height: 2px; background: rgba(0,0,0,0.15); margin: 0 auto; }
    .rider-quote { font-size: 18px; font-style: italic; color: #222429; line-height: 1.6; max-width: 460px; ${!SHOW_KUDOS_TAGLINE ? 'font-weight: 700;' : ''} }
    .meta { font-size: 14px; color: #6C7380; display: flex; flex-direction: column; gap: 4px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="frame-row">${frameRow}</div>
    <div class="middle">
      <div class="frame-col">${frameSide.map(e => `<span>${e}</span>`).join('')}</div>
      <div class="content">
        <span class="hero-emoji">${emoji.emoji}</span>
        <div class="kudos-title">${kudosText}</div>
        <div class="divider"></div>
        <div class="rider-quote">"${driver.quote}"</div>
        <div class="meta">
          <span>— ${SHOW_KUDOS_TAGLINE ? driver.riderName : firstName(driver.riderName)}</span>
          <span>${formatDate(driver.date)}</span>
        </div>
      </div>
      <div class="frame-col">${frameSide.map(e => `<span>${e}</span>`).join('')}</div>
    </div>
    <div class="frame-row">${frameRow}</div>
  </div>
  <script>window.onload = () => { window.print() }<\/script>
</body>
</html>`)
  win.document.close()
}

// ── Icons ─────────────────────────────────────────────────────────────────────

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

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

// ── Editable kudos title ──────────────────────────────────────────────────────

function EditableKudosTitle({
  initialText,
  kudosRef,
}: {
  initialText: string
  kudosRef: React.RefObject<HTMLDivElement | null>
}) {
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)

  // Idle: disabled (extra-weak); active: primary (strong)
  const iconColor = focused || hovered ? 'var(--color-text-primary)' : 'var(--color-text-disabled)'

  return (
    /*
     * Balancing layout: invisible left spacer = (icon 20px + gap 16px) = 36px
     * so the text is perfectly centered, and the icon sits 16px to its right.
     */
    <div
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Left spacer — mirrors icon+gap on the right to keep text centered */}
      <div style={{ width: 36, flexShrink: 0 }} />

      <div
        key={initialText}
        ref={el => { kudosRef.current = el; if (el) el.innerText = initialText }}
        contentEditable
        suppressContentEditableWarning
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          display: 'inline-block',
          fontSize: 17,
          fontWeight: 700,
          fontStyle: 'italic',
          color: 'var(--color-text-primary)',
          lineHeight: 1.55,
          textAlign: 'center',
          outline: 'none',
          borderRadius: 6,
          padding: '6px 8px',
          cursor: 'text',
          whiteSpace: 'nowrap',
          border: focused
            ? '1.5px solid var(--color-brand)'
            : hovered
            ? '1px solid var(--color-text-secondary)'
            : '1px solid transparent',
          transition: 'border-color 120ms ease',
        }}
      />

      {/* Edit icon — 16px to the right of the text */}
      <span
        title="Click to edit"
        style={{ marginLeft: 16, flexShrink: 0, color: iconColor, display: 'flex', pointerEvents: 'none', transition: 'color 120ms ease' }}
      >
        <EditIcon width={20} height={20} />
      </span>
    </div>
  )
}

// ── Frame preview (modal) ─────────────────────────────────────────────────────

function EmojiFramePreview({
  emoji,
  driver,
  kudosRef,
}: {
  emoji: KudosEmoji
  driver: Driver
  kudosRef: React.RefObject<HTMLDivElement | null>
}) {
  const frameRow  = Array.from({ length: 18 }, (_, i) => emoji.frameEmojis[i % 3])
  const frameSide = Array.from({ length: 8  }, (_, i) => emoji.frameEmojis[i % 3])
  const initialText = emoji.tagline(driver.name)

  return (
    <div style={{ background: emoji.bg, borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.06)' }}>
      {/* Top frame row */}
      <div style={{ display: 'flex', justifyContent: 'space-around', padding: '8px 16px', fontSize: 18 }}>
        {frameRow.map((e, i) => <span key={i}>{e}</span>)}
      </div>

      {/* Middle */}
      <div style={{ display: 'flex', alignItems: 'stretch' }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', padding: '0 10px', fontSize: 18, lineHeight: 2 }}>
          {frameSide.map((e, i) => <span key={i}>{e}</span>)}
        </div>

        {/* Content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '36px 16px', gap: 20 }}>

          {/* Hero emoji */}
          <span style={{ fontSize: 72, lineHeight: 1 }}>{emoji.emoji}</span>

          {/* Kudos title — driver name only, or editable tagline when flag is on */}
          {SHOW_KUDOS_TAGLINE
            ? <EditableKudosTitle initialText={initialText} kudosRef={kudosRef} />
            : <p style={{ fontSize: 17, fontWeight: 700, fontStyle: 'italic', color: 'var(--color-text-primary)', lineHeight: 1.55, textAlign: 'center', margin: 0 }}>{driver.name}</p>
          }

          <div style={{ width: 48, height: 2, background: 'rgba(0,0,0,0.15)', borderRadius: 1 }} />

          {/* Rider quote — primary content */}
          <p style={{
            fontSize: 16,
            fontStyle: 'italic',
            color: 'var(--color-text-primary)',
            lineHeight: 1.65,
            maxWidth: 400,
            margin: 0,
            fontWeight: SHOW_KUDOS_TAGLINE ? 400 : 700,
          }}>
            "{driver.quote}"
          </p>

          <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>— {SHOW_KUDOS_TAGLINE ? driver.riderName : firstName(driver.riderName)} · {formatDate(driver.date)}</span>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', padding: '0 10px', fontSize: 18, lineHeight: 2 }}>
          {frameSide.map((e, i) => <span key={i}>{e}</span>)}
        </div>
      </div>

      {/* Bottom frame row */}
      <div style={{ display: 'flex', justifyContent: 'space-around', padding: '8px 16px', fontSize: 18 }}>
        {frameRow.map((e, i) => <span key={i}>{e}</span>)}
      </div>
    </div>
  )
}

// ── Modal ─────────────────────────────────────────────────────────────────────

export function PrintKudosModal({ driver, onClose }: { driver: Driver; onClose: () => void }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const kudosRef = useRef<HTMLDivElement>(null)

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const selected = KUDOS_EMOJIS[selectedIdx]

  function handlePrint() {
    const currentText = SHOW_KUDOS_TAGLINE
      ? (kudosRef.current?.innerText ?? selected.tagline(driver.name))
      : driver.name
    printKudosCard(driver, selected, currentText)
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          zIndex: 1000,
        }}
      />

      {/* Modal */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '82vw',
          maxWidth: 1050,
          maxHeight: '92vh',
          overflowY: 'auto',
          zIndex: 1001,
          background: 'var(--color-surface)',
          borderRadius: 12,
          boxShadow: '0px 8px 24px rgba(21,22,26,0.18)',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          padding: 24,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text-primary)' }}>Print Kudos</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, border: '1px solid var(--color-border)', background: 'var(--color-surface)', color: 'var(--color-text-secondary)', cursor: 'pointer' }}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Emoji selector */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          {KUDOS_EMOJIS.map((e, i) => (
            <EmojiSelectorButton
              key={i}
              entry={e}
              selected={selectedIdx === i}
              onClick={() => setSelectedIdx(i)}
            />
          ))}
        </div>

        {/* Preview card */}
        <EmojiFramePreview
          emoji={selected}
          driver={driver}
          kudosRef={kudosRef}
        />

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={handlePrint}
            style={{
              height: 36,
              padding: '0 20px',
              borderRadius: 8,
              border: 'none',
              background: 'var(--color-brand)',
              color: '#fff',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              transition: 'opacity 120ms ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.88' }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1' }}
          >
            <PrintIcon />
            Print
          </button>
        </div>
      </div>
    </>
  )
}

// ── Emoji selector button ─────────────────────────────────────────────────────

function EmojiSelectorButton({
  entry,
  selected,
  onClick,
}: {
  entry: KudosEmoji
  selected: boolean
  onClick: () => void
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      aria-label={entry.label}
      title={entry.label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: 56,
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 12,
        border: selected ? '2px solid var(--color-brand)' : '2px solid transparent',
        background: selected ? entry.bg : 'var(--color-surface-overlay)',
        cursor: 'pointer',
        transition: 'border-color 120ms, background 120ms',
        outline: 'none',
      }}
    >
      <span style={{
        fontSize: hovered ? 34 : 26,
        lineHeight: 1,
        display: 'block',
        transition: 'font-size 120ms ease',
      }}>
        {entry.emoji}
      </span>
    </button>
  )
}
