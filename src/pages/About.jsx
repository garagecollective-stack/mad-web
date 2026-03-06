import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowRight } from '@phosphor-icons/react'
import PageHero from '../components/layout/PageHero'
import SectionHeader from '../components/ui/SectionHeader'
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

const timeline = [
  { year: '2011', key: 'timeline_2011' },
  { year: '2013', key: 'timeline_2013' },
  { year: '2016', key: 'timeline_2016' },
  { year: '2020', key: 'timeline_2020' },
  { year: '2023', key: 'timeline_2023' },
  { year: '2025', key: 'timeline_2025' },
]

export default function About({ t, lang }) {
  return (
    <>
      <Helmet>
        <title>About Us — Shahidul Uloom</title>
        <meta name="description" content="Learn about Madarsa-E-Arabiya Shahidul-Uloom, our founder, journey and mission since 2011." />
      </Helmet>

      <PageHero
        title={t('about_page_title')}
        subtitle="Rooted in faith. Growing in knowledge."
        breadcrumb={[{ label: t('about_page_title') }]}
        imageUrl="/images/students-main-hall.jpg"
        t={t}
      />

      {/* What is a Madrasa */}
      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <img
                src="/images/hifz-alif.jpg"
                alt="Hifz class in session"
                className="w-full aspect-[4/3] object-cover object-center"
                style={{ borderRadius: '2px' }}
              />
            </Reveal>
            <Reveal delay={0.15}>
              <span className="gold-line mb-5" />
              <p className="section-label mb-4">WHAT IS A MADRASA</p>
              <h2 className="font-display font-light text-[36px] md:text-[44px] text-charcoal leading-[1.15] tracking-[-0.01em] mb-6">
                {t('about_what_madrasa_heading')}
              </h2>
              <p className="font-body font-light text-[16px] leading-[1.85] text-mid">
                {t('about_what_madrasa_body')}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section-py bg-panel">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="LEADERSHIP" heading={t('about_founder_heading')} centered />
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12">
            <Reveal delay={0.1}>
              <div className="bg-white border border-line p-10" style={{ borderRadius: '2px' }}>
                <span className="gold-line mb-6" />
                <h3 className="font-display font-light text-[28px] text-charcoal mb-1 leading-tight">
                  {t('about_founder_name')}
                </h3>
                <p className="section-label mb-6">{t('about_founder_role')}</p>
                <p className="font-body font-light text-[15px] leading-[1.9] text-mid">
                  {t('about_founder_bio')}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <img
                src="/images/students-group.jpg"
                alt="Students at Shahidul Uloom"
                className="w-full aspect-[4/5] object-cover object-top"
                style={{ borderRadius: '2px' }}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Journey / Timeline */}
      <section className="section-py bg-white">
        <div className="max-w-[900px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="OUR STORY" heading={t('about_journey_heading')} centered />
          </Reveal>

          <div className="relative mt-16">
            {/* Vertical line */}
            <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-line -translate-x-1/2" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.08}>
                  <div className={`relative flex items-start gap-8 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Content */}
                    <div className={`flex-1 pb-2 pl-14 md:pl-0 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                      <span className="section-label block mb-2">{item.year}</span>
                      <p className="font-body font-light text-[15px] leading-[1.8] text-mid">
                        {t(item.key)}
                      </p>
                    </div>

                    {/* Dot */}
                    <div className="absolute left-[28px] md:left-1/2 -translate-x-1/2 w-[14px] h-[14px] rounded-full bg-gold border-2 border-white shadow-sm mt-1 shrink-0" />

                    {/* Empty half on desktop */}
                    <div className="hidden md:block flex-1" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modern context */}
      <section className="section-py bg-forest relative overflow-hidden">
        <div className="max-w-[800px] mx-auto px-6 md:px-10 text-center relative z-10">
          <Reveal>
            <span className="gold-line mx-auto mb-5" />
            <p className="section-label mb-5">TODAY</p>
            <h2 className="font-display font-light text-[36px] md:text-[48px] text-white leading-[1.15] mb-6">
              {t('about_modern_heading')}
            </h2>
            <p className="font-body font-light text-[16px] leading-[1.85] text-white/65 mb-10">
              {t('about_modern_body')}
            </p>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold text-gold font-body text-[11px] tracking-[0.14em] uppercase hover:bg-gold hover:text-forest transition-all duration-300"
              style={{ borderRadius: '2px' }}
            >
              {t('about_support_cta')} <ArrowRight size={13} weight="regular" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
