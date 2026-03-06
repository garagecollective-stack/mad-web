export default function CommunityPeopleIllustration({ className = '' }) {
  const people = [
    { x: 30, height: 80 },
    { x: 80, height: 90 },
    { x: 130, height: 85 },
    { x: 180, height: 90 },
    { x: 230, height: 80 },
  ]

  return (
    <svg viewBox="0 0 290 140" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {people.map((p, i) => (
        <g key={i}>
          {/* Head */}
          <circle cx={p.x + 20} cy={130 - p.height - 14} r="13" fill="white" opacity="0.9" />
          {/* Body */}
          <rect x={p.x + 8} cy={130 - p.height} width="24" height={p.height * 0.55} rx="8" fill="white" opacity="0.9" y={130 - p.height} />
          {/* Legs */}
          <rect x={p.x + 10} y={130 - p.height * 0.45 + (130 - p.height)} width="10" height={p.height * 0.42} rx="4" fill="white" opacity="0.8" />
          <rect x={p.x + 22} y={130 - p.height * 0.45 + (130 - p.height)} width="10" height={p.height * 0.42} rx="4" fill="white" opacity="0.8" />
        </g>
      ))}
      {/* Ground */}
      <rect x="0" y="128" width="290" height="6" fill="white" opacity="0.3" rx="3" />
    </svg>
  )
}
