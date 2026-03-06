import { useInView, useCountUp } from '../../hooks/useScrollAnim'

export default function StatCounter({ value, suffix = '', label }) {
  const { ref, inView } = useInView()
  const count = useCountUp(value, inView)

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <span className="font-display font-light text-[64px] md:text-[72px] leading-none text-charcoal tracking-[-0.02em]">
        {count}{suffix}
      </span>
      <span className="gold-line mt-4 mb-3 mx-auto" />
      <span className="font-body text-[11px] font-light tracking-[0.14em] uppercase text-mid">
        {label}
      </span>
    </div>
  )
}
