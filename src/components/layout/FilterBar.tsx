import { useState } from 'react'
import { useDateContext } from '@/context/DateContext'
import { DatePickerDropdown } from './DatePickerDropdown'

interface FilterBarProps {
  onExport: () => void
}

export function FilterBar({ onExport }: FilterBarProps) {
  const { label } = useDateContext()
  const [open, setOpen] = useState(false)

  return (
    <div className="relative flex items-center justify-between px-2xl py-md">
      {/* Left: date range picker trigger
          TODO: replace with <DatePresetPicker> from via-react-design-system once installed */}
      <div className="relative">
        <button
          onClick={() => setOpen(v => !v)}
          className={[
            'flex items-center gap-xs px-md py-xs',
            'bg-surface border rounded-md text-sm font-medium text-text-primary',
            'transition-colors',
            open ? 'border-brand' : 'border-border hover:bg-surface-overlay',
          ].join(' ')}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Open date range picker"
        >
          <CalendarIcon />
          <span>{label}</span>
          <ChevronDownIcon rotated={open} />
        </button>

        {open && <DatePickerDropdown onClose={() => setOpen(false)} />}
      </div>

      {/* Right: export CTA */}
      <button
        onClick={onExport}
        className={[
          'flex items-center gap-xs px-md py-xs',
          'bg-brand text-white rounded-md text-sm font-medium',
          'hover:bg-brand-hover transition-colors',
        ].join(' ')}
      >
        Export dashboard
      </button>
    </div>
  )
}

function CalendarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

function ChevronDownIcon({ rotated }: { rotated: boolean }) {
  return (
    <svg
      width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={`transition-transform ${rotated ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
