import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Star, Users, Handshake, Heart, GraduationCap } from '@phosphor-icons/react'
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

const values = [
  { icon: BookOpen, key: 'value_1' },
  { icon: Star, key: 'value_2' },
  { icon: Handshake, key: 'value_3' },
  { icon: GraduationCap, key: 'value_4' },
  { icon: Heart, key: 'value_5' },
  { icon: Users, key: 'value_6' },
]

export default function Mission({ t, lang }) {
  return (
    <>
      <Helmet>
        <title>Mission & Vision — Shahidul Uloom</title>
        <meta name="description" content="Our mission: authentic Islamic education for orphan children. Our vision: a respected Darul Uloom serving Hubballi." />
      </Helmet>

      <PageHero
        title={t('mission_page_title')}
        subtitle="Guided by purpose. Driven by faith."
        breadcrumb={[{ label: t('mission_page_title') }]}
        imageUrl="/images/hifz-c.jpg"
        t={t}
      />

      {/* Mission & Vision */}
      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="bg-white border border-line p-10 h-full" style={{ borderRadius: '2px', borderTop: '3px solid #16663E' }}>
                <span className="gold-line mb-6" />
                <p className="section-label mb-4">OUR MISSION</p>
                <h2 className="font-display font-light text-[28px] text-charcoal mb-5 leading-tight">
                  {t('mission_card_title')}
                </h2>
                <p className="font-body font-light text-[15px] leading-[1.9] text-mid">
                  {t('mission_card_body')}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="bg-forest border border-forest p-10 h-full relative overflow-hidden" style={{ borderRadius: '2px' }}>
                <span className="block w-[60px] h-px bg-gold/60 mb-6" />
                <p className="font-body text-[10px] tracking-[0.15em] uppercase text-gold/70 mb-4">OUR VISION</p>
                <h2 className="font-display font-light text-[28px] text-white mb-5 leading-tight">
                  {t('vision_card_title')}
                </h2>
                <p className="font-body font-light text-[15px] leading-[1.9] text-white/65">
                  {t('vision_card_body')}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-py bg-panel">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="PRINCIPLES" heading={t('values_heading')} centered />
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {values.map(({ icon: Icon, key }, i) => (
              <Reveal key={key} delay={i * 0.08}>
                <div className="bg-white border border-line p-7 card-hover" style={{ borderRadius: '2px', borderLeft: '2px solid transparent' }}>
                  <Icon size={26} weight="light" className="text-gold mb-4" />
                  <h3 className="font-display font-light text-[20px] text-charcoal mb-2 leading-tight">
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

      {/* Five Aims */}
      <section className="section-py bg-white">
        <div className="max-w-[900px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="AIMS" heading={t('purpose_heading')} centered />
          </Reveal>
          <div className="mt-12 space-y-0">
            {[1, 2, 3, 4, 5].map((n, i) => (
              <Reveal key={n} delay={i * 0.08}>
                <div className="flex gap-6 py-6 border-b border-line last:border-0">
                  <span className="font-display font-light text-[48px] leading-none text-gold/25 shrink-0 w-12 text-center">
                    {n}
                  </span>
                  <p className="font-body font-light text-[16px] leading-[1.85] text-mid pt-2">
                    {t(`purpose_${n}`)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-py bg-base border-t border-line">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <Reveal>
            <span className="gold-line mx-auto mb-5" />
            <h2 className="font-display font-light text-[36px] text-charcoal mb-5 leading-tight">
              Support Our Mission
            </h2>
            <p className="font-body font-light text-[15px] leading-[1.85] text-mid mb-8">
              Every donation helps us achieve these aims — providing authentic education to children who need it most.
            </p>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-green text-white font-body text-[11px] tracking-[0.14em] uppercase hover:bg-forest transition-colors duration-300"
              style={{ borderRadius: '2px' }}
            >
              {t('nav_donate_btn')} <ArrowRight size={13} weight="regular" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
