import { CalendarBlank, Clock, MapPin } from '@phosphor-icons/react'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  return {
    day: d.toLocaleDateString('en-GB', { day: '2-digit' }),
    month: d.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase(),
    year: d.getFullYear(),
    full: d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
  }
}

export default function EventCard({ event, lang = 'en' }) {
  const title = event.title?.[lang] || event.title?.en || ''
  const description = event.description?.[lang] || event.description?.en || ''
  const date = formatDate(event.date)

  return (
    <div className="flex gap-6 py-6 border-b border-line group card-hover bg-white px-6" style={{ borderRadius: '2px', borderLeft: '2px solid transparent' }}>
      {/* Date block */}
      <div className="shrink-0 flex flex-col items-center justify-center w-[60px] h-[72px] border border-line bg-panel" style={{ borderRadius: '2px' }}>
        <span className="font-display font-light text-[28px] leading-none text-charcoal">
          {date.day}
        </span>
        <span className="font-body text-[9px] font-light tracking-[0.14em] uppercase text-gold mt-1">
          {date.month}
        </span>
      </div>

      {/* Vertical gold separator */}
      <div className="w-px bg-gold/30 shrink-0 self-stretch my-1" />

      {/* Content */}
      <div className="flex-1 min-w-0">
        {event.category && (
          <span className="font-body text-[10px] tracking-[0.14em] uppercase text-gold mb-2 block">
            {event.category}
          </span>
        )}
        <h3 className="font-display font-light text-[22px] leading-[1.25] text-charcoal group-hover:text-forest transition-colors duration-300 mb-2">
          {title}
        </h3>
        {description && (
          <p className="font-body font-light text-[14px] leading-[1.7] text-mid line-clamp-2 mb-3">
            {description}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-4 text-mid">
          <span className="flex items-center gap-1.5 font-body text-[12px] font-light">
            <CalendarBlank size={13} weight="regular" className="text-gold" />
            {date.full}
          </span>
          {event.time && (
            <span className="flex items-center gap-1.5 font-body text-[12px] font-light">
              <Clock size={13} weight="regular" className="text-gold" />
              {event.time}
            </span>
          )}
          {event.location && (
            <span className="flex items-center gap-1.5 font-body text-[12px] font-light">
              <MapPin size={13} weight="regular" className="text-gold" />
              {event.location}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
