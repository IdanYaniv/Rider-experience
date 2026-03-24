// ViaSearch — dedicated search UI, matches Via React Design System
// VOC tokens: stroke.weak, text.disabled, radius 8px, 36px height

import { useState, useCallback } from 'react'
import { SearchIcon } from '@/components/icons/VocIcons'

interface ViaSearchProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
  error?: boolean
  width?: number
  dataTestId?: string
  ariaLabel?: string
}

export function ViaSearch({
  placeholder = 'Search rider or driver',
  value: controlledValue,
  onChange,
  disabled = false,
  error = false,
  width = 260,
  dataTestId = 'via-search',
  ariaLabel = 'Search',
}: ViaSearchProps) {
  const [internalValue, setInternalValue] = useState('')
  const [focused, setFocused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const value = controlledValue !== undefined ? controlledValue : internalValue
  const isControlled = controlledValue !== undefined

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.value
      if (!isControlled) setInternalValue(next)
      onChange?.(next)
    },
    [isControlled, onChange]
  )

  const handleClear = useCallback(() => {
    if (!isControlled) setInternalValue('')
    onChange?.('')
  }, [isControlled, onChange])

  const hasValue = value.length > 0
  const borderColor = error
    ? 'var(--color-error)'
    : focused
      ? 'var(--color-brand)'
      : hovered
        ? 'var(--color-text-disabled)'
        : 'var(--color-border)'
  const boxShadow = focused ? '0 0 0 1px var(--color-brand)' : 'none'

  return (
    <div
      className="flex items-center"
      style={{
        width,
        height: 36,
        padding: '0 8px 0 12px',
        gap: 8,
        border: `1px solid ${borderColor}`,
        borderRadius: 8,
        background: disabled ? 'var(--color-surface-overlay)' : 'var(--color-surface)',
        boxShadow,
        transition: 'border-color 0.15s, box-shadow 0.15s',
        cursor: disabled ? 'not-allowed' : 'text',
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
        type="search"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="flex-1 min-w-0 border-0 bg-transparent outline-none text-[14px] placeholder:text-[var(--color-text-disabled)] disabled:cursor-not-allowed disabled:opacity-60"
        style={{ color: 'var(--color-text-primary)', lineHeight: '20px' }}
      />
      {hasValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="flex items-center justify-center shrink-0 w-6 h-6 rounded border-0 cursor-pointer text-[var(--color-text-disabled)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-overlay)] transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  )
}
