import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Microphone, MapPin, Flag, Star, Trophy, Medal, ArrowRight } from '@phosphor-icons/react'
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

const programs = [
  { icon: Microphone, titleKey: 'program_speaking_title', descKey: 'program_speaking_desc' },
  { icon: MapPin, titleKey: 'program_outreach_title', descKey: 'program_outreach_desc' },
  { icon: Flag, titleKey: 'program_independence_title', descKey: 'program_independence_desc' },
  { icon: Star, titleKey: 'program_republic_title', descKey: 'program_republic_desc' },
  { icon: Trophy, titleKey: 'program_eid_title', descKey: 'program_eid_desc' },
  { icon: Medal, titleKey: 'program_sports_title', descKey: 'program_sports_desc' },
  { icon: Star, titleKey: 'program_prize_title', descKey: 'program_prize_desc' },
]

export default function SpecialPrograms({ t, lang }) {
  return (
    <>
      <Helmet>
        <title>Special Programs — Shahidul Uloom</title>
        <meta name="description" content="Special programs at Shahidul Uloom: public speaking, outreach, Eid, sports day and more." />
      </Helmet>

      <PageHero
        title={t('programs_page_title')}
        subtitle="Beyond the classroom — building complete human beings."
        breadcrumb={[{ label: t('programs_page_title') }]}
        t={t}
      />

      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="ENRICHMENT" heading={t('programs_heading')} centered />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {programs.map(({ icon: Icon, titleKey, descKey }, i) => (
              <Reveal key={titleKey} delay={i * 0.07}>
                <div className="flex gap-6 p-7 bg-white border border-line card-hover" style={{ borderRadius: '2px', borderLeft: '2px solid transparent' }}>
                  <div className="shrink-0 w-12 h-12 border border-line flex items-center justify-center" style={{ borderRadius: '2px' }}>
                    <Icon size={22} weight="light" className="text-gold" />
                  </div>
                  <div>
                    <h3 className="font-display font-light text-[22px] text-charcoal mb-2 leading-tight">
                      {t(titleKey)}
                    </h3>
                    <p className="font-body font-light text-[14px] leading-[1.75] text-mid">
                      {t(descKey)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-panel border-t border-line">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <Reveal>
            <span className="gold-line mx-auto mb-5" />
            <h2 className="font-display font-light text-[32px] text-charcoal mb-5">
              Support These Programs
            </h2>
            <p className="font-body font-light text-[15px] leading-[1.85] text-mid mb-8">
              Your donations help fund these enriching activities that shape the next generation of Muslim leaders.
            </p>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-green text-white font-body text-[11px] tracking-[0.14em] uppercase hover:bg-forest transition-colors duration-300"
              style={{ borderRadius: '2px' }}
            >
              {t('programs_cta')} <ArrowRight size={13} weight="regular" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
