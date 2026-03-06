import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { MapPin, Phone, EnvelopeSimple, PaperPlaneTilt, CheckCircle } from '@phosphor-icons/react'
import PageHero from '../components/layout/PageHero'
import SectionHeader from '../components/ui/SectionHeader'
import Toast from '../components/ui/Toast'
import { useInView } from '../hooks/useScrollAnim'

const ease = [0.25, 0.1, 0.25, 1]
const STORAGE_KEY = 'madrasa_contact_submissions'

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

const inputClass = 'w-full px-4 py-3 font-body text-[14px] font-light text-charcoal bg-white border border-line focus:border-green focus:outline-none transition-colors duration-200 placeholder:text-mid/50'

export default function Contact({ t, lang }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [toast, setToast] = useState(false)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const submissions = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    submissions.push({ ...form, submittedAt: new Date().toISOString() })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions))
    setSubmitted(true)
    setToast(true)
    setForm({ name: '', phone: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <Helmet>
        <title>Contact — Shahidul Uloom</title>
        <meta name="description" content="Contact Madarsa-E-Arabiya Shahidul-Uloom in Hubballi, Karnataka. Phone, address and enquiry form." />
      </Helmet>

      <PageHero
        title={t('nav_contact')}
        subtitle="We'd love to hear from you."
        breadcrumb={[{ label: t('nav_contact') }]}
        t={t}
      />

      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Contact Info */}
            <Reveal>
              <span className="gold-line mb-5" />
              <p className="section-label mb-5">GET IN TOUCH</p>
              <h2 className="font-display font-light text-[36px] text-charcoal mb-8 leading-tight">
                Come visit us in Hubballi
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-line flex items-center justify-center shrink-0" style={{ borderRadius: '2px' }}>
                    <MapPin size={18} weight="light" className="text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-[11px] tracking-[0.1em] uppercase text-mid mb-1">Address</p>
                    <p className="font-body font-light text-[15px] leading-[1.7] text-charcoal">
                      Keshwapur, Hubballi,<br />Karnataka 580023, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-line flex items-center justify-center shrink-0" style={{ borderRadius: '2px' }}>
                    <Phone size={18} weight="light" className="text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-[11px] tracking-[0.1em] uppercase text-mid mb-1">Phone</p>
                    <a href="tel:+918867947040" className="block font-body font-light text-[15px] text-charcoal hover:text-forest transition-colors">
                      +91 88679 47040
                    </a>
                    <a href="tel:+918904864028" className="block font-body font-light text-[15px] text-charcoal hover:text-forest transition-colors">
                      +91 89048 64028
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-line flex items-center justify-center shrink-0" style={{ borderRadius: '2px' }}>
                    <EnvelopeSimple size={18} weight="light" className="text-gold" />
                  </div>
                  <div>
                    <p className="font-body text-[11px] tracking-[0.1em] uppercase text-mid mb-1">Email</p>
                    <p className="font-body font-light text-[15px] text-charcoal">shahiduloom@gmail.com</p>
                  </div>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="aspect-[4/3] bg-panel border border-line flex items-center justify-center" style={{ borderRadius: '2px' }}>
                <div className="text-center">
                  <MapPin size={40} weight="light" className="text-gold/40 mx-auto mb-3" />
                  <p className="font-body font-light text-[13px] text-mid">Keshwapur, Hubballi, Karnataka</p>
                </div>
              </div>
            </Reveal>

            {/* Form */}
            <Reveal delay={0.15}>
              <span className="gold-line mb-5" />
              <p className="section-label mb-5">SEND A MESSAGE</p>
              <h2 className="font-display font-light text-[36px] text-charcoal mb-8 leading-tight">
                Send us an enquiry
              </h2>

              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16 border border-line bg-white" style={{ borderRadius: '2px' }}>
                  <CheckCircle size={48} weight="light" className="text-green mb-4" />
                  <h3 className="font-display font-light text-[24px] text-charcoal mb-2">Message Sent</h3>
                  <p className="font-body font-light text-[14px] text-mid mb-6">We'll get back to you as soon as possible.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="font-body text-[11px] tracking-[0.1em] uppercase text-forest"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Name *"
                      className={inputClass}
                      style={{ borderRadius: '2px' }}
                    />
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className={inputClass}
                      style={{ borderRadius: '2px' }}
                    />
                  </div>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    className={inputClass}
                    style={{ borderRadius: '2px' }}
                  />
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    placeholder="Subject *"
                    className={inputClass}
                    style={{ borderRadius: '2px' }}
                  />
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Your Message *"
                    className={inputClass}
                    style={{ borderRadius: '2px', resize: 'none' }}
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-8 py-3.5 bg-green text-white font-body text-[11px] tracking-[0.14em] uppercase hover:bg-forest transition-colors duration-300"
                    style={{ borderRadius: '2px' }}
                  >
                    <PaperPlaneTilt size={15} weight="regular" />
                    Send Message
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <Toast message="Message sent successfully!" visible={toast} onHide={() => setToast(false)} />
    </>
  )
}
