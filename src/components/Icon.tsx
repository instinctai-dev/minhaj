type IconName =
  | 'grid'
  | 'book'
  | 'user'
  | 'chart'
  | 'video'
  | 'file'
  | 'check'
  | 'arrow'
  | 'search'
  | 'lock'
  | 'plus'
  | 'trash'
  | 'up'
  | 'down'
  | 'logout'
  | 'wallet'
  | 'store'
  | 'spark'

const paths: Record<IconName, string> = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  book: 'M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4zM20 4h-3a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h3z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-3.3 3.6-6 8-6s8 2.7 8 6',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  video: 'M3 6h12v12H3zM15 10l6-3v10l-6-3z',
  file: 'M6 2h8l4 4v16H6zM14 2v4h4',
  check: 'M4 12.5l5 5L20 6',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  lock: 'M6 11h12v10H6zM9 11V7a3 3 0 0 1 6 0v4',
  plus: 'M12 5v14M5 12h14',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',
  up: 'M12 19V5M6 11l6-6 6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  logout: 'M15 4h4v16h-4M11 8l-4 4 4 4M3 12h8',
  wallet: 'M3 7h16a2 2 0 0 1 2 2v9H5a2 2 0 0 1-2-2zM3 7l2-3h11l2 3M17 13h.01',
  store: 'M3 9l2-5h14l2 5M3 9h18v11H3zM9 20v-6h6v6',
  spark: 'M12 3l2.2 6.3L20 12l-5.8 2.7L12 21l-2.2-6.3L4 12l5.8-2.7z',
}

export function Icon({
  name,
  size = 18,
  strokeWidth = 1.6,
}: {
  name: IconName
  size?: number
  strokeWidth?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flex: '0 0 auto' }}
    >
      <path d={paths[name]} />
    </svg>
  )
}
