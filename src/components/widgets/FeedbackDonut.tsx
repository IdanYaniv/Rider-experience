// FeedbackDonut — matches Figma 6354:8435 (Improvement) + 6311:12411 (Positive)
// SVG donut via stroke-dasharray — no Recharts, pixel-perfect center alignment
// cx=cy=90, mid-radius=73 (inner 64, outer 82, ring 18px), starts 12 o'clock
// Number: SVG <text> at (cx, cy) with dominantBaseline="central" — no transforms
// Tooltip: fixed-position div tracked by mouse, same style as RatingDistribution

import { useState } from 'react'
import { WidgetCard } from './WidgetCard'
import type { FeedbackCategory } from '@/data'

// ── Donut geometry ──────────────────────────────────────────────────────────────
const CX = 90
const CY = 90
const INNER_R = 64
const OUTER_R = 82
const MID_R = (INNER_R + OUTER_R) / 2   // 73  — stroke centre
const STROKE_W = OUTER_R - INNER_R       // 18  — ring thickness

// Convert polar angle (degrees, 0 = 12 o'clock, clockwise) to Cartesian
function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg - 90) * (Math.PI / 180)
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

// SVG arc path for a segment — exact angles, no float drift
function arcPath(startDeg: number, endDeg: number): string {
  const s = polar(CX, CY, MID_R, startDeg)
  const e = polar(CX, CY, MID_R, endDeg)
  const large = endDeg - startDeg > 180 ? 1 : 0
  return `M ${s.x} ${s.y} A ${MID_R} ${MID_R} 0 ${large} 1 ${e.x} ${e.y}`
}

// ── Icons ───────────────────────────────────────────────────────────────────────

function FeedbackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 4.5A1.5 1.5 0 0 1 4.5 3h11A1.5 1.5 0 0 1 17 4.5v8A1.5 1.5 0 0 1 15.5 14H7.5L3 17.5V4.5z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
      />
      <circle cx="7" cy="9" r="1" fill="currentColor" />
      <circle cx="10" cy="9" r="1" fill="currentColor" />
      <circle cx="13" cy="9" r="1" fill="currentColor" />
    </svg>
  )
}

function HappyChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3 4.5A1.5 1.5 0 0 1 4.5 3h11A1.5 1.5 0 0 1 17 4.5v8A1.5 1.5 0 0 1 15.5 14H7.5L3 17.5V4.5z"
        stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"
      />
      <path
        d="M7 9.5c.5 1.2 1.5 1.8 3 1.8s2.5-.6 3-1.8"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
      />
    </svg>
  )
}

// ── Widget ──────────────────────────────────────────────────────────────────────

interface FeedbackDonutWidgetProps {
  title: string
  subtitle: string
  icon: 'positive' | 'improvement'
  categories: FeedbackCategory[]
}

interface TooltipState {
  cat: FeedbackCategory
  x: number
  y: number
}

export function FeedbackDonutWidget({ title, subtitle, icon, categories }: FeedbackDonutWidgetProps) {
  const total = categories.reduce((s, c) => s + c.count, 0)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [tooltip, setTooltip] = useState<TooltipState | null>(null)

  // Precompute each segment's start/end angle (0° = 12 o'clock, clockwise)
  let accumulated = 0
  const segments = categories.map(cat => {
    const span = (cat.count / total) * 360
    const startDeg = accumulated
    const endDeg = accumulated + span
    accumulated += span
    return { cat, startDeg, endDeg }
  })

  return (
    <WidgetCard
      title={title}
      subtitle={subtitle}
      icon={icon === 'positive' ? <HappyChatIcon /> : <FeedbackIcon />}
      bodyStyle={{ padding: 0 }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

        {/* ── Donut — flex:1 fills all space above the list ── */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          minHeight: 0,
        }}>
          <svg width={180} height={180} viewBox="0 0 180 180">

            {/* Segments — path arcs from exact startDeg to endDeg, no float drift */}
            {segments.map(({ cat, startDeg, endDeg }) => (
              <path
                key={cat.id}
                d={arcPath(startDeg, endDeg)}
                fill="none"
                stroke={cat.color}
                strokeWidth={STROKE_W}
                strokeLinecap="butt"
                style={{ cursor: 'pointer' }}
                onMouseEnter={e => {
                  setHoveredId(cat.id)
                  setTooltip({ cat, x: e.clientX, y: e.clientY })
                }}
                onMouseMove={e => {
                  setTooltip(t => t ? { ...t, x: e.clientX, y: e.clientY } : null)
                }}
                onMouseLeave={() => {
                  setHoveredId(null)
                  setTooltip(null)
                }}
              />
            ))}

            {/* Total label — SVG text at exact (cx, cy), no CSS transforms */}
            <text
              x={CX}
              y={CY}
              textAnchor="middle"
              dominantBaseline="central"
              style={{
                fontSize: 16,
                fontWeight: 600,
                fill: '#42474f',
                fontFamily: 'Inter, sans-serif',
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >
              {total.toLocaleString()}
            </text>
          </svg>
        </div>

        {/* ── Divider ── */}
        <div style={{ height: 1, background: 'var(--color-border)', flexShrink: 0 }} />

        {/* ── Category list ── */}
        <div style={{ flexShrink: 0, overflowY: 'auto' }}>
          {categories.map((cat, i) => (
            <div
              key={cat.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 16px',
                borderBottom: i < categories.length - 1 ? '1px solid var(--color-border)' : 'none',
                background: hoveredId === cat.id ? 'var(--color-surface-overlay)' : 'transparent',
                transition: 'background 120ms ease',
              }}
            >
              {/* Left: badge + label */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>

                {/* Badge: 24×24 layered — 15% opacity bg + 12×12 inner square */}
                <div style={{ position: 'relative', width: 24, height: 24, borderRadius: 6, flexShrink: 0 }}>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 6,
                    background: cat.color,
                    opacity: 0.15,
                  }} />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <span style={{
                      display: 'inline-block',
                      width: 12,
                      height: 12,
                      borderRadius: 3,
                      background: cat.color,
                    }} />
                  </div>
                </div>

                {/* Label */}
                <span style={{
                  fontSize: 14,
                  lineHeight: '20px',
                  color: '#42474f',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}>
                  {cat.label}
                </span>
              </div>

              {/* Count */}
              <span style={{
                fontSize: 14,
                lineHeight: '20px',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                flexShrink: 0,
                paddingLeft: 8,
              }}>
                {cat.count.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tooltip — fixed position, escapes card's overflow:hidden ── */}
      {tooltip && (
        <div
          style={{
            position: 'fixed',
            top: tooltip.y - 20,
            left: tooltip.x + 16,
            zIndex: 50,
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 8,
            boxShadow: '0px 5px 10px rgba(21,22,26,0.15)',
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            minWidth: 160,
            pointerEvents: 'none',
          }}
        >
          <span style={{
            display: 'inline-block',
            width: 12,
            height: 12,
            borderRadius: 4,
            background: tooltip.cat.color,
            flexShrink: 0,
          }} />
          <span style={{ fontSize: 12, lineHeight: '16px', color: 'var(--color-text-secondary)', flex: 1 }}>
            {tooltip.cat.label}
          </span>
          <span style={{ fontSize: 12, lineHeight: '16px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            {tooltip.cat.count.toLocaleString()}
          </span>
        </div>
      )}
    </WidgetCard>
  )
}
