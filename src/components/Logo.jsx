export default function Logo({ size = 34, className = '' }) {
  const id = 'gxflame'
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#e03314" />
          <stop offset="0.55" stopColor="#ff5a1f" />
          <stop offset="1" stopColor="#ffc247" />
        </linearGradient>
      </defs>
      <path
        d="M24 5c3 6-2 8-2 12 0 2 1 3 2 3 2 0 3-2 3-4 4 2 7 7 7 12 0 7-4 11-10 11s-10-4-10-11c0-8 8-10 10-23z"
        fill={`url(#${id})`}
      />
      <path
        d="M24 20c1 2-1 3-1 5 0 2 1 3 1 3 1 0 1-1 1-2 2 1 4 3 4 6 0 3-2 5-5 5s-5-2-5-5c0-5 4-6 5-12z"
        fill="#ffd877"
      />
    </svg>
  )
}
