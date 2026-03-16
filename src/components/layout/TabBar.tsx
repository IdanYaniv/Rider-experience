// Tab navigation: Rider Sentiment | Rider Complaint Cases
// Via DS component: will use Tabs once DS is installed

export type DashboardTab = 'sentiment' | 'complaints'

interface TabBarProps {
  activeTab: DashboardTab
  onTabChange: (tab: DashboardTab) => void
}

export function TabBar({ activeTab, onTabChange }: TabBarProps) {
  return (
    <nav
      className="flex items-end border-b border-border px-2xl"
      role="tablist"
      aria-label="Dashboard sections"
    >
      <Tab
        label="Rider sentiment"
        badge="4.80"
        active={activeTab === 'sentiment'}
        onClick={() => onTabChange('sentiment')}
      />
      <Tab
        label="Rider complaint cases"
        badge="9"
        active={activeTab === 'complaints'}
        onClick={() => onTabChange('complaints')}
      />
    </nav>
  )
}

interface TabProps {
  label: string
  badge?: string
  active: boolean
  onClick: () => void
}

function Tab({ label, badge, active, onClick }: TabProps) {
  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={[
        'relative flex items-center gap-xs pb-sm pt-sm mr-lg text-sm font-medium',
        'border-b-2 -mb-px transition-colors',
        active
          ? 'border-text-primary text-text-primary'
          : 'border-transparent text-text-secondary hover:text-text-primary',
      ].join(' ')}
    >
      {label}
      {badge && (
        <span
          className={[
            'text-xs font-medium px-xs py-[2px] rounded-full',
            active
              ? 'bg-text-primary text-surface'
              : 'bg-surface-overlay text-text-secondary',
          ].join(' ')}
        >
          {badge}
        </span>
      )}
    </button>
  )
}
