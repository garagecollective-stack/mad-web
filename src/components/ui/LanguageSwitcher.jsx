import { useState } from 'react'
import { Globe, CaretDown } from '@phosphor-icons/react'

const LANGS = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ur', label: 'اردو', short: 'UR' },
  { code: 'ro', label: 'Roman', short: 'RO' },
]

export default function LanguageSwitcher({ lang, setLang, light = false }) {
  const [open, setOpen] = useState(false)
  const current = LANGS.find((l) => l.code === lang) || LANGS[0]
  const textColor = light ? 'text-white/80 hover:text-white' : 'text-charcoal hover:text-forest'

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className={`flex items-center gap-1.5 font-body text-[11px] tracking-[0.1em] uppercase ${textColor} transition-colors duration-200`}
      >
        <Globe size={14} weight="regular" />
        {current.short}
        <CaretDown size={10} weight="regular" className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          className="absolute top-full right-0 mt-2 bg-white border border-line shadow-hover min-w-[110px] py-1.5 z-50"
          style={{ borderRadius: '2px' }}
        >
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setOpen(false) }}
              className={`block w-full text-left px-4 py-2 font-body text-[11px] tracking-[0.08em] transition-colors duration-200 ${l.code === lang ? 'text-forest font-medium' : 'text-charcoal hover:text-forest hover:bg-panel'}`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
