export default function SchoolBuildingIllustration({ className = '' }) {
  return (
    <svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Main building */}
      <rect x="80" y="100" width="200" height="130" fill="#16663E" rx="4" />
      {/* Roof dome */}
      <ellipse cx="180" cy="100" rx="50" ry="42" fill="#16663E" />
      {/* Dome highlight */}
      <ellipse cx="180" cy="100" rx="38" ry="32" fill="#E5AE65" opacity="0.3" />
      {/* Crescent */}
      <path d="M180 68 A16 16 0 1 1 180 100 A10 10 0 1 0 180 68" fill="#E5AE65" />
      {/* Left wing */}
      <rect x="20" y="130" width="65" height="100" fill="#1a7a4a" rx="4" />
      {/* Right wing */}
      <rect x="275" y="130" width="65" height="100" fill="#1a7a4a" rx="4" />
      {/* Windows - main */}
      {[0,1,2].map(i => (
        <g key={i}>
          <rect x={105 + i * 55} y="120" width="32" height="40" rx="16" fill="#E5AE65" opacity="0.85" />
          <line x1={121 + i * 55} y1="120" x2={121 + i * 55} y2="160" stroke="#16663E" strokeWidth="1.5" />
        </g>
      ))}
      {/* Door */}
      <rect x="160" y="185" width="40" height="45" rx="20" fill="#E5AE65" />
      <circle cx="180" cy="210" r="3" fill="#16663E" />
      {/* Left wing windows */}
      <rect x="33" y="148" width="24" height="30" rx="12" fill="#E5AE65" opacity="0.7" />
      <rect x="58" y="148" width="24" height="30" rx="12" fill="#E5AE65" opacity="0.7" />
      {/* Right wing windows */}
      <rect x="278" y="148" width="24" height="30" rx="12" fill="#E5AE65" opacity="0.7" />
      <rect x="303" y="148" width="24" height="30" rx="12" fill="#E5AE65" opacity="0.7" />
      {/* Ground */}
      <rect x="0" y="228" width="360" height="12" fill="#16663E" opacity="0.2" rx="6" />
      {/* Flag pole */}
      <rect x="178" y="28" width="4" height="40" fill="#E5AE65" />
      <rect x="182" y="28" width="22" height="14" fill="#E5AE65" opacity="0.8" rx="2" />
    </svg>
  )
}
