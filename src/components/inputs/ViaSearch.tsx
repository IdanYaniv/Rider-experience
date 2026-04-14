// ViaSearch — DS-compliant search input with autocomplete suggestions
// Matches Via React Design System ViaSearch/suggestions spec
// Storybook: https://clex.pages.ridewithvia.dev/vocx/via-react-design-system/latest/?path=/story/components-inputs-viasearch--suggestions

import { useState, useCallback, useRef, useEffect } from 'react'
import { SearchIcon } from '@/components/icons/VocIcons'

const MAX_SUGGESTIONS = 8

interface ViaSearchProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSelectSuggestion?: (name: string) => void
  suggestions?: string[]
  disabled?: boolean
  error?: boolean
  width?: number
  dataTestId?: string
  ariaLabel?: string
}

// Renders the matching part of text in brand blue, rest normal
function HighlightedText({ text, query }: { text: string; query: string }) {
  if (!query) return <>{text}</>
  const idx = text.toLowerCase().indexOf(query.toLowerCase())
  if (idx === -1) return <>{text}</>
  return (
    <>
      {text.slice(0, idx)}
      <span style={{ color: 'var(--color-brand)', fontWeight: 600 }}>
        {text.slice(idx, idx + query.length)}
      </span>
      {text.slice(idx + query.length)}
    </>
  )
}

export function ViaSearch({
  placeholder = 'Search rider or driver',
  value: controlledValue,
  onChange,
  onSelectSuggestion,
  suggestions = [],
  disabled = false,
  error = false,
  width = 260,
  dataTestId = 'via-search',
  ariaLabel = 'Search',
}: ViaSearchProps) {
  const [internalValue, setInternalValue] = useState('')
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [hoveredIdx, setHoveredIdx] = useState<number>(-1)
  const wrapperRef = useRef<HTMLDivElement>(null)

  const value = controlledValue !== undefined ? controlledValue : internalValue
  const isControlled = controlledValue !== undefined

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.value
      if (!isControlled) setInternalValue(next)
      onChange?.(next)
      setHoveredIdx(-1)
    },
    [isControlled, onChange],
  )

  const handleClear = useCallback(() => {
    if (!isControlled) setInternalValue('')
    onChange?.('')
    onSelectSuggestion?.('')
    setHoveredIdx(-1)
  }, [isControlled, onChange, onSelectSuggestion])

  const handleSelect = useCallback(
    (name: string) => {
      if (!isControlled) setInternalValue(name)
      onChange?.(name)
      onSelectSuggestion?.(name)
      setHoveredIdx(-1)
    },
    [isControlled, onChange, onSelectSuggestion],
  )

  // Close dropdown on outside click
  useEffect(() => {
    if (!focused) return
    function onMouseDown(e: MouseEvent) {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setFocused(false)
      }
    }
    document.addEventListener('mousedown', onMouseDown)
    return () => document.removeEventListener('mousedown', onMouseDown)
  }, [focused])

  const hasValue = value.length > 0
  const query = value.trim()

  const filteredSuggestions = query.length > 0
    ? suggestions
        .filter(s => s.toLowerCase().includes(query.toLowerCase()))
        .slice(0, MAX_SUGGESTIONS)
    : []

  const showDropdown = focused && filteredSuggestions.length > 0

  const borderColor = error
    ? 'var(--color-error, #D92D20)'
    : focused
      ? 'var(--color-brand)'
      : hovered
        ? 'var(--color-text-disabled)'
        : 'var(--color-border)'
  const boxShadow = focused ? '0 0 0 1px var(--color-brand)' : 'none'

  return (
    <div ref={wrapperRef} style={{ position: 'relative', width }}>
      {/* Input row */}
      <div
        className="flex items-center"
        style={{
          width: '100%',
          height: 36,
          padding: '0 8px 0 12px',
          gap: 8,
          border: `1px solid ${borderColor}`,
          borderRadius: showDropdown ? '8px 8px 0 0' : 8,
          background: disabled ? 'var(--color-surface-overlay)' : 'var(--color-surface)',
          boxShadow,
          transition: 'border-color 0.15s, box-shadow 0.15s',
          cursor: disabled ? 'not-allowed' : 'text',
          boxSizing: 'border-box',
        }}
        data-testid={dataTestId}
        onMouseEnter={() => !disabled && setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <SearchIcon
          style={{ width: 20, height: 20, flexShrink: 0, color: 'var(--color-text-disabled)' }}
          aria-hidden
        />
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          autoComplete="off"
          onFocus={() => setFocused(true)}
          className="flex-1 min-w-0 border-0 bg-transparent outline-none text-[14px] placeholder:text-[var(--color-text-disabled)] disabled:cursor-not-allowed disabled:opacity-60"
          style={{ color: 'var(--color-text-primary)', lineHeight: '20px' }}
        />
        {hasValue && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="flex items-center justify-center shrink-0 w-6 h-6 rounded border-0 cursor-pointer text-[var(--color-text-disabled)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-overlay)] transition-colors"
            style={{ background: 'transparent' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showDropdown && (
        <div
          role="listbox"
          aria-label="Suggestions"
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 100,
            background: 'var(--color-surface)',
            border: `1px solid ${borderColor}`,
            borderTop: 'none',
            borderRadius: '0 0 8px 8px',
            boxShadow: '0px 8px 12px rgba(21,22,26,0.15)',
            overflow: 'hidden',
          }}
        >
          {filteredSuggestions.map((name, i) => (
            <div
              key={name}
              role="option"
              aria-selected={false}
              onMouseDown={e => {
                // mousedown before blur so click registers
                e.preventDefault()
                handleSelect(name)
                setFocused(false)
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(-1)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 12px',
                fontSize: 14,
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
                background: hoveredIdx === i ? 'var(--color-surface-overlay)' : 'transparent',
                transition: 'background 80ms ease',
                userSelect: 'none',
              }}
            >
              {/* Search icon prefix per DS spec */}
              <SearchIcon
                style={{ width: 16, height: 16, flexShrink: 0, color: 'var(--color-text-disabled)' }}
                aria-hidden
              />
              <HighlightedText text={name} query={query} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
