import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { CalendarBlank } from '@phosphor-icons/react'
import PageHero from '../components/layout/PageHero'
import EventCard from '../components/ui/EventCard'
import { useEvents } from '../hooks/useCMS'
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

const FILTERS = ['all', 'eid', 'milad', 'academic', 'sports', 'community']

export default function Events({ t, lang }) {
  const { events } = useEvents()
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all'
    ? events
    : events.filter(e => e.category === filter)

  const filterLabel = {
    all: t('events_filter_all'),
    eid: t('events_filter_eid'),
    milad: t('events_filter_milad'),
    academic: t('events_filter_academic'),
    sports: t('events_filter_sports'),
    community: t('events_filter_community'),
  }

  return (
    <>
      <Helmet>
        <title>Events — Shahidul Uloom</title>
        <meta name="description" content="Upcoming events at Madarsa-E-Arabiya Shahidul-Uloom — Eid, Milad, academic events and more." />
      </Helmet>

      <PageHero
        title={t('events_page_title')}
        subtitle="Community gatherings, celebrations and milestones."
        breadcrumb={[{ label: t('events_page_title') }]}
        t={t}
      />

      <section className="section-py bg-base">
        <div className="max-w-[900px] mx-auto px-6 md:px-10">
          {/* Filters */}
          <Reveal>
            <div className="flex flex-wrap gap-2 mb-10">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2 font-body text-[11px] tracking-[0.1em] uppercase border transition-all duration-200 ${filter === f ? 'bg-forest text-white border-forest' : 'border-line text-mid hover:border-green hover:text-forest'}`}
                  style={{ borderRadius: '2px' }}
                >
                  {filterLabel[f]}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Events list */}
          {filtered.length === 0 ? (
            <Reveal>
              <div className="text-center py-20 flex flex-col items-center gap-4">
                <CalendarBlank size={48} weight="light" className="text-line" />
                <h3 className="font-display font-light text-[24px] text-charcoal">
                  {t('events_empty_heading')}
                </h3>
                <p className="font-body font-light text-[14px] text-mid">{t('events_empty_desc')}</p>
              </div>
            </Reveal>
          ) : (
            <div>
              {filtered.map((event, i) => (
                <Reveal key={event.id} delay={i * 0.06}>
                  <EventCard event={event} lang={lang} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
