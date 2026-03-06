import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { House, ForkKnife, Books, TShirt, FirstAid, Bus, ArrowRight } from '@phosphor-icons/react'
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

const facilities = [
  { icon: House, titleKey: 'facility_1_title', descKey: 'facility_1_desc', img: '/images/students-group.jpg' },
  { icon: ForkKnife, titleKey: 'facility_2_title', descKey: 'facility_2_desc', img: '/images/deeniyat-class.jpg' },
  { icon: Books, titleKey: 'facility_3_title', descKey: 'facility_3_desc', img: '/images/study-senior.jpg' },
  { icon: TShirt, titleKey: 'facility_4_title', descKey: 'facility_4_desc', img: null },
  { icon: FirstAid, titleKey: 'facility_5_title', descKey: 'facility_5_desc', img: null },
  { icon: Bus, titleKey: 'facility_6_title', descKey: 'facility_6_desc', img: null },
]

export default function Facilities({ t, lang }) {
  return (
    <>
      <Helmet>
        <title>Facilities — Shahidul Uloom</title>
        <meta name="description" content="Full residential care facilities including accommodation, food, library, medical and more at Shahidul Uloom." />
      </Helmet>

      <PageHero
        title={t('facilities_page_title')}
        subtitle="Everything a student needs to thrive."
        breadcrumb={[{ label: t('facilities_page_title') }]}
        imageUrl="/images/students-main-hall.jpg"
        t={t}
      />

      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="CAMPUS LIFE" heading={t('facilities_heading')} centered />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {facilities.map(({ icon: Icon, titleKey, descKey, img }, i) => (
              <Reveal key={titleKey} delay={i * 0.08}>
                <div className="bg-white border border-line overflow-hidden card-hover" style={{ borderRadius: '2px', borderLeft: '2px solid transparent' }}>
                  {img && (
                    <div className="aspect-[16/9] overflow-hidden">
                      <img src={img} alt={t(titleKey)} className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105" />
                    </div>
                  )}
                  <div className="p-7">
                    <Icon size={26} weight="light" className="text-gold mb-4" />
                    <h3 className="font-display font-light text-[22px] text-charcoal mb-3 leading-tight">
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

      {/* Donations CTA */}
      <section className="section-py bg-forest">
        <div className="max-w-[720px] mx-auto px-6 md:px-10 text-center">
          <Reveal>
            <span className="block w-[60px] h-px bg-gold/50 mx-auto mb-5" />
            <p className="font-body text-[10px] tracking-[0.15em] uppercase text-gold/70 mb-5">SUPPORT US</p>
            <h2 className="font-display font-light text-[32px] md:text-[40px] text-white mb-5 leading-tight">
              {t('facilities_donations_heading')}
            </h2>
            <p className="font-body font-light text-[16px] leading-[1.85] text-white/65 mb-8">
              {t('facilities_donations_body')}
            </p>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold text-gold font-body text-[11px] tracking-[0.14em] uppercase hover:bg-gold hover:text-forest transition-all duration-300"
              style={{ borderRadius: '2px' }}
            >
              {t('facilities_cta')} <ArrowRight size={13} weight="regular" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
