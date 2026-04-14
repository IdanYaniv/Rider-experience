// VOC icons — extracted from production VOC (gstg-bki.voc.ridewithvia.com)
// ViaSvgIcon 24x24 viewBox, matches Via React Design System

const iconProps = {
  viewBox: '0 0 24 24' as const,
  width: 24,
  height: 24,
  fill: 'currentColor',
  'aria-hidden': true,
}

export function ViaLogoIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M20.102 12.395a2.23 2.23 0 0 1-3.178-.008 2.275 2.275 0 0 1-.467-.69 4.43 4.43 0 0 1-1.084 1.796 4.383 4.383 0 0 1-6.238 0 4.445 4.445 0 0 1-1.291-3.122 1.95 1.95 0 0 0-.56-1.355 1.91 1.91 0 0 0-2.716 0c-.37.375-.556.861-.56 1.35H4a8.35 8.35 0 0 0 2.415 5.854C8.075 17.902 12.2 22 12.2 22s4.323-4.204 5.882-5.78a8.288 8.288 0 0 0 2.212-4.053c-.057.082-.118.159-.19.228Z" />
      <path d="M20.5 10.256a8.341 8.341 0 0 0-2.415-5.816 8.197 8.197 0 0 0-11.67 0 8.34 8.34 0 0 0-2.24 4.171 2.233 2.233 0 0 1 3.868.412 4.472 4.472 0 0 1 1.092-1.828 4.383 4.383 0 0 1 6.238 0 4.471 4.471 0 0 1 1.291 3.061c0 .033-.004.07-.004.102a1.948 1.948 0 0 0 .56 1.355c.747.76 1.965.764 2.716.008.349-.35.54-.808.56-1.273 0-.024.004-.053.004-.078v-.114Z" />
    </svg>
  )
}

/** Via text logo — production VOC menu header */
export function ViaTextLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={36}
      height={16}
      fill="currentColor"
      viewBox="0 0 36 16"
      aria-hidden
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M13.583 2.952a1.78 1.78 0 0 0-.299-1.915 1.77 1.77 0 0 0-2.903.443l-3.51 7.938L3.39 1.56c-.01-.031-.032-.063-.042-.093l-.02-.041a1.6 1.6 0 0 0-.381-.494 1.76 1.76 0 0 0-2.492.113 1.79 1.79 0 0 0-.35 1.802l.01.031c.021.052.042.103.064.144l5.075 11.48c.18.383.49.69.875.866.875.39 1.926.01 2.327-.865l5.096-11.521v-.01zM18.586 2.223a1.74 1.74 0 0 0-3.48 0v11.55a1.74 1.74 0 1 0 3.48 0zM35.028 7.98A7.52 7.52 0 0 0 27.512.465a7.52 7.52 0 0 0-7.517 7.515 7.52 7.52 0 0 0 7.516 7.516 7.4 7.4 0 0 0 3.273-.751l.093-2.008-1.4-.999-.186-.144a4 4 0 0 1-1.78.412 4.025 4.025 0 1 1 4.027-4.026v5.775a1.75 1.75 0 0 0 3.5 0V7.98z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export function NotificationsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M18.146 9.805a5.854 5.854 0 1 0-11.707 0v5.83h11.707v-5.83Zm1.952 6.48.39.52a.488.488 0 0 1-.39.78H4.488a.488.488 0 0 1-.39-.78l.39-.52v-6.48a7.805 7.805 0 0 1 15.61 0v6.48ZM9.854 19.56h4.878a2.439 2.439 0 0 1-4.878 0Z" />
    </svg>
  )
}

export function HubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M12.972 20.75v-9.722h7.778v9.722h-7.778ZM3.25 12.972V3.25h7.778v9.722H3.25Zm5.833-1.944V5.194H5.194v5.834h3.89ZM3.25 20.75v-5.833h7.778v5.833H3.25Zm1.944-1.944h3.89V16.86h-3.89v1.945Zm9.723 0h3.888v-5.834h-3.888v5.834ZM12.972 3.25h7.778v5.833h-7.778V3.25Zm1.945 1.944V7.14h3.888V5.194h-3.888Z" />
    </svg>
  )
}

export function MenuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" {...props}>
      <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function RefreshIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" {...props}>
      <path d="M21 12a9 9 0 1 0-9 9M21 12h-4M21 12a5 5 0 0 1-5 5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function RemixIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props} viewBox="0 0 24 24">
      <path fillRule="evenodd" d="m11.333 4-.003 6.39L4.94 4zm7.716 8.667L11.72 20H4.94l7.33-7.333zm-6.382-1.334V4H20v7.333zM20 13.6V20h-6.4zm-16 5.45V4.94l7.055 7.056z" clipRule="evenodd" />
    </svg>
  )
}

export function RidePlanIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M20 5H9v2h11V5ZM15 15v-2H3v2h12ZM7 17h15v2H7v-2ZM22 9H2v2h20V9Z" />
    </svg>
  )
}

export function SupplyStudioIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="m18.364 9.273 1.136-2.5L22 5.636 19.5 4.5 18.364 2l-1.136 2.5-2.5 1.136 2.5 1.137 1.136 2.5ZM18.364 14.727l-1.136 2.5-2.5 1.137 2.5 1.136 1.136 2.5 1.136-2.5 2.5-1.136-2.5-1.137-1.136-2.5Z" />
      <path fillRule="evenodd" d="m9.273 4.727 2.273 5 5 2.273-5 2.273-2.273 5-2.273-5L2 12l5-2.273 2.273-5Zm0 10.155.9-1.982 1.982-.9-1.982-.9-.9-1.982-.9 1.982-1.982.9 1.982.9.9 1.982Z" clipRule="evenodd" />
    </svg>
  )
}

export function UsersIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path fillRule="evenodd" d="M12 11.548c2.485 0 4.5-2.026 4.5-4.524C16.5 4.525 14.485 2.5 12 2.5S7.5 4.525 7.5 7.024c0 2.498 2.015 4.524 4.5 4.524Zm2.7-4.524c0 1.499-1.209 2.714-2.7 2.714a2.707 2.707 0 0 1-2.7-2.714c0-1.5 1.209-2.714 2.7-2.714s2.7 1.215 2.7 2.714ZM3 21.334v.166h.002L3 21.504h18l-.002-.004H21v-.166c.001-1.933.003-4.99-1.473-6.31-1.519-1.357-5.379-1.667-7.527-1.667-2.148 0-6.008.31-7.527 1.668C2.997 16.344 2.999 19.4 3 21.334Zm16.17-1.53c-.07-1.33-.303-2.81-1.075-3.5-1.139-1.018-4.484-1.28-6.095-1.28-1.611 0-4.956.262-6.095 1.28-.772.69-1.005 2.17-1.075 3.5h14.34Z" clipRule="evenodd" />
    </svg>
  )
}

export function RidesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M10.178 9.158A3.14 3.14 0 0 0 7.95 3.794a3.155 3.155 0 0 0-2.91 1.94 3.135 3.135 0 0 0 .683 3.424l2.227 2.223 2.228-2.223ZM7.95 13.92l-3.501-3.491a4.934 4.934 0 0 1-1.072-5.381A4.94 4.94 0 0 1 5.2 2.832a4.959 4.959 0 0 1 7.323 2.216 4.927 4.927 0 0 1-1.072 5.38L7.95 13.922v-.001Zm8.1 5.541 2.227-2.222a3.14 3.14 0 0 0-2.227-5.364 3.155 3.155 0 0 0-2.91 1.94 3.136 3.136 0 0 0 .682 3.424l2.228 2.222Zm3.501-.952L16.05 22l-3.501-3.492a4.936 4.936 0 0 1-1.072-5.38 4.94 4.94 0 0 1 1.823-2.216 4.958 4.958 0 0 1 7.323 2.215 4.927 4.927 0 0 1-1.072 5.382Z" />
    </svg>
  )
}

export function DriversIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25ZM8.1 12.975l-3.84.001a7.804 7.804 0 0 0 6.765 6.763V15.9A2.925 2.925 0 0 1 8.1 12.975Zm11.64.001-3.84-.001a2.925 2.925 0 0 1-2.925 2.925l.001 3.84a7.804 7.804 0 0 0 6.763-6.764ZM13.95 12h-3.9v.975a.975.975 0 0 0 .975.975h1.95a.975.975 0 0 0 .975-.975V12ZM12 4.2a7.801 7.801 0 0 0-7.74 6.825H8.1a.975.975 0 0 1 .975-.975h5.85a.975.975 0 0 1 .975.975h3.84A7.8 7.8 0 0 0 12 4.2Z" />
    </svg>
  )
}

export function FleetManagementIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path fillRule="evenodd" d="m20.654 9.4-1.166-4.095A1.837 1.837 0 0 0 17.725 4H6.275a1.837 1.837 0 0 0-1.763 1.306L3.321 9.4H1v1.8h1.867l-.034 6.3c.002.994.822 1.799 1.834 1.8V22H6.5v-2.7h11V22h1.833v-2.7c1.012-.001 1.832-.806 1.834-1.8v-6.3H23V9.4h-2.346ZM6.274 5.8h11.451l1.31 4.5H4.965l1.31-4.5Zm13.06 11.7v-1.8H17.5v-1.8h1.833v-1.8H4.667v1.8H6.5v1.8H4.667v1.8h14.666Z" clipRule="evenodd" />
    </svg>
  )
}

export function MapsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="m3 6 6-3 6 3 5.303-2.701a.5.5 0 0 1 .697.46V18l-6 3-6-3-5.303 2.701a.501.501 0 0 1-.697-.46V6Zm13 12.395 3-1.714V6.033l-3 1.714v10.648Zm-2-.131V7.736l-4-2v10.528l4 2Zm-6-2.011V5.605L5 7.319v10.648l3-1.714Z" />
    </svg>
  )
}

export function AnalyticsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M11.083 2.647v1.888a7.499 7.499 0 0 0 .936 14.94c1.73 0 3.33-.59 4.601-1.571l1.338 1.336a9.367 9.367 0 0 1-5.93 2.113c-5.182-.01-9.381-4.207-9.381-9.376a9.378 9.378 0 0 1 8.436-9.33Zm10.27 10.264a9.327 9.327 0 0 1-2.067 4.993l-1.337-1.337a7.45 7.45 0 0 0 1.515-3.665h1.89v.01Zm-8.39-10.264a9.373 9.373 0 0 1 8.39 8.385h-1.89c-.42-3.393-3.114-6.076-6.5-6.506v-1.88Z" />
    </svg>
  )
}

export function MarketplaceIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M7.026 3.957a4.026 4.026 0 0 1 4.027 4.026v4.026H7.026a4.027 4.027 0 0 1 0-8.052Zm2.132 6.158V7.983a2.132 2.132 0 1 0-2.132 2.132h2.132Zm-2.132 3.79h4.027v4.026a4.026 4.026 0 1 1-4.027-4.027Zm0 1.894a2.132 2.132 0 1 0 2.132 2.132v-2.132H7.026Zm9.948-11.842a4.026 4.026 0 0 1 0 8.052h-4.027V7.983a4.027 4.027 0 0 1 4.027-4.026Zm0 6.158a2.131 2.131 0 1 0-2.132-2.132v2.132h2.132Zm-4.027 3.79h4.027a4.026 4.026 0 1 1-4.027 4.026v-4.027Zm1.895 1.894v2.132a2.131 2.131 0 1 0 2.132-2.132h-2.132Z" />
    </svg>
  )
}

export function ConfigurationsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M3.34 17a10.017 10.017 0 0 1-.978-2.326 3 3 0 0 0 .002-5.347 9.99 9.99 0 0 1 2.5-4.337 3 3 0 0 0 4.632-2.674 9.99 9.99 0 0 1 5.007.002 3 3 0 0 0 4.632 2.672A9.99 9.99 0 0 1 20.66 7c.433.749.757 1.53.978 2.326a3 3 0 0 0-.002 5.347 9.989 9.989 0 0 1-2.501 4.337 3 3 0 0 0-4.631 2.674 9.99 9.99 0 0 1-5.007-.002 3 3 0 0 0-4.632-2.672A10.016 10.016 0 0 1 3.34 17Zm5.66.196a4.993 4.993 0 0 1 2.25 2.77c.499.047 1 .048 1.499 0a4.993 4.993 0 0 1 2.25-2.77 4.993 4.993 0 0 1 3.526-.564c.29-.408.54-.843.748-1.298A4.993 4.993 0 0 1 18 12c0-1.26.47-2.437 1.273-3.334-.21-.455-.46-.89-.75-1.298A4.993 4.993 0 0 1 15 6.804a4.993 4.993 0 0 1-2.25-2.77c-.5-.047-1-.048-1.5-.001A4.993 4.993 0 0 1 9 6.803a4.993 4.993 0 0 1-3.525.565 7.99 7.99 0 0 0-.748 1.298A4.993 4.993 0 0 1 6 12a4.99 4.99 0 0 1-1.273 3.334c.21.455.46.89.75 1.298A4.993 4.993 0 0 1 9 17.196ZM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm0-2a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    </svg>
  )
}

export function SupportIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M12 22.957c-5.523 0-10-4.477-10-10s4.477-10 10-10 10 4.477 10 10-4.477 10-10 10Zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm-1-5h2v2h-2v-2Zm2-1.645v.645h-2v-1.5a1 1 0 0 1 1-1 1.5 1.5 0 1 0-1.471-1.794l-1.962-.393A3.5 3.5 0 1 1 13 14.312Z" />
    </svg>
  )
}

/** viacore/driver_24 — dashboard widget header. Figma: https://www.figma.com/design/ztkugWTraA7ESoivcXAJHZ/VIA-Analytics-Work-File?node-id=6379-8575 */
export function DriverWidgetIcon(props: React.SVGProps<SVGSVGElement>) {
  const { width = 20, height = 20, ...rest } = props
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <path fill="currentColor" d="M12 2.25C17.3849 2.25 21.75 6.61508 21.75 12C21.75 17.3849 17.3849 21.75 12 21.75C6.61508 21.75 2.25 17.3849 2.25 12C2.25 6.61508 6.61508 2.25 12 2.25ZM8.1 12.975L4.26045 12.976C4.47767 14.6941 5.26025 16.2912 6.48493 17.5157C7.70961 18.7402 9.30681 19.5226 11.025 19.7396V15.9C10.2492 15.9 9.50526 15.5918 8.95671 15.0433C8.40817 14.4947 8.1 13.7508 8.1 12.975ZM19.7396 12.976L15.9 12.975C15.9 13.7508 15.5918 14.4947 15.0433 15.0433C14.4947 15.5918 13.7508 15.9 12.975 15.9L12.976 19.7396C14.694 19.5224 16.291 18.7399 17.5155 17.5155C18.7399 16.291 19.5224 14.694 19.7396 12.976V12.976ZM13.95 12H10.05V12.975C10.05 13.2336 10.1527 13.4816 10.3356 13.6644C10.5184 13.8473 10.7664 13.95 11.025 13.95H12.975C13.2336 13.95 13.4816 13.8473 13.6644 13.6644C13.8473 13.4816 13.95 13.2336 13.95 12.975V12ZM12 4.2C10.1001 4.20003 8.26553 4.89341 6.84055 6.15C5.41557 7.4066 4.49814 9.14003 4.26045 11.025H8.1C8.1 10.7664 8.20272 10.5184 8.38557 10.3356C8.56842 10.1527 8.81641 10.05 9.075 10.05H14.925C15.1836 10.05 15.4316 10.1527 15.6144 10.3356C15.7973 10.5184 15.9 10.7664 15.9 11.025H19.7396C19.5019 9.14003 18.5844 7.4066 17.1595 6.15C15.7345 4.89341 13.8999 4.20003 12 4.2V4.2Z" />
    </svg>
  )
}

/** viacore/rider_24 — dashboard widget header. Figma: https://www.figma.com/design/ztkugWTraA7ESoivcXAJHZ/VIA-Analytics-Work-File?node-id=6311-18815 */
export function RiderWidgetIcon(props: React.SVGProps<SVGSVGElement>) {
  const { width = 20, height = 20, ...rest } = props
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M12.0001 11.5476C14.4853 11.5476 16.5 9.52224 16.5 7.02381C16.5 4.52538 14.4853 2.5 12.0001 2.5C9.51494 2.5 7.50029 4.52538 7.50029 7.02381C7.50029 9.52224 9.51494 11.5476 12.0001 11.5476ZM14.7001 7.02381C14.7001 8.52287 13.4913 9.7381 12.0001 9.7381C10.509 9.7381 9.30023 8.52287 9.30023 7.02381C9.30023 5.52475 10.509 4.30952 12.0001 4.30952C13.4913 4.30952 14.7001 5.52475 14.7001 7.02381Z" />
      <path fillRule="evenodd" clipRule="evenodd" fill="currentColor" d="M3.00008 21.3338L3.00015 21.5H3.00228L3 21.5039H21L20.9977 21.5H20.9998L20.9999 21.3339C21.0012 19.4007 21.0033 16.3438 19.5273 15.0248C18.0083 13.6674 14.148 13.3571 11.9998 13.3571C9.85164 13.3571 5.99166 13.6674 4.47267 15.0248C2.99672 16.3438 2.99878 19.4006 3.00008 21.3338ZM19.1702 19.8038C19.1003 18.4737 18.8674 16.9942 18.0955 16.3043C16.9562 15.2863 13.611 15.0248 11.9998 15.0248C10.3887 15.0248 7.04376 15.2863 5.90451 16.3043C5.13253 16.9942 4.89964 18.4737 4.82972 19.8039L19.1702 19.8038Z" />
    </svg>
  )
}

// Filter bar icons (ui/search_24, ui/date-and-time_24, ui/add_24, ui/settings_24, ui/download_24)
export function SearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" {...props}>
      <circle cx="11" cy="11" r="6" strokeWidth="1.5" />
      <path d="M15 15l4 4" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function CalendarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" {...props}>
      <rect x="4" y="5" width="16" height="15" rx="2" strokeWidth="1.5" />
      <path d="M4 10h16M8 3v4M16 3v4" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/** ui/date-and-time_24 — calendar + clock composite, exact Figma paths */
export function DateTimeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 15 17" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M11.6667 1.66667H14.1667C14.3877 1.66667 14.5996 1.75446 14.7559 1.91074C14.9122 2.06702 15 2.27899 15 2.5V8.33333H1.66667V13.3333H6.66667V15H0.833333C0.61232 15 0.400358 14.9122 0.244078 14.7559C0.0877973 14.5996 0 14.3877 0 14.1667V2.5C0 2.27899 0.0877973 2.06702 0.244078 1.91074C0.400358 1.75446 0.61232 1.66667 0.833333 1.66667H3.33333V0H5V1.66667H10V0H11.6667V1.66667ZM10 3.33333H5V5H3.33333V3.33333H1.66667V6.66667H13.3333V3.33333H11.6667V5H10V3.33333Z" />
      <path d="M11.6667 16.6667C13.5076 16.6667 15 15.1743 15 13.3333C15 11.4924 13.5076 10 11.6667 10C9.82572 10 8.33333 11.4924 8.33333 13.3333C8.33333 15.1743 9.82572 16.6667 11.6667 16.6667ZM10.8333 11.6667H11.6667V13.3333H13.3333V14.1667H10.8333V11.6667Z" />
    </svg>
  )
}

export function AddIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" {...props}>
      <path d="M12 5v14M5 12h14" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/** ui/via-suggestion_full24 — AI summary sparkle icon */
export function SuggestionIcon(props: React.SVGProps<SVGSVGElement>) {
  const { width = 20, height = 20, ...rest } = props
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}>
      <path fillRule="evenodd" d="m9.273 4.727 2.273 5 5 2.273-5 2.273-2.273 5-2.273-5L2 12l5-2.273 2.273-5Zm0 10.155.9-1.982 1.982-.9-1.982-.9-.9-1.982-.9 1.982-1.982.9 1.982.9.9 1.982Z" clipRule="evenodd" />
      <path d="m18.364 9.273 1.136-2.5L22 5.636 19.5 4.5 18.364 2l-1.136 2.5-2.5 1.136 2.5 1.137 1.136 2.5ZM18.364 14.727l-1.136 2.5-2.5 1.137 2.5 1.136 1.136 2.5 1.136-2.5 2.5-1.136-2.5-1.137-1.136-2.5Z" />
    </svg>
  )
}

/** ui/expand_content_24 — show more / show less toggle */
export function ExpandContentIcon(props: React.SVGProps<SVGSVGElement>) {
  const { width = 16, height = 16, ...rest } = props
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  )
}

export function DownloadIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" {...props}>
      <path d="M12 4v12M8 12l4 4 4-4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 20h16" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// Filled pencil/edit icon — matches Via DS ui/edit_24 (fill variant)
export function EditIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83zM3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" />
    </svg>
  )
}
