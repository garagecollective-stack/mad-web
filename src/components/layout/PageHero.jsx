import { Link } from 'react-router-dom'
import { House, CaretRight } from '@phosphor-icons/react'

export default function PageHero({ title, subtitle, breadcrumb, imageUrl, t }) {
  const bg = imageUrl
    ? `url("${imageUrl}")`
    : null

  return (
    <section
      className="relative flex items-end pt-[72px]"
      style={{ minHeight: '40vh', background: '#0d3d25' }}
    >
      {/* Photo overlay */}
      {imageUrl && (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: bg }}
          />
          <div className="absolute inset-0 bg-forest/70" />
        </>
      )}

      {/* Subtle geometric texture */}
      {!imageUrl && (
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpolygon points='30,2 34,23 53,10 40,26 60,30 40,34 53,50 34,37 30,58 26,37 7,50 20,34 0,30 20,26 7,10 26,23' fill='none' stroke='%23E5AE65' stroke-width='0.8'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }}
        />
      )}

      {/* Content */}
      <div className="relative w-full max-w-[1200px] mx-auto px-6 md:px-10 py-14 md:py-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-6" aria-label="Breadcrumb">
          <Link to="/" className="text-white/40 hover:text-white/70 transition-colors">
            <House size={13} weight="regular" />
          </Link>
          {breadcrumb && breadcrumb.map((crumb, i) => (
            <span key={i} className="flex items-center gap-2">
              <CaretRight size={10} weight="regular" className="text-white/30" />
              {crumb.path ? (
                <Link to={crumb.path} className="font-body text-[11px] tracking-[0.1em] uppercase text-white/40 hover:text-white/70 transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-body text-[11px] tracking-[0.1em] uppercase text-gold/80">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        {/* Gold line */}
        <span className="gold-line mb-5" />

        {/* Title */}
        <h1 className="font-display font-light text-[40px] md:text-[56px] lg:text-[64px] text-white leading-[1.1] tracking-[-0.01em] max-w-[700px]">
          {title}
        </h1>

        {subtitle && (
          <p className="font-body font-light text-[16px] leading-[1.75] text-white/60 mt-4 max-w-[520px]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
