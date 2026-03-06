export default function GeometricPatternBg({ opacity = 0.07, color = 'white', className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <defs>
        <pattern id="geo-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          {/* 8-pointed star tile */}
          <polygon
            points="30,4 34,22 48,12 38,26 56,30 38,34 48,48 34,38 30,56 26,38 12,48 22,34 4,30 22,26 12,12 26,22"
            fill="none" stroke={color} strokeWidth="0.8"
          />
          <circle cx="30" cy="30" r="6" fill="none" stroke={color} strokeWidth="0.6" />
          <rect x="22" y="22" width="16" height="16" fill="none" stroke={color} strokeWidth="0.4" transform="rotate(45 30 30)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#geo-pattern)" />
    </svg>
  )
}
