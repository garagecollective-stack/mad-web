export default function IslamicGeometricStar({ size = 48, color = '#E5AE65', className = '' }) {
  const cx = size / 2
  const cy = size / 2
  const outerR = size * 0.45
  const innerR = size * 0.2
  const points = 8

  const pts = []
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2
    const r = i % 2 === 0 ? outerR : innerR
    pts.push(`${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`)
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <polygon points={pts.join(' ')} fill={color} />
      <circle cx={cx} cy={cy} r={innerR * 0.8} fill={color} opacity="0.4" />
    </svg>
  )
}
