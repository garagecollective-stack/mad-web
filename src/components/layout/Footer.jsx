import { Link } from 'react-router-dom'
import { MapPin, Phone, EnvelopeSimple, ArrowRight } from '@phosphor-icons/react'
import CircularLogo from '../ui/CircularLogo'

const LANGS = [
  { code: 'en', label: 'English' },
  { code: 'ur', label: 'اردو' },
  { code: 'ro', label: 'Roman' },
]

const quickLinks = [
  { key: 'nav_about', path: '/about' },
  { key: 'nav_mission', path: '/mission' },
  { key: 'nav_education', path: '/education' },
  { key: 'nav_management', path: '/management' },
  { key: 'nav_facilities', path: '/facilities' },
  { key: 'nav_programs', path: '/special-programs' },
]

const moreLinks = [
  { key: 'nav_events', path: '/events' },
  { key: 'nav_blog', path: '/blog' },
  { key: 'nav_gallery', path: '/gallery' },
  { key: 'nav_donate', path: '/donate' },
  { key: 'nav_contact', path: '/contact' },
]

export default function Footer({ t, lang, setLang }) {
  return (
    <footer className="bg-forest text-white/80">
      {/* Gold top line */}
      <div className="h-px bg-gold/40" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <CircularLogo variant="light" size={48} />
              <div>
                <p className="font-display font-medium text-[15px] text-white leading-tight">
                  Shahidul Uloom
                </p>
                <p className="font-body text-[10px] font-light tracking-[0.12em] uppercase text-white/50 mt-0.5">
                  Est. 2011
                </p>
              </div>
            </div>
            <p className="font-body font-light text-[14px] leading-[1.75] text-white/60 mb-6 max-w-[240px]">
              A residential Islamic educational institution dedicated to nurturing orphan and
              underprivileged children in Hubballi, Karnataka.
            </p>
            {/* Language */}
            <div className="flex gap-2">
              {LANGS.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-3 py-1.5 font-body text-[9px] tracking-[0.1em] uppercase border transition-colors duration-200 ${lang === l.code ? 'border-gold text-gold' : 'border-white/20 text-white/40 hover:border-white/40 hover:text-white/70'}`}
                  style={{ borderRadius: '2px' }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-[10px] tracking-[0.15em] uppercase text-gold mb-5">
              Institution
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-1.5 font-body text-[13px] font-light text-white/60 hover:text-white transition-colors duration-200 group"
                  >
                    <ArrowRight size={10} weight="regular" className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gold" />
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="font-body text-[10px] tracking-[0.15em] uppercase text-gold mb-5">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {moreLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-1.5 font-body text-[13px] font-light text-white/60 hover:text-white transition-colors duration-200 group"
                  >
                    <ArrowRight size={10} weight="regular" className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gold" />
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-[10px] tracking-[0.15em] uppercase text-gold mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} weight="regular" className="text-gold mt-0.5 shrink-0" />
                <span className="font-body text-[13px] font-light text-white/60 leading-[1.6]">
                  Keshwapur, Hubballi,<br />Karnataka 580023, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} weight="regular" className="text-gold shrink-0" />
                <div className="font-body text-[13px] font-light text-white/60">
                  <a href="tel:+918867947040" className="block hover:text-white transition-colors">+91 88679 47040</a>
                  <a href="tel:+918904864028" className="block hover:text-white transition-colors">+91 89048 64028</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <EnvelopeSimple size={14} weight="regular" className="text-gold shrink-0" />
                <span className="font-body text-[13px] font-light text-white/60">
                  shahiduloom@gmail.com
                </span>
              </li>
            </ul>

            {/* Donate CTA */}
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 border border-gold text-gold font-body text-[11px] tracking-[0.12em] uppercase hover:bg-gold hover:text-forest transition-all duration-300"
              style={{ borderRadius: '2px' }}
            >
              {t('nav_donate_btn')}
              <ArrowRight size={12} weight="regular" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-body text-[12px] font-light text-white/30">
            © {new Date().getFullYear()} Madarsa-E-Arabiya Shahidul-Uloom. All rights reserved.
          </p>
          <p className="font-body text-[11px] font-light text-white/20">
            Serving the Ummah since 2011
          </p>
        </div>
      </div>
    </footer>
  )
}
