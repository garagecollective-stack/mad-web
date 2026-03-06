export default function HandsDonating({ className = '' }) {
  return (
    <svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Left hand */}
      <path d="M20 120 Q30 90 60 85 Q80 82 100 90 L110 96 Q90 100 80 108 Q60 118 40 140 Q25 155 20 140 Z" fill="#E5AE65" />
      {/* Left palm */}
      <ellipse cx="75" cy="115" rx="38" ry="20" fill="#E5AE65" transform="rotate(-10 75 115)" />
      {/* Right hand */}
      <path d="M220 120 Q210 90 180 85 Q160 82 140 90 L130 96 Q150 100 160 108 Q180 118 200 140 Q215 155 220 140 Z" fill="#E5AE65" />
      {/* Right palm */}
      <ellipse cx="165" cy="115" rx="38" ry="20" fill="#E5AE65" transform="rotate(10 165 115)" />
      {/* Coin / light orb in center */}
      <circle cx="120" cy="82" r="22" fill="#f5c87a" />
      <circle cx="120" cy="82" r="16" fill="#E5AE65" />
      <text x="120" y="88" textAnchor="middle" fontSize="16" fill="white" fontFamily="serif">﷽</text>
      {/* Rays */}
      {[0,45,90,135,180,225,270,315].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        return (
          <line key={i}
            x1={120 + Math.cos(rad) * 24}
            y1={82 + Math.sin(rad) * 24}
            x2={120 + Math.cos(rad) * 36}
            y2={82 + Math.sin(rad) * 36}
            stroke="#E5AE65" strokeWidth="2" opacity="0.6"
          />
        )
      })}
    </svg>
  )
}
