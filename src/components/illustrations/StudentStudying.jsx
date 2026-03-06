export default function StudentStudying({ className = '' }) {
  return (
    <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Head */}
      <circle cx="100" cy="45" r="28" fill="white" />
      {/* Kufi cap */}
      <path d="M72 38 Q100 18 128 38 L130 42 Q100 28 70 42 Z" fill="#E5AE65" />
      {/* Body */}
      <rect x="72" y="73" width="56" height="70" rx="10" fill="white" />
      {/* Arms */}
      <rect x="48" y="78" width="28" height="16" rx="8" fill="white" />
      <rect x="124" y="78" width="28" height="16" rx="8" fill="white" />
      {/* Book */}
      <rect x="54" y="110" width="92" height="58" rx="6" fill="#E5AE65" />
      <rect x="54" y="110" width="46" height="58" rx="6" fill="#f5c87a" />
      <line x1="100" y1="112" x2="100" y2="166" stroke="#E5AE65" strokeWidth="2" />
      {/* Lines on book */}
      {[0,1,2,3].map(i => (
        <line key={i} x1="62" y1={124 + i*10} x2="94" y2={124 + i*10} stroke="white" strokeWidth="1.5" opacity="0.7" />
      ))}
      {[0,1,2,3].map(i => (
        <line key={i} x1="106" y1={124 + i*10} x2="138" y2={124 + i*10} stroke="#16663E" strokeWidth="1.5" opacity="0.5" />
      ))}
      {/* Legs */}
      <rect x="82" y="140" width="18" height="50" rx="8" fill="white" />
      <rect x="100" y="140" width="18" height="50" rx="8" fill="white" />
      {/* Feet */}
      <ellipse cx="91" cy="190" rx="14" ry="7" fill="#E5AE65" />
      <ellipse cx="109" cy="190" rx="14" ry="7" fill="#E5AE65" />
      {/* Face features */}
      <circle cx="92" cy="46" r="3" fill="#16663E" />
      <circle cx="108" cy="46" r="3" fill="#16663E" />
      <path d="M92 56 Q100 62 108 56" stroke="#16663E" strokeWidth="2" fill="none" />
    </svg>
  )
}
