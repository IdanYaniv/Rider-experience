// Via product shell top bar — matches (VOC-NAV 📐) top bar from Figma
// Height: 56px | Left: breadcrumb | Center: VOC Search | Right: time

import { useState, useEffect } from 'react'
import { NAV_WIDTH } from '@/components/layout/LeftNav'

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function useCurrentTime() {
  const [time, setTime] = useState(() => formatTime(new Date()))
  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(new Date())), 60_000)
    return () => clearInterval(id)
  }, [])
  return time
}

function formatTime(d: Date) {
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

export function PageHeader() {
  const time = useCurrentTime()

  return (
    <header
      className="fixed top-0 right-0 z-10 flex items-center"
      style={{
        left: NAV_WIDTH,
        height: 56,
        background: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
        padding: '0 24px',
        gap: 24,
      }}
    >
      {/* Left: breadcrumb */}
      <span style={{ fontSize: 13, color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', flexShrink: 0 }}>
        Analytics
      </span>

      {/* Center: VOC Search */}
      <div
        className="flex items-center gap-2 flex-1"
        style={{
          maxWidth: 480,
          margin: '0 auto',
          height: 36,
          padding: '0 12px',
          background: 'var(--color-surface-overlay)',
          border: '1px solid var(--color-border)',
          borderRadius: 8,
          color: 'var(--color-text-secondary)',
        }}
      >
        <SearchIcon />
        <span style={{ fontSize: 14 }}>VOC Search</span>
      </div>

      {/* Right: time */}
      <span style={{ fontSize: 13, color: 'var(--color-text-secondary)', whiteSpace: 'nowrap', flexShrink: 0 }}>
        {time}
      </span>
    </header>
  )
}
