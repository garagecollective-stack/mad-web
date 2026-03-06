import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { User } from '@phosphor-icons/react'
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

const committee = [
  { nameKey: 'management_president', role: 'management_president', name: 'Hafiz Abdul Rasheed' },
  { nameKey: 'management_vp', role: 'management_vp', name: 'Moulana Ismail Saheb' },
  { nameKey: 'management_secretary', role: 'management_secretary', name: 'Hafiz Muhammad Yusuf' },
  { nameKey: 'management_treasurer', role: 'management_treasurer', name: 'Muhammad Ibrahim Saheb' },
  { nameKey: 'management_member', role: 'management_member', name: 'Hafiz Abdul Majeed' },
  { nameKey: 'management_member', role: 'management_member', name: 'Muhammad Saleem Saheb' },
]

export default function Management({ t, lang }) {
  return (
    <>
      <Helmet>
        <title>Management — Shahidul Uloom</title>
        <meta name="description" content="Meet the founder, management committee and dedicated staff of Madarsa-E-Arabiya Shahidul-Uloom." />
      </Helmet>

      <PageHero
        title={t('management_page_title')}
        subtitle="Committed leaders guiding our institution."
        breadcrumb={[{ label: t('management_page_title') }]}
        t={t}
      />

      {/* Founder */}
      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="FOUNDER" heading={t('management_founder_section')} centered />
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12">
            <Reveal>
              <img
                src="/images/students-group.jpg"
                alt="Students at Shahidul Uloom"
                className="w-full aspect-[3/4] object-cover object-top"
                style={{ borderRadius: '2px' }}
              />
            </Reveal>
            <Reveal delay={0.15}>
              <span className="gold-line mb-5" />
              <p className="section-label mb-4">{t('about_founder_role')}</p>
              <h2 className="font-display font-light text-[32px] text-charcoal mb-5 leading-tight">
                {t('about_founder_name')}
              </h2>
              <p className="font-body font-light text-[16px] leading-[1.9] text-mid">
                {t('about_founder_bio')}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Committee */}
      <section className="section-py bg-panel">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="GOVERNANCE" heading={t('management_committee_heading')} centered />
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {committee.map((member, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="bg-white border border-line p-7 text-center" style={{ borderRadius: '2px' }}>
                  <div className="w-16 h-16 rounded-full bg-panel border border-line flex items-center justify-center mx-auto mb-5">
                    <User size={28} weight="light" className="text-mid" />
                  </div>
                  <h3 className="font-display font-light text-[20px] text-charcoal mb-1">{member.name}</h3>
                  <span className="section-label">{t(member.role)}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="section-py bg-white">
        <div className="max-w-[800px] mx-auto px-6 md:px-10 text-center">
          <Reveal>
            <SectionHeader label="OUR PEOPLE" heading={t('management_staff_heading')} centered />
            <div className="mt-10 p-10 bg-panel border border-line" style={{ borderRadius: '2px' }}>
              <p className="font-display font-light text-[64px] text-charcoal leading-none mb-3">21</p>
              <span className="gold-line mx-auto mb-4" />
              <p className="font-body font-light text-[16px] text-mid">{t('management_staff_desc')}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
