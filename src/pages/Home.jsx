import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Users, GraduationCap, Mosque, Phone, HandHeart } from '@phosphor-icons/react'
import SectionHeader from '../components/ui/SectionHeader'
import StatCounter from '../components/ui/StatCounter'
import EventCard from '../components/ui/EventCard'
import BlogCard from '../components/ui/BlogCard'
import IslamicWatermark from '../components/svg/IslamicWatermark'
import { useEvents, useBlogs } from '../hooks/useCMS'
import { useInView } from '../hooks/useScrollAnim'

const ease = [0.25, 0.1, 0.25, 1]

function Reveal({ children, delay = 0, className = '' }) {
  const { ref, inView } = useInView()
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Home({ t, lang }) {
  const { events } = useEvents()
  const { blogs } = useBlogs()
  const upcomingEvents = events.slice(0, 3)
  const latestBlogs = blogs.slice(0, 3)

  return (
    <>
      <Helmet>
        <title>Madarsa-E-Arabiya Shahidul-Uloom — Hubballi</title>
        <meta name="description" content="A residential Islamic educational institution dedicated to nurturing orphan and underprivileged children since 2011, Hubballi, Karnataka." />
      </Helmet>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Photo bg */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-top"
          style={{ backgroundImage: 'url("/images/students-main-hall.jpg")' }}
        />
        {/* Layered overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest/80 via-forest/65 to-forest/85" />

        {/* Subtle watermark */}
        <IslamicWatermark className="absolute inset-0 w-full h-full" opacity={0.06} />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-10 py-24 text-center">
          {/* Bismillah */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="mb-10"
          >
            <p className="font-amiri text-[36px] md:text-[48px] text-white/90 leading-none mb-2">
              {t('hero_bismillah')}
            </p>
            <p className="font-body text-[11px] tracking-[0.2em] text-white/40 uppercase">
              {t('hero_bismillah_transliteration')}
            </p>
          </motion.div>

          {/* Gold line */}
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.4 }}
            className="block h-px w-[60px] bg-gold mx-auto mb-8"
          />

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.5 }}
            className="font-display font-light text-[44px] md:text-[64px] lg:text-[76px] text-white leading-[1.08] tracking-[-0.02em] mb-6 max-w-[780px] mx-auto"
          >
            {t('hero_title')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.7 }}
            className="font-body font-light text-[17px] leading-[1.8] text-white/65 max-w-[560px] mx-auto mb-10"
          >
            {t('hero_desc')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-forest font-body text-[12px] tracking-[0.14em] uppercase font-medium hover:bg-white hover:text-forest transition-colors duration-300"
              style={{ borderRadius: '2px' }}
            >
              <HandHeart size={15} weight="regular" />
              {t('hero_cta_donate')}
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-white/40 text-white font-body text-[12px] tracking-[0.14em] uppercase hover:border-white hover:bg-white/10 transition-colors duration-300"
              style={{ borderRadius: '2px' }}
            >
              {t('hero_cta_learn')}
              <ArrowRight size={13} weight="regular" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-body text-[10px] tracking-[0.18em] uppercase text-white/30">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          />
        </motion.div>
      </section>

      {/* ── Stats ────────────────────────────────────────────── */}
      <section className="section-py bg-white border-b border-line">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
            <StatCounter value={200} suffix="+" label={t('stats_students')} />
            <StatCounter value={21} label={t('stats_teachers')} />
            <StatCounter value={14} suffix="+" label={t('stats_years')} />
            <StatCounter value={8} label={t('stats_courses')} />
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────────── */}
      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <Reveal>
              <div className="relative">
                <img
                  src="/images/study-senior.jpg"
                  alt="Students studying with teacher"
                  className="w-full aspect-[4/5] object-cover"
                  style={{ borderRadius: '2px' }}
                />
                {/* Gold frame accent */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 border border-gold/30 -z-10" style={{ borderRadius: '2px' }} />
              </div>
            </Reveal>

            {/* Text */}
            <Reveal delay={0.15}>
              <span className="gold-line mb-5" />
              <p className="section-label mb-4">{t('about_established')}</p>
              <h2 className="font-display font-light text-[36px] md:text-[48px] text-charcoal leading-[1.15] tracking-[-0.01em] mb-6">
                {t('about_heading')}
              </h2>
              <p className="font-body font-light text-[16px] leading-[1.85] text-mid mb-8">
                {t('about_body')}
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {[t('about_pill1'), t('about_pill2'), t('about_pill3')].map((pill) => (
                  <span
                    key={pill}
                    className="px-4 py-2 border border-line bg-panel font-body text-[12px] font-light text-mid"
                    style={{ borderRadius: '2px' }}
                  >
                    {pill}
                  </span>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-body text-[12px] tracking-[0.12em] uppercase text-forest hover:gap-4 transition-all duration-300"
              >
                {t('about_cta')} <ArrowRight size={14} weight="regular" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Education ────────────────────────────────────────── */}
      <section className="section-py bg-panel">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="EDUCATION" heading={t('edu_heading')} centered />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              { icon: BookOpen, title: t('edu_hifz_title'), desc: t('edu_hifz_desc') },
              { icon: Mosque, title: t('edu_tajweed_title'), desc: t('edu_tajweed_desc') },
              { icon: GraduationCap, title: t('edu_aalim_title'), desc: t('edu_aalim_desc') },
              { icon: Users, title: t('edu_modern_title'), desc: t('edu_modern_desc') },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="bg-white border border-line p-7 card-hover h-full" style={{ borderRadius: '2px', borderLeft: '2px solid transparent' }}>
                  <item.icon size={28} weight="light" className="text-gold mb-5" />
                  <h3 className="font-display font-light text-[20px] text-charcoal mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-body font-light text-[14px] leading-[1.75] text-mid">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <div className="text-center mt-10">
              <Link
                to="/education"
                className="inline-flex items-center gap-2 px-7 py-3 border border-green text-forest font-body text-[11px] tracking-[0.12em] uppercase hover:bg-green hover:text-white transition-colors duration-300"
                style={{ borderRadius: '2px' }}
              >
                {t('edu_view_all')} <ArrowRight size={13} weight="regular" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Why choose us ────────────────────────────────────── */}
      <section className="section-py bg-forest relative overflow-hidden">
        <IslamicWatermark className="absolute inset-0 w-full h-full" opacity={0.05} />
        <div className="relative max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="OUR DIFFERENCE" heading={t('why_heading')} centered light />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { title: t('why_1_title'), desc: t('why_1_desc') },
              { title: t('why_2_title'), desc: t('why_2_desc') },
              { title: t('why_3_title'), desc: t('why_3_desc') },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="text-center px-4">
                  <span className="gold-line mx-auto mb-5" />
                  <h3 className="font-display font-light text-[22px] text-white mb-3 leading-tight">
                    {item.title}
                  </h3>
                  <p className="font-body font-light text-[14px] leading-[1.8] text-white/60">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Donate CTA ───────────────────────────────────────── */}
      <section className="section-py bg-white">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <img
                src="/images/deeniyat-class.jpg"
                alt="Children in class"
                className="w-full aspect-[4/3] object-cover object-top"
                style={{ borderRadius: '2px' }}
              />
            </Reveal>
            <Reveal delay={0.15}>
              <span className="gold-line mb-5" />
              <p className="section-label mb-4">{t('cta_donate_label')}</p>
              <h2 className="font-display font-light text-[36px] md:text-[44px] text-charcoal leading-[1.15] tracking-[-0.01em] mb-6">
                {t('cta_donate_heading')}
              </h2>
              <p className="font-body font-light text-[16px] leading-[1.85] text-mid mb-8">
                {t('cta_donate_body')}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/donate"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-green text-white font-body text-[11px] tracking-[0.12em] uppercase hover:bg-forest transition-colors duration-300"
                  style={{ borderRadius: '2px' }}
                >
                  <HandHeart size={14} weight="regular" />
                  {t('cta_donate_btn')}
                </Link>
                <Link
                  to="/donate"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 border border-line text-charcoal font-body text-[11px] tracking-[0.12em] uppercase hover:border-green hover:text-forest transition-colors duration-300"
                  style={{ borderRadius: '2px' }}
                >
                  {t('cta_bank_btn')} <ArrowRight size={13} weight="regular" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Events ───────────────────────────────────────────── */}
      <section className="section-py bg-panel">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between mb-12">
            <Reveal>
              <SectionHeader label="CALENDAR" heading={t('events_heading')} centered={false} />
            </Reveal>
            <Reveal>
              <Link
                to="/events"
                className="hidden md:inline-flex items-center gap-2 font-body text-[11px] tracking-[0.12em] uppercase text-forest hover:gap-4 transition-all duration-300"
              >
                {t('events_view_all')} <ArrowRight size={13} weight="regular" />
              </Link>
            </Reveal>
          </div>

          {upcomingEvents.length === 0 ? (
            <p className="font-body font-light text-mid text-center py-12">{t('events_empty')}</p>
          ) : (
            <div className="space-y-0">
              {upcomingEvents.map((event, i) => (
                <Reveal key={event.id} delay={i * 0.08}>
                  <EventCard event={event} lang={lang} />
                </Reveal>
              ))}
            </div>
          )}

          <Reveal>
            <div className="text-center mt-8 md:hidden">
              <Link to="/events" className="inline-flex items-center gap-2 font-body text-[11px] tracking-[0.12em] uppercase text-forest">
                {t('events_view_all')} <ArrowRight size={13} weight="regular" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Blog ─────────────────────────────────────────────── */}
      <section className="section-py bg-white">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="flex items-end justify-between mb-12">
            <Reveal>
              <SectionHeader label="INSIGHTS" heading={t('blog_heading')} centered={false} />
            </Reveal>
            <Reveal>
              <Link
                to="/blog"
                className="hidden md:inline-flex items-center gap-2 font-body text-[11px] tracking-[0.12em] uppercase text-forest hover:gap-4 transition-all duration-300"
              >
                {t('blog_view_all')} <ArrowRight size={13} weight="regular" />
              </Link>
            </Reveal>
          </div>

          {latestBlogs.length === 0 ? (
            <p className="font-body font-light text-mid text-center py-12">{t('blog_empty')}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestBlogs.map((post, i) => (
                <Reveal key={post.id} delay={i * 0.1}>
                  <BlogCard post={post} lang={lang} t={t} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Community CTA ────────────────────────────────────── */}
      <section className="section-py bg-base border-t border-line">
        <div className="max-w-[800px] mx-auto px-6 md:px-10 text-center">
          <Reveal>
            <span className="gold-line mx-auto mb-5" />
            <p className="section-label mb-5">JOIN US</p>
            <h2 className="font-display font-light text-[36px] md:text-[52px] text-charcoal leading-[1.15] tracking-[-0.01em] mb-6">
              {t('community_heading')}
            </h2>
            <p className="font-body font-light text-[16px] leading-[1.85] text-mid mb-10">
              {t('community_body')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+918867947040"
                className="inline-flex items-center gap-2 px-7 py-3 bg-green text-white font-body text-[11px] tracking-[0.12em] uppercase hover:bg-forest transition-colors duration-300"
                style={{ borderRadius: '2px' }}
              >
                <Phone size={14} weight="regular" />
                {t('community_call')}
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 border border-line text-charcoal font-body text-[11px] tracking-[0.12em] uppercase hover:border-green hover:text-forest transition-colors duration-300"
                style={{ borderRadius: '2px' }}
              >
                {t('community_visit')} <ArrowRight size={13} weight="regular" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
