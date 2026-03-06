export default function OpenQuran({ className = '' }) {
  return (
    <svg viewBox="0 0 300 240" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Book spine */}
      <rect x="145" y="60" width="10" height="160" fill="#16663E" rx="2" />
      {/* Left page */}
      <path d="M20 60 Q145 50 145 60 L145 220 Q145 230 20 220 Z" fill="#f0f7f3" stroke="#16663E" strokeWidth="1.5" />
      {/* Right page */}
      <path d="M280 60 Q155 50 155 60 L155 220 Q155 230 280 220 Z" fill="#f0f7f3" stroke="#16663E" strokeWidth="1.5" />
      {/* Left page lines */}
      {[0,1,2,3,4,5,6].map(i => (
        <line key={i} x1="38" y1={85 + i*18} x2="135" y2={85 + i*18} stroke="#16663E" strokeWidth="1" opacity="0.35" />
      ))}
      {/* Right page lines */}
      {[0,1,2,3,4,5,6].map(i => (
        <line key={i} x1="165" y1={85 + i*18} x2="262" y2={85 + i*18} stroke="#16663E" strokeWidth="1" opacity="0.35" />
      ))}
      {/* Arabic text on left */}
      <text x="86" y="150" textAnchor="middle" fontSize="11" fill="#16663E" fontFamily="Amiri,serif" opacity="0.7">بِسْمِ اللّٰهِ</text>
      {/* Arabic text on right */}
      <text x="214" y="150" textAnchor="middle" fontSize="11" fill="#16663E" fontFamily="Amiri,serif" opacity="0.7">الرَّحْمٰنِ</text>
      {/* Light rays from top */}
      {[-60,-40,-20,0,20,40,60].map((angle, i) => {
        const rad = (angle * Math.PI) / 180
        return (
          <line key={i}
            x1="150" y1="30"
            x2={150 + Math.sin(rad) * 90}
            y2={30 + Math.cos(rad) * 90}
            stroke="#E5AE65" strokeWidth={i === 3 ? 3 : 1.5} opacity={i === 3 ? 0.9 : 0.5}
          />
        )
      })}
      {/* Sun/light source */}
      <circle cx="150" cy="30" r="10" fill="#E5AE65" opacity="0.9" />
      {/* Book cover bottom */}
      <ellipse cx="150" cy="222" rx="130" ry="8" fill="#16663E" opacity="0.2" />
    </svg>
  )
}
