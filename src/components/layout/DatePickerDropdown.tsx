import { useRef, useEffect } from 'react'
import { useDateContext } from '@/context/DateContext'
import type { DatePreset } from '@/data'

interface DatePickerDropdownProps {
  onClose: () => void
}

const PRESETS: { value: DatePreset; label: string }[] = [
  { value: 'today',     label: 'Today' },
  { value: 'yesterday', label: 'Yesterday' },
  { value: '7d',        label: 'Last 7 days' },
  { value: '30d',       label: 'Last 30 days' },
  { value: '3m',        label: 'Last 3 months' },
  { value: '6m',        label: 'Last 6 months' },
]

export function DatePickerDropdown({ onClose }: DatePickerDropdownProps) {
  const { preset, setPreset, setCustomRange } = useDateContext()
  const ref = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [onClose])

  function handlePreset(value: DatePreset) {
    setPreset(value)
    onClose()
  }

  function handleCustomApply(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const from = fd.get('from') as string
    const to = fd.get('to') as string
    if (from && to && from <= to) {
      setCustomRange(from, to)
      onClose()
    }
  }

  return (
    <div
      ref={ref}
      className={[
        'absolute top-full left-0 mt-xs z-50 w-56',
        'bg-surface border border-border rounded-lg shadow-dropdown',
        'overflow-hidden',
      ].join(' ')}
      role="dialog"
      aria-label="Select date range"
    >
      {/* Presets */}
      <div className="py-xs">
        {PRESETS.map(p => (
          <button
            key={p.value}
            onClick={() => handlePreset(p.value)}
            className={[
              'w-full text-left px-md py-xs text-sm transition-colors',
              preset === p.value
                ? 'bg-brand-subtle text-brand font-medium'
                : 'text-text-primary hover:bg-surface-overlay',
            ].join(' ')}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Custom range */}
      <div className="border-t border-border px-md py-sm">
        <p className="text-xs font-medium text-text-secondary mb-xs">Custom range</p>
        <form onSubmit={handleCustomApply} className="flex flex-col gap-xs">
          <div className="flex items-center gap-xs">
            <label className="text-xs text-text-secondary w-8">From</label>
            <input
              type="date"
              name="from"
              className="flex-1 text-xs border border-border rounded px-xs py-[3px] text-text-primary bg-surface focus:outline-none focus:border-brand"
            />
          </div>
          <div className="flex items-center gap-xs">
            <label className="text-xs text-text-secondary w-8">To</label>
            <input
              type="date"
              name="to"
              className="flex-1 text-xs border border-border rounded px-xs py-[3px] text-text-primary bg-surface focus:outline-none focus:border-brand"
            />
          </div>
          <button
            type="submit"
            className="mt-xs w-full bg-brand text-white text-xs font-medium rounded py-xs hover:bg-brand-hover transition-colors"
          >
            Apply
          </button>
        </form>
      </div>
    </div>
  )
}
