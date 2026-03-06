export default function MosqueSilhouette({ color = 'white', className = '' }) {
  return (
    <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Main dome */}
      <ellipse cx="200" cy="140" rx="60" ry="55" fill={color} />
      {/* Main tower body */}
      <rect x="142" y="140" width="116" height="120" fill={color} />
      {/* Left minaret */}
      <rect x="60" y="100" width="28" height="160" fill={color} />
      <ellipse cx="74" cy="100" rx="14" ry="20" fill={color} />
      <rect x="70" y="80" width="8" height="20" fill={color} />
      {/* Right minaret */}
      <rect x="312" y="100" width="28" height="160" fill={color} />
      <ellipse cx="326" cy="100" rx="14" ry="20" fill={color} />
      <rect x="322" y="80" width="8" height="20" fill={color} />
      {/* Side domes */}
      <ellipse cx="110" cy="165" rx="34" ry="30" fill={color} />
      <rect x="78" y="165" width="64" height="95" fill={color} />
      <ellipse cx="290" cy="165" rx="34" ry="30" fill={color} />
      <rect x="258" y="165" width="64" height="95" fill={color} />
      {/* Crescent on main dome */}
      <text x="200" y="118" textAnchor="middle" fontSize="22" fill={color} fontFamily="serif" opacity="0.7">☽</text>
      {/* Arched door */}
      <path d="M185 260 Q200 240 215 260 L215 260 L185 260Z" fill={color} opacity="0.5" />
      {/* Ground */}
      <rect x="0" y="258" width="400" height="8" fill={color} opacity="0.3" rx="2" />
    </svg>
  )
}
