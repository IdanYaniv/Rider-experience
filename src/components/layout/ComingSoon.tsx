// Empty state for tabs not yet implemented (Rider Complaint Cases)
export function ComingSoon({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-3xl text-center">
      <p className="text-base font-medium text-text-primary mb-xs">{label}</p>
      <p className="text-sm text-text-secondary">This section is coming in a future release.</p>
    </div>
  )
}
