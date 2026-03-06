export default function OrnamentalDivider({ color = '#E5AE65', className = '' }) {
  return (
    <svg viewBox="0 0 600 28" xmlns="http://www.w3.org/2000/svg" className={`w-full ${className}`} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <line x1="0" y1="14" x2="210" y2="14" stroke={color} strokeWidth="1" opacity="0.5" />
      <line x1="390" y1="14" x2="600" y2="14" stroke={color} strokeWidth="1" opacity="0.5" />
      {/* Left flourish */}
      <path d="M200 14 Q215 4 230 14 Q215 24 200 14Z" fill={color} opacity="0.7" />
      <circle cx="215" cy="14" r="2" fill={color} />
      {/* Central motif */}
      <g transform="translate(300,14)">
        <polygon points="0,-10 3,-3 10,-3 5,2 7,10 0,6 -7,10 -5,2 -10,-3 -3,-3" fill={color} />
        <circle cx="0" cy="0" r="3" fill={color} opacity="0.6" />
      </g>
      {/* Right flourish */}
      <path d="M400 14 Q385 4 370 14 Q385 24 400 14Z" fill={color} opacity="0.7" />
      <circle cx="385" cy="14" r="2" fill={color} />
      {/* Small diamonds */}
      <polygon points="255,14 260,10 265,14 260,18" fill={color} opacity="0.5" />
      <polygon points="335,14 340,10 345,14 340,18" fill={color} opacity="0.5" />
    </svg>
  )
}
