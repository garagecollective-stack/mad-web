import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Copy, Check, Phone, ForkKnife, House, BookOpen, FirstAid, Lightning, TShirt, Medal, Bus, ArrowRight } from '@phosphor-icons/react'
import PageHero from '../components/layout/PageHero'
import SectionHeader from '../components/ui/SectionHeader'
import Toast from '../components/ui/Toast'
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

const impacts = [
  { icon: ForkKnife, titleKey: 'donate_impact_1_title', descKey: 'donate_impact_1_desc' },
  { icon: House, titleKey: 'donate_impact_2_title', descKey: 'donate_impact_2_desc' },
  { icon: BookOpen, titleKey: 'donate_impact_3_title', descKey: 'donate_impact_3_desc' },
  { icon: FirstAid, titleKey: 'donate_impact_4_title', descKey: 'donate_impact_4_desc' },
  { icon: Lightning, titleKey: 'donate_impact_5_title', descKey: 'donate_impact_5_desc' },
  { icon: TShirt, titleKey: 'donate_impact_6_title', descKey: 'donate_impact_6_desc' },
  { icon: Medal, titleKey: 'donate_impact_7_title', descKey: 'donate_impact_7_desc' },
  { icon: Bus, titleKey: 'donate_impact_8_title', descKey: 'donate_impact_8_desc' },
]

export default function Donate({ t, lang }) {
  const [copied, setCopied] = useState(false)
  const [toast, setToast] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText('2949101003973').then(() => {
      setCopied(true)
      setToast(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  return (
    <>
      <Helmet>
        <title>Donate — Shahidul Uloom</title>
        <meta name="description" content="Donate to Madarsa-E-Arabiya Shahidul-Uloom and support orphan children's education and care." />
      </Helmet>

      <PageHero
        title={t('donate_page_title')}
        subtitle="Your generosity changes lives."
        breadcrumb={[{ label: t('donate_page_title') }]}
        imageUrl="/images/deeniyat-class.jpg"
        t={t}
      />

      {/* Impact grid */}
      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="YOUR IMPACT" heading={t('donate_impact_heading')} centered />
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {impacts.map(({ icon: Icon, titleKey, descKey }, i) => (
              <Reveal key={titleKey} delay={i * 0.06}>
                <div className="bg-white border border-line p-6 text-center" style={{ borderRadius: '2px' }}>
                  <Icon size={28} weight="light" className="text-gold mx-auto mb-4" />
                  <h3 className="font-display font-light text-[17px] text-charcoal mb-2 leading-tight">
                    {t(titleKey)}
                  </h3>
                  <p className="font-body font-light text-[12px] leading-[1.7] text-mid">
                    {t(descKey)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bank details */}
      <section className="section-py bg-panel">
        <div className="max-w-[800px] mx-auto px-6 md:px-10">
          <Reveal>
            <SectionHeader label="BANK TRANSFER" heading={t('donate_bank_heading')} centered />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 bg-white border border-line overflow-hidden" style={{ borderRadius: '2px' }}>
              {/* Trust name header */}
              <div className="bg-forest px-8 py-6">
                <p className="font-body text-[10px] tracking-[0.15em] uppercase text-gold/70 mb-2">Beneficiary</p>
                <h3 className="font-display font-light text-[22px] text-white leading-tight">
                  {t('donate_trust_name')}
                </h3>
              </div>

              {/* Details */}
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { label: t('donate_account'), value: '2949101003973', copyable: true },
                  { label: t('donate_ifsc'), value: 'CNRB0002949' },
                  { label: t('donate_bank'), value: 'Canara Bank' },
                  { label: t('donate_branch'), value: 'Keshwapur, Hubballi' },
                  { label: t('donate_account_type'), value: t('donate_account_type_val') },
                ].map((item) => (
                  <div key={item.label} className="border-b border-line pb-5 last:border-0">
                    <p className="font-body text-[10px] tracking-[0.12em] uppercase text-mid mb-1">{item.label}</p>
                    <div className="flex items-center gap-3">
                      <p className="font-display font-light text-[20px] text-charcoal">{item.value}</p>
                      {item.copyable && (
                        <button
                          onClick={handleCopy}
                          className="ml-auto flex items-center gap-1.5 px-4 py-2 border border-line font-body text-[11px] tracking-[0.08em] uppercase text-mid hover:border-green hover:text-forest transition-colors duration-200"
                          style={{ borderRadius: '2px' }}
                        >
                          {copied ? <Check size={13} weight="regular" className="text-green" /> : <Copy size={13} weight="regular" />}
                          {copied ? 'Copied' : t('donate_copy_btn')}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Islamic note */}
              <div className="border-t border-line px-8 py-5 bg-panel/50">
                <p className="font-body font-light text-[13px] leading-[1.75] text-mid">
                  <span className="text-gold font-medium">{t('donate_islamic_heading')}: </span>
                  {t('donate_islamic_body')}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact for donations */}
      <section className="section-py bg-white border-t border-line">
        <div className="max-w-[600px] mx-auto px-6 text-center">
          <Reveal>
            <span className="gold-line mx-auto mb-5" />
            <h2 className="font-display font-light text-[32px] text-charcoal mb-4">
              {t('donate_contact_heading')}
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <a
                href="tel:+918867947040"
                className="inline-flex items-center gap-2 px-7 py-3 bg-green text-white font-body text-[11px] tracking-[0.12em] uppercase hover:bg-forest transition-colors duration-300"
                style={{ borderRadius: '2px' }}
              >
                <Phone size={14} weight="regular" />
                +91 88679 47040
              </a>
              <a
                href="tel:+918904864028"
                className="inline-flex items-center gap-2 px-7 py-3 border border-line text-charcoal font-body text-[11px] tracking-[0.12em] uppercase hover:border-green hover:text-forest transition-colors duration-300"
                style={{ borderRadius: '2px' }}
              >
                <Phone size={14} weight="regular" />
                +91 89048 64028
              </a>
            </div>
            <p className="font-body font-light text-[14px] text-mid mt-8 italic">
              {t('donate_closing')}
            </p>
          </Reveal>
        </div>
      </section>

      <Toast message={t('donate_copied')} visible={toast} onHide={() => setToast(false)} />
    </>
  )
}
