export default function SectionHeader({ label, heading, body, centered = true, light = false }) {
  const textColor = light ? 'text-white' : 'text-charcoal'
  const bodyColor = light ? 'text-white/70' : 'text-mid'
  const align = centered ? 'items-center text-center' : 'items-start text-left'

  return (
    <div className={`flex flex-col ${align} mb-12 md:mb-16`}>
      <span className="gold-line mb-4" />
      {label && (
        <p className="section-label mb-4">{label}</p>
      )}
      <h2 className={`font-display font-light text-3xl md:text-[48px] lg:text-[52px] ${textColor} leading-[1.15] tracking-[-0.01em] mb-5`}>
        {heading}
      </h2>
      {body && (
        <p className={`font-body font-light text-[17px] leading-[1.75] ${bodyColor} max-w-[65ch] ${centered ? 'mx-auto' : ''}`}>
          {body}
        </p>
      )}
    </div>
  )
}
