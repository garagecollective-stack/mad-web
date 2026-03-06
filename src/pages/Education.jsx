import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { BookOpen, GraduationCap, Users, Globe, ArrowRight, Clock } from '@phosphor-icons/react'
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

const islamicSubjects = [
  { key: 'edu_tafseer' },
  { key: 'edu_hadith' },
  { key: 'edu_fiqh' },
  { key: 'edu_arabic_sub' },
]

const dailySchedule = [
  { time: 'Fajr', activity: 'Fajr prayer + Morning revision' },
  { time: '7:00', activity: 'Breakfast + Morning duties' },
  { time: '8:00', activity: 'Academic classes begin' },
  { time: '13:00', activity: 'Dhuhr prayer + Lunch + Rest' },
  { time: '15:00', activity: 'Asr prayer + Afternoon classes' },
  { time: '17:30', activity: 'Evening activities + Maghrib' },
  { time: '20:00', activity: 'Isha prayer + Evening revision' },
  { time: '21:30', activity: 'Study time + Sleep' },
]

export default function Education({ t, lang }) {
  return (
    <>
      <Helmet>
        <title>Education & Programs — Shahidul Uloom</title>
        <meta name="description" content="Comprehensive Islamic education: Hifz, Tajweed, 8-year Aalim course, and modern subjects at Shahidul Uloom." />
      </Helmet>

      <PageHero
        title={t('edu_page_title')}
        subtitle="Where sacred knowledge meets modern excellence."
        breadcrumb={[{ label: t('edu_page_title') }]}
        imageUrl="/images/hifz-c.jpg"
        t={t}
      />

      {/* Main programs */}
      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="PROGRAMS" heading={t('edu_courses_heading')} centered />
          </Reveal>

          <div className="mt-14 space-y-16">
            {/* Hifz */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <Reveal>
                <img
                  src="/images/hifz-alif.jpg"
                  alt="Hifz class — students memorising Quran"
                  className="w-full aspect-[4/3] object-cover object-center"
                  style={{ borderRadius: '2px' }}
                />
              </Reveal>
              <Reveal delay={0.15}>
                <BookOpen size={32} weight="light" className="text-gold mb-5" />
                <h3 className="font-display font-light text-[32px] text-charcoal mb-4 leading-tight">
                  {t('edu_hifz_title')}
                </h3>
                <p className="font-body font-light text-[16px] leading-[1.85] text-mid mb-5">
                  {t('edu_hifz_full_desc')}
                </p>
                <div className="flex items-center gap-3 text-mid font-body text-[13px] font-light">
                  <Clock size={14} weight="regular" className="text-gold" />
                  4 dedicated classes available
                </div>
              </Reveal>
            </div>

            <div className="h-px bg-line" />

            {/* Tajweed */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <Reveal delay={0.15} className="lg:order-2">
                <img
                  src="/images/hifz-d.jpg"
                  alt="Tajweed and Nazra class"
                  className="w-full aspect-[4/3] object-cover object-top"
                  style={{ borderRadius: '2px' }}
                />
              </Reveal>
              <Reveal className="lg:order-1">
                <GraduationCap size={32} weight="light" className="text-gold mb-5" />
                <h3 className="font-display font-light text-[32px] text-charcoal mb-4 leading-tight">
                  {t('edu_tajweed_title')}
                </h3>
                <p className="font-body font-light text-[16px] leading-[1.85] text-mid mb-5">
                  {t('edu_tajweed_full_desc')}
                </p>
                <div className="flex items-center gap-3 text-mid font-body text-[13px] font-light">
                  <Clock size={14} weight="regular" className="text-gold" />
                  4 levels for all abilities
                </div>
              </Reveal>
            </div>

            <div className="h-px bg-line" />

            {/* Aalim */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <Reveal>
                <img
                  src="/images/arabic-sixth.jpg"
                  alt="Aalim course — advanced Arabic studies"
                  className="w-full aspect-[4/3] object-cover object-top"
                  style={{ borderRadius: '2px' }}
                />
              </Reveal>
              <Reveal delay={0.15}>
                <Users size={32} weight="light" className="text-gold mb-5" />
                <h3 className="font-display font-light text-[32px] text-charcoal mb-4 leading-tight">
                  {t('edu_aalim_title')}
                </h3>
                <p className="font-body font-light text-[16px] leading-[1.85] text-mid mb-5">
                  {t('edu_aalim_full_desc')}
                </p>
                <div className="flex items-center gap-3 text-mid font-body text-[13px] font-light">
                  <Clock size={14} weight="regular" className="text-gold" />
                  8-year comprehensive program
                </div>
              </Reveal>
            </div>

            <div className="h-px bg-line" />

            {/* Modern */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <Reveal delay={0.15} className="lg:order-2">
                <img
                  src="/images/study-senior.jpg"
                  alt="Students with teacher"
                  className="w-full aspect-[4/3] object-cover object-top"
                  style={{ borderRadius: '2px' }}
                />
              </Reveal>
              <Reveal className="lg:order-1">
                <Globe size={32} weight="light" className="text-gold mb-5" />
                <h3 className="font-display font-light text-[32px] text-charcoal mb-4 leading-tight">
                  {t('edu_modern_title')}
                </h3>
                <p className="font-body font-light text-[16px] leading-[1.85] text-mid mb-5">
                  {t('edu_subjects_desc')}
                </p>
                <div className="flex items-center gap-3 text-mid font-body text-[13px] font-light">
                  <Clock size={14} weight="regular" className="text-gold" />
                  Includes SSLC preparation
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Islamic Subjects */}
      <section className="section-py bg-panel">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="CURRICULUM" heading={t('edu_islamic_subjects_heading')} centered />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
            {islamicSubjects.map(({ key }, i) => (
              <Reveal key={key} delay={i * 0.08}>
                <div className="bg-white border border-line p-7 card-hover" style={{ borderRadius: '2px', borderLeft: '2px solid transparent' }}>
                  <h3 className="font-display font-light text-[22px] text-charcoal mb-3 leading-tight">
                    {t(`${key}_title`)}
                  </h3>
                  <p className="font-body font-light text-[14px] leading-[1.75] text-mid">
                    {t(`${key}_desc`)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Routine */}
      <section className="section-py bg-white">
        <div className="max-w-[700px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="ROUTINE" heading={t('edu_routine_heading')} centered />
          </Reveal>
          <div className="mt-12">
            {dailySchedule.map((item, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="flex items-center gap-6 py-4 border-b border-line last:border-0">
                  <span className="font-display font-light text-[16px] text-gold w-16 shrink-0 text-right">
                    {item.time}
                  </span>
                  <div className="w-px h-5 bg-line shrink-0" />
                  <span className="font-body font-light text-[14px] text-mid">{item.activity}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enroll CTA */}
      <section className="section-py bg-forest">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <Reveal>
            <span className="block w-[60px] h-px bg-gold/60 mx-auto mb-5" />
            <h2 className="font-display font-light text-[36px] text-white mb-5 leading-tight">
              {t('enroll_heading')}
            </h2>
            <p className="font-body font-light text-[16px] leading-[1.85] text-white/65 mb-8">
              {t('enroll_body')}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold text-gold font-body text-[11px] tracking-[0.14em] uppercase hover:bg-gold hover:text-forest transition-all duration-300"
              style={{ borderRadius: '2px' }}
            >
              {t('edu_enroll_cta')} <ArrowRight size={13} weight="regular" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
