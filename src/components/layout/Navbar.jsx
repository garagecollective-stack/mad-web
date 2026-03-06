import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { List, X, Globe, CaretDown } from '@phosphor-icons/react'
import CircularLogo from '../ui/CircularLogo'

const navLinks = [
  { key: 'nav_about', path: '/about' },
  { key: 'nav_mission', path: '/mission' },
  { key: 'nav_education', path: '/education' },
  { key: 'nav_events', path: '/events' },
  { key: 'nav_blog', path: '/blog' },
  {
    key: 'nav_more',
    children: [
      { key: 'nav_management', path: '/management' },
      { key: 'nav_facilities', path: '/facilities' },
      { key: 'nav_programs', path: '/special-programs' },
      { key: 'nav_gallery', path: '/gallery' },
      { key: 'nav_contact', path: '/contact' },
    ],
  },
]

const LANGS = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'ur', label: 'اردو', full: 'Urdu' },
  { code: 'ro', label: 'RO', full: 'Roman' },
]

export default function Navbar({ t, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setDrawerOpen(false)
    setMoreOpen(false)
    setLangOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])

  const isHome = location.pathname === '/'
  const transparent = isHome && !scrolled
  const navBg = transparent ? 'bg-transparent' : 'bg-white/95 backdrop-blur-sm border-b border-line'
  const linkColor = transparent ? 'text-white/90 hover:text-white' : 'text-charcoal hover:text-forest'
  const logoVariant = transparent ? 'light' : 'dark'

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${navBg}`}>
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <CircularLogo variant={logoVariant} size={44} />
            <div className="hidden sm:block">
              <p className={`font-display font-medium text-[15px] leading-tight transition-colors duration-300 ${transparent ? 'text-white' : 'text-forest'}`}>
                Shahidul Uloom
              </p>
              <p className={`font-body text-[10px] font-light tracking-[0.12em] uppercase transition-colors duration-300 ${transparent ? 'text-white/60' : 'text-mid'}`}>
                Hubballi, Karnataka
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.key} className="relative">
                  <button
                    onClick={() => setMoreOpen(!moreOpen)}
                    onBlur={() => setTimeout(() => setMoreOpen(false), 150)}
                    className={`flex items-center gap-1 font-body text-[11px] tracking-[0.12em] uppercase transition-colors duration-300 ${linkColor}`}
                  >
                    More
                    <CaretDown
                      size={11}
                      weight="regular"
                      className={`transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence>
                    {moreOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full right-0 mt-3 bg-white border border-line shadow-hover min-w-[180px] py-2"
                        style={{ borderRadius: '2px' }}
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.key}
                            to={child.path}
                            className="block px-5 py-2.5 font-body text-[11px] tracking-[0.1em] uppercase text-charcoal hover:text-forest hover:bg-panel transition-colors duration-200"
                          >
                            {t(child.key)}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.key}
                  to={link.path}
                  className={`font-body text-[11px] tracking-[0.12em] uppercase transition-colors duration-300 ${location.pathname === link.path ? 'text-gold' : linkColor}`}
                >
                  {t(link.key)}
                </Link>
              )
            )}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Language switcher */}
            <div className="hidden md:block relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                onBlur={() => setTimeout(() => setLangOpen(false), 150)}
                className={`flex items-center gap-1.5 font-body text-[11px] tracking-[0.1em] uppercase transition-colors duration-300 ${linkColor}`}
              >
                <Globe size={14} weight="regular" />
                {LANGS.find((l) => l.code === lang)?.label}
                <CaretDown
                  size={10}
                  weight="regular"
                  className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
                />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-3 bg-white border border-line shadow-hover min-w-[120px] py-2"
                    style={{ borderRadius: '2px' }}
                  >
                    {LANGS.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => { setLang(l.code); setLangOpen(false) }}
                        className={`block w-full text-left px-5 py-2.5 font-body text-[11px] tracking-[0.1em] uppercase transition-colors duration-200 ${lang === l.code ? 'text-forest font-medium' : 'text-charcoal hover:text-forest hover:bg-panel'}`}
                      >
                        {l.full}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Donate CTA */}
            <Link
              to="/donate"
              className="hidden md:inline-flex items-center px-5 py-2 bg-green text-white font-body text-[11px] tracking-[0.12em] uppercase hover:bg-forest transition-colors duration-300"
              style={{ borderRadius: '2px' }}
            >
              {t('nav_donate_btn')}
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setDrawerOpen(true)}
              className={`lg:hidden p-1.5 transition-colors duration-300 ${linkColor}`}
              aria-label="Open menu"
            >
              <List size={24} weight="regular" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-charcoal/40 z-50 backdrop-blur-sm"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[320px] bg-white z-50 flex flex-col overflow-y-auto"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-8 py-6 border-b border-line">
                <div className="flex items-center gap-3">
                  <CircularLogo variant="dark" size={36} />
                  <span className="font-display font-medium text-[14px] text-forest">Shahidul Uloom</span>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="text-mid hover:text-charcoal transition-colors"
                  aria-label="Close menu"
                >
                  <X size={22} weight="regular" />
                </button>
              </div>

              {/* Drawer links */}
              <nav className="flex-1 px-8 py-6 flex flex-col">
                {navLinks.flatMap((link) =>
                  link.children
                    ? link.children.map((child) => (
                        <Link
                          key={child.key}
                          to={child.path}
                          className="py-3.5 font-body text-[11px] tracking-[0.12em] uppercase text-charcoal hover:text-forest border-b border-line/40 transition-colors duration-200"
                        >
                          {t(child.key)}
                        </Link>
                      ))
                    : [
                        <Link
                          key={link.key}
                          to={link.path}
                          className={`py-3.5 font-body text-[11px] tracking-[0.12em] uppercase border-b border-line/40 transition-colors duration-200 ${location.pathname === link.path ? 'text-forest' : 'text-charcoal hover:text-forest'}`}
                        >
                          {t(link.key)}
                        </Link>,
                      ]
                )}
              </nav>

              {/* Drawer footer */}
              <div className="px-8 py-6 border-t border-line space-y-4">
                <div className="flex gap-2">
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => setLang(l.code)}
                      className={`flex-1 py-2 font-body text-[10px] tracking-[0.1em] uppercase border transition-colors duration-200 ${lang === l.code ? 'bg-forest text-white border-forest' : 'border-line text-mid hover:border-green hover:text-forest'}`}
                      style={{ borderRadius: '2px' }}
                    >
                      {l.full}
                    </button>
                  ))}
                </div>
                <Link
                  to="/donate"
                  className="block text-center py-3 bg-green text-white font-body text-[11px] tracking-[0.12em] uppercase hover:bg-forest transition-colors duration-300"
                  style={{ borderRadius: '2px' }}
                >
                  {t('nav_donate_btn')}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
