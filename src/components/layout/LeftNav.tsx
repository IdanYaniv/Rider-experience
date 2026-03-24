// Left Nav — production VOC structure (gstg-bki.voc.ridewithvia.com)
// Collapsed by default, expands on hover. Analytics selected.

import { useState } from 'react'
import {
  ViaLogoIcon,
  ViaTextLogo,
  NotificationsIcon,
  HubIcon,
  RidePlanIcon,
  SupplyStudioIcon,
  UsersIcon,
  RidesIcon,
  DriversIcon,
  FleetManagementIcon,
  MapsIcon,
  AnalyticsIcon,
  MarketplaceIcon,
  ConfigurationsIcon,
  SupportIcon,
  RemixIcon,
} from '@/components/icons/VocIcons'

export const NAV_WIDTH = 64
const NAV_WIDTH_EXPANDED = 256

// Production order — top-level menu items
const NAV_ITEMS: { id: string; label: string; href: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>> }[] = [
  { id: 'notifications', label: 'Notifications', href: '#', icon: NotificationsIcon },
  { id: 'service-view', label: 'Hub', href: '/hub', icon: HubIcon },
  { id: 'planning-ride-planner', label: 'Ride Plan', href: '/planning/ride-planner', icon: RidePlanIcon },
  { id: 'supply-studio', label: 'Supply Studio', href: '/supply-studio', icon: SupplyStudioIcon },
  { id: 'riders', label: 'Users', href: '#', icon: UsersIcon },
  { id: 'rides', label: 'Rides', href: '#', icon: RidesIcon },
  { id: 'drivers', label: 'Drivers', href: '#', icon: DriversIcon },
  { id: 'fleet-management', label: 'Fleet Management', href: '#', icon: FleetManagementIcon },
  { id: 'maps', label: 'Maps', href: '#', icon: MapsIcon },
  { id: 'analytics', label: 'Analytics', href: '/analytics/reports', icon: AnalyticsIcon },
  { id: 'marketplace', label: 'Marketplace', href: '#', icon: MarketplaceIcon },
  { id: 'conf', label: 'Configurations', href: '#', icon: ConfigurationsIcon },
  { id: 'support', label: 'Support', href: '#', icon: SupportIcon },
]

const ACTIVE_NAV_ID = 'analytics'

const ICON_SIZE = 24

function NavItem({
  id,
  label,
  href,
  icon: Icon,
  isActive,
  hasBadge,
  isExpanded,
}: {
  id: string
  label: string
  href: string
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>
  isActive: boolean
  hasBadge?: boolean
  isExpanded: boolean
}) {
  const content = (
    <>
      <span className="relative shrink-0 flex items-center justify-center" style={{ width: ICON_SIZE, height: ICON_SIZE }}>
        <Icon style={{ width: ICON_SIZE, height: ICON_SIZE, color: 'currentColor' }} />
        {hasBadge && (
          <span
            aria-hidden
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#DA3939',
            }}
          />
        )}
      </span>
      {isExpanded && (
        <span style={{ fontSize: 14, fontWeight: 600 }} className="whitespace-nowrap overflow-hidden">
          {label}
        </span>
      )}
    </>
  )

  const baseClass =
    `flex items-center gap-3 w-full px-3 py-2 rounded-lg border-0 cursor-pointer transition-colors no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 ${isExpanded ? 'justify-start text-left' : 'justify-center'}`
  const activeClass = isActive ? 'bg-[var(--color-brand-subtle)]' : 'hover:bg-[var(--color-surface-overlay)]'
  const colorClass = isActive
    ? 'text-[var(--color-brand)]'
    : 'text-[var(--color-text-disabled)] hover:text-[var(--color-text-secondary)]'

  if (href === '#') {
    return (
      <li role="none">
        <div
          role="menuitem"
          data-testid={id === 'notifications' ? 'notifications-menu-button' : `menu-button-${id}`}
          tabIndex={0}
          className={`${baseClass} ${activeClass} ${colorClass}`}
        >
          {content}
        </div>
      </li>
    )
  }

  return (
    <li role="none">
      <a
        href={href}
        role="menuitem"
        data-testid={`menu-button-${id}`}
        tabIndex={0}
        aria-current={isActive ? 'page' : undefined}
        className={`${baseClass} ${activeClass} ${colorClass}`}
      >
        {content}
      </a>
    </li>
  )
}

export function LeftNav() {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <nav
      data-testid="nav-menu"
      className="fixed top-0 left-0 h-full z-20 flex flex-col bg-white transition-[width] duration-200 ease-out"
      style={{
        width: isExpanded ? NAV_WIDTH_EXPANDED : NAV_WIDTH,
        boxShadow: '1px 0 0 0 var(--color-border)',
      }}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      aria-label="Main navigation"
    >
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* MenuHeader — Via logo tile / lockup */}
        <div className="shrink-0 px-2 pt-2 pb-2 flex justify-start">
          <a
            href="/"
            aria-label="VOC Home"
            data-testid="header-homepage-button"
            className="flex items-center justify-center no-underline hover:opacity-90 transition-[width,transform,gap] duration-200 ease-out"
            style={{
              width: isExpanded ? 80 : 40,
              height: 40,
              background: '#00A8E2',
              borderRadius: '2px 12px 2px 12px',
              color: '#fff',
              gap: isExpanded ? 4 : 0,
              transform: `translateX(${isExpanded ? 0 : 4}px)`,
            }}
          >
            <ViaLogoIcon style={{ width: 24, height: 24, color: '#FFFFFF', flexShrink: 0 }} />
            <span
              style={{
                display: 'inline-flex',
                overflow: 'hidden',
                maxWidth: isExpanded ? 36 : 0,
                opacity: isExpanded ? 1 : 0,
                transition: 'max-width 200ms ease-out, opacity 160ms ease-out',
                whiteSpace: 'nowrap',
              }}
            >
              <ViaTextLogo style={{ width: 36, height: 16, color: '#FFFFFF', flexShrink: 0 }} />
            </span>
          </a>
        </div>

        {/* MenuContent — menubar */}
        <ul
          role="menubar"
          className="flex-1 flex flex-col gap-0.5 overflow-y-auto px-2 py-2 min-h-0"
        >
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.id}
              id={item.id}
              label={item.label}
              href={item.href}
              icon={item.icon}
              isActive={item.id === ACTIVE_NAV_ID}
              hasBadge={item.id === 'notifications'}
              isExpanded={isExpanded}
            />
          ))}
        </ul>

        {/* MenuFooter — Remix, divider, user */}
        <div className="shrink-0 px-2 pb-4">
          <ul role="none" className="flex flex-col gap-0">
            <li role="none">
              <a
                href="https://remix.ridewithvia.com"
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                data-testid="menu-button-go-to-remix"
                className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg border-0 cursor-pointer no-underline hover:bg-[var(--color-surface-overlay)] transition-colors text-[var(--color-text-disabled)] hover:text-[var(--color-text-secondary)] ${isExpanded ? 'justify-start' : 'justify-center'}`}
              >
                <RemixIcon style={{ width: ICON_SIZE, height: ICON_SIZE }} />
                {isExpanded && <span style={{ fontSize: 14, fontWeight: 600 }}>Service Design in Remix</span>}
              </a>
            </li>
            <hr
              className="my-2 border-0 border-t border-[var(--color-border)]"
              aria-hidden
            />
            <li role="none">
              <div
                role="menuitem"
                data-testid="user-menu-item"
                aria-label="Idan Yaniv"
                className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg border-0 cursor-pointer hover:bg-[var(--color-surface-overlay)] transition-colors text-[var(--color-text-disabled)] hover:text-[var(--color-text-secondary)] ${isExpanded ? 'justify-start' : 'justify-center'}`}
              >
                <div
                  className="shrink-0 flex items-center justify-center rounded-full"
                  style={{
                    width: 36,
                    height: 36,
                    background: '#0D9488',
                    color: '#fff',
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  IY
                </div>
                {isExpanded && <span style={{ fontSize: 14, fontWeight: 600 }}>Idan Yaniv</span>}
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
