// Print Kudos Modal — triggered from TopDrivers widget
// Emoji selector → pastel bg + emoji frame → AI kudos sentence (editable) → A4 print

import { useState, useRef, useEffect, useCallback } from 'react'
import Anthropic from '@anthropic-ai/sdk'
import type { Driver } from '@/data'

// ── Emoji config ──────────────────────────────────────────────────────────────

interface KudosEmoji {
  emoji: string
  label: string
  bg: string
  frameEmojis: [string, string, string]
  tone: string
}

const KUDOS_EMOJIS: KudosEmoji[] = [
  { emoji: '⭐', label: 'Star',    bg: '#FFFDE7', frameEmojis: ['✨', '🌟', '⭐'], tone: 'a shining star — brilliant, radiant, and outstanding' },
  { emoji: '❤️', label: 'Heart',   bg: '#FFE4E6', frameEmojis: ['💙', '❤️', '😊'], tone: 'warm-hearted and deeply caring — someone whose humanity shines through' },
  { emoji: '🦄', label: 'Unicorn', bg: '#F3E8FF', frameEmojis: ['✨', '🌟', '🦄'], tone: 'a rare and magical find — one-of-a-kind and impossible to replicate' },
  { emoji: '👑', label: 'Crown',   bg: '#FEF3C7', frameEmojis: ['⭐', '✨', '👑'], tone: 'royalty-level service — the gold standard, leading by example' },
  { emoji: '🐐', label: 'GOAT',    bg: '#E8F5E9', frameEmojis: ['🤝', '⭐', '🐐'], tone: 'the Greatest Of All Time — legendary, unmatched, the very best' },
  { emoji: '🙌', label: 'Praise',  bg: '#FFF3E0', frameEmojis: ['✋', '🤝', '🙌'], tone: 'worthy of a standing ovation — truly deserving of recognition and applause' },
  { emoji: '🥰', label: 'Love',    bg: '#FFF0F3', frameEmojis: ['💙', '❤️', '😊'], tone: 'beloved and cherished — going far beyond duty with genuine affection' },
]

// Varied fallback templates (offline / no API key)
const FALLBACK_TEMPLATES = [
  (d: Driver, e: KudosEmoji) => `${d.riderName} experienced something truly ${e.tone.split('—')[0].trim()} — the kind of ride that makes transit feel human again.`,
  (d: Driver, e: KudosEmoji) => `${d.riderName}'s kind words say it all: this is what ${e.tone.split('—')[0].trim()} service looks like in action.`,
  (d: Driver, e: KudosEmoji) => `A moment worth celebrating — ${d.riderName} rode with someone who is truly ${e.tone.split('—')[0].trim()}.`,
  (d: Driver, e: KudosEmoji) => `${d.riderName} said it best: this driver's dedication and care make every ride feel ${e.tone.split('—')[0].trim()}.`,
  (d: Driver, e: KudosEmoji) => `${d.riderName} experienced the difference that a ${e.tone.split('—')[0].trim()} driver makes — and wanted the whole team to know.`,
]

function formatDate(isoDate: string) {
  return new Date(isoDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

// ── AI generation ─────────────────────────────────────────────────────────────

async function generateKudosSentence(
  driver: Driver,
  emojiEntry: KudosEmoji,
  variation: number,
): Promise<string> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!apiKey) throw new Error('VITE_ANTHROPIC_API_KEY is not set')

  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true })

  const variationInstructions = [
    "Lead with the impact the rider felt.",
    "Open with the date as a milestone moment.",
    "Start with a metaphor that matches the theme's tone.",
    "Open with the rider's name expressing gratitude.",
    "Lead with the specific thing the driver did well.",
  ]
  const variationSeed = variationInstructions[(variation - 1) % variationInstructions.length]

  const prompt = `Generate a warm, celebratory kudos sentence for a transit driver.

Rider's feedback: "${driver.quote}"
Rider name: ${driver.riderName}
Date: ${formatDate(driver.date)}
Kudos theme: "${emojiEntry.label}" — write as if this person is ${emojiEntry.tone}.

Rules:
- ONE sentence only
- Do NOT include the driver's name (it is displayed separately above this text)
- Naturally incorporate: what the driver specifically did well (from the feedback) and the rider's name
- Let the "${emojiEntry.label}" theme subtly shape the language — don't force the word in, let it breathe through the tone
- Structure hint: ${variationSeed}
- Make it feel like a genuine public recognition award

Output only the sentence. Nothing else.`

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 200,
    messages: [{ role: 'user', content: prompt }],
  })

  return message.content[0].type === 'text' ? message.content[0].text.trim() : ''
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
    .driver-name { font-size: 32px; font-weight: 900; color: #222429; }
    .kudos-text { font-size: 22px; font-weight: 700; font-style: italic; color: #222429; line-height: 1.5; max-width: 520px; }
    .rider-quote { font-size: 14px; font-style: italic; color: #222429; line-height: 1.6; max-width: 420px; }
    .meta { font-size: 14px; color: #6C7380; display: flex; flex-direction: column; gap: 4px; }
    .divider { width: 60px; height: 2px; background: rgba(0,0,0,0.15); margin: 0 auto; }
  </style>
</head>
<body>
  <div class="card">
    <div class="frame-row">${frameRow}</div>
    <div class="middle">
      <div class="frame-col">${frameSide.map(e => `<span>${e}</span>`).join('')}</div>
      <div class="content">
        <span class="hero-emoji">${emoji.emoji}</span>
        <div class="driver-name">${driver.name}</div>
        <div class="kudos-text">${kudosText}</div>
        <div class="divider"></div>
        <div class="rider-quote">"${driver.quote}"</div>
        <div class="meta">
          <span>— ${driver.riderName}</span>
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

// ── Pencil icon ────────────────────────────────────────────────────────────────

function PencilIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M11.5 2.5a1.414 1.414 0 0 1 2 2L5 13H3v-2L11.5 2.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ── Frame preview (modal) ─────────────────────────────────────────────────────

function EmojiFramePreview({
  emoji,
  driver,
  kudosText,
  loading,
  kudosRef,
}: {
  emoji: KudosEmoji
  driver: Driver
  kudosText: string
  loading: boolean
  kudosRef: React.RefObject<HTMLDivElement | null>
}) {
  const frameRow  = Array.from({ length: 18 }, (_, i) => emoji.frameEmojis[i % 3])
  const frameSide = Array.from({ length: 8  }, (_, i) => emoji.frameEmojis[i % 3])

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
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '24px 16px', gap: 14 }}>

          {/* Hero emoji */}
          <span style={{ fontSize: 72, lineHeight: 1 }}>{emoji.emoji}</span>

          {/* Driver name — top of text hierarchy */}
          <span style={{ fontSize: 22, fontWeight: 900, color: '#222429' }}>{driver.name}</span>

          {/* AI kudos sentence — below driver name, no driver name in copy */}
          {loading ? (
            <div style={{ width: '63%', height: 88, borderRadius: 8, background: 'rgba(0,0,0,0.08)', animation: 'pulse 1.2s ease-in-out infinite' }} />
          ) : (
            <div style={{ position: 'relative', width: '63%', height: 88, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/*
                key={kudosText} forces a remount when AI generates new text,
                so the div always initialises with the correct content.
                User edits only mutate DOM innerText (not kudosText state),
                so edits are preserved between renders.
              */}
              <div
                key={kudosText}
                ref={(el) => {
                  kudosRef.current = el
                  if (el) el.innerText = kudosText
                }}
                contentEditable
                suppressContentEditableWarning
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  fontStyle: 'italic',
                  color: '#222429',
                  lineHeight: 1.55,
                  outline: 'none',
                  borderRadius: 6,
                  padding: '4px 24px 4px 6px',
                  cursor: 'text',
                  transition: 'background 120ms',
                  textAlign: 'center',
                  width: '100%',
                  overflow: 'hidden',
                }}
                onFocus={e => { (e.currentTarget as HTMLDivElement).style.background = 'rgba(0,0,0,0.04)' }}
                onBlur={e => { (e.currentTarget as HTMLDivElement).style.background = 'transparent' }}
              />
              {/* Pencil — always visible, signals editability without a border */}
              <span
                title="Click to edit"
                style={{
                  position: 'absolute',
                  top: 6,
                  right: 4,
                  color: 'var(--color-text-disabled)',
                  display: 'flex',
                  pointerEvents: 'none',
                }}
              >
                <PencilIcon />
              </span>
            </div>
          )}

          <div style={{ width: 48, height: 2, background: 'rgba(0,0,0,0.15)', borderRadius: 1 }} />

          {/* Rider quote — DS primary color for legibility */}
          <p style={{ fontSize: 13, color: 'var(--color-text-primary)', lineHeight: 1.6, maxWidth: 380, margin: 0, fontStyle: 'italic' }}>
            "{driver.quote}"
          </p>

          <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>— {driver.riderName}</span>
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

// ── Icons ─────────────────────────────────────────────────────────────────────

function DiceIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="13" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="5" cy="5" r="1" fill="currentColor"/>
      <circle cx="11" cy="5" r="1" fill="currentColor"/>
      <circle cx="8" cy="8" r="1" fill="currentColor"/>
      <circle cx="5" cy="11" r="1" fill="currentColor"/>
      <circle cx="11" cy="11" r="1" fill="currentColor"/>
    </svg>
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

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

// ── Modal ─────────────────────────────────────────────────────────────────────

export function PrintKudosModal({ driver, onClose }: { driver: Driver; onClose: () => void }) {
  const [selectedIdx, setSelectedIdx]   = useState(0)
  const [kudosText,   setKudosText]     = useState('')
  const [loading,     setLoading]       = useState(true)
  const kudosRef     = useRef<HTMLDivElement>(null)
  const variationRef = useRef(0)
  // Prevents the emoji-change effect from double-firing on initial mount
  const isFirstMount = useRef(true)

  const selected = KUDOS_EMOJIS[selectedIdx]

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const generate = useCallback((emojiIdx: number) => {
    const emojiEntry = KUDOS_EMOJIS[emojiIdx]
    variationRef.current += 1
    const variation = variationRef.current
    setLoading(true)
    generateKudosSentence(driver, emojiEntry, variation)
      .then(text => {
        setKudosText(text)
        setLoading(false)
      })
      .catch(() => {
        // Varied offline fallback so regenerate still feels responsive without an API key
        const fallback = FALLBACK_TEMPLATES[(variation - 1) % FALLBACK_TEMPLATES.length]
        setKudosText(fallback(driver, emojiEntry))
        setLoading(false)
      })
  }, [driver])

  // Generate on open with initial emoji
  useEffect(() => { generate(0) }, [generate])

  // Re-generate when emoji changes (skip first mount — initial generate handles it)
  useEffect(() => {
    if (isFirstMount.current) { isFirstMount.current = false; return }
    generate(selectedIdx)
  }, [selectedIdx, generate])

  function handlePrint() {
    const currentText = kudosRef.current?.innerText ?? kudosText
    printKudosCard(driver, selected, currentText)
  }

  return (
    <>
      {/* Backdrop — DS light overlay: white + blur */}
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
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text-primary)' }}>Print Kudos</h2>
            </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, border: '1px solid var(--color-border)', background: 'var(--color-surface)', color: 'var(--color-text-secondary)', cursor: 'pointer' }}
          >
            <CloseIcon />
          </button>
        </div>

        {/* Emoji selector — hover scales emoji up */}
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
          kudosText={kudosText}
          loading={loading}
          kudosRef={kudosRef}
        />

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Regenerate — DS secondary ghost with hover */}
          <RegenerateButton onClick={() => generate(selectedIdx)} disabled={loading} />

          {/* Print */}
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

// ── Emoji selector button (hover scales emoji) ─────────────────────────────────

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

// ── Regenerate button (DS secondary ghost with hover) ─────────────────────────

function RegenerateButton({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        height: 36,
        padding: '0 14px',
        borderRadius: 8,
        border: '1px solid var(--color-border)',
        background: hovered && !disabled ? 'var(--color-surface-overlay)' : 'var(--color-surface)',
        color: disabled ? 'var(--color-text-disabled)' : 'var(--color-text-secondary)',
        fontSize: 13,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'background 120ms ease',
      }}
    >
      <DiceIcon />
      Regenerate kudos
    </button>
  )
}
