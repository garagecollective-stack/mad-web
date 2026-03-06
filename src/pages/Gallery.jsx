import { useState, useEffect, useCallback } from 'react'
import { Helmet } from 'react-helmet-async'
import { X, ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import { motion, AnimatePresence } from 'framer-motion'
import PageHero from '../components/layout/PageHero'
import SectionHeader from '../components/ui/SectionHeader'
import { useInView } from '../hooks/useScrollAnim'

const IMAGES = [
  { id: 1,  src: '/images/students-main-hall.jpg',  alt: 'Full student assembly — Shahidul Uloom',         category: 'students',   position: 'center top' },
  { id: 2,  src: '/images/hifz-alif.jpg',            alt: 'Hifz Alif — Quran memorisation class',           category: 'students',   position: 'center' },
  { id: 3,  src: '/images/hifz-c.jpg',               alt: 'Hifz class — students with Quran',               category: 'students',   position: 'center top' },
  { id: 4,  src: '/images/hifz-b.jpg',               alt: 'Hifz B — Quran memorisation',                    category: 'students',   position: 'center top' },
  { id: 5,  src: '/images/hifz-d.jpg',               alt: 'Hifz D — class session',                         category: 'students',   position: 'center top' },
  { id: 6,  src: '/images/nazra-alif.jpg',            alt: 'Nazra Alif — Quran recitation class',            category: 'programs',   position: 'center top' },
  { id: 7,  src: '/images/nazra-b.jpg',               alt: 'Nazra B — recitation class',                     category: 'programs',   position: 'center top' },
  { id: 8,  src: '/images/deeniyat-class.jpg',        alt: 'Deeniyat class — Islamic studies for children',  category: 'programs',   position: 'center top' },
  { id: 9,  src: '/images/arabic-first.jpg',          alt: 'First year Arabic class',                        category: 'programs',   position: 'center top' },
  { id: 10, src: '/images/arabic-second.jpg',         alt: 'Second year Arabic class',                       category: 'programs',   position: 'center top' },
  { id: 11, src: '/images/arabic-third.jpg',          alt: 'Third year Arabic class',                        category: 'programs',   position: 'center top' },
  { id: 12, src: '/images/arabic-fourth.jpg',         alt: 'Fourth year Arabic class',                       category: 'programs',   position: 'center top' },
  { id: 13, src: '/images/arabic-fifth.jpg',          alt: 'Fifth year Arabic class',                        category: 'programs',   position: 'center top' },
  { id: 14, src: '/images/arabic-sixth.jpg',          alt: 'Sixth year Arabic — advanced studies',           category: 'programs',   position: 'center top' },
  { id: 15, src: '/images/farsi-class.jpg',           alt: 'Farsi class — senior students',                  category: 'programs',   position: 'center top' },
  { id: 16, src: '/images/study-senior.jpg',          alt: 'Senior students studying with teacher',          category: 'facilities', position: 'center top' },
  { id: 17, src: '/images/students-group.jpg',        alt: 'Students assembled at Shahidul Uloom',           category: 'students',   position: 'center top' },
]

const ease = [0.25, 0.1, 0.25, 1]

function GalleryItem({ img, onClick }) {
  const { ref, inView } = useInView()
  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, ease }}
      onClick={() => onClick(img)}
      className="relative block aspect-square overflow-hidden bg-panel group"
      style={{ borderRadius: '2px' }}
    >
      <img
        src={img.src}
        alt={img.alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        style={{ objectPosition: img.position || 'center top' }}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/30 transition-colors duration-400" />
    </motion.button>
  )
}

export default function Gallery({ t, lang }) {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const categories = ['all', 'students', 'programs', 'facilities']
  const filtered = filter === 'all' ? IMAGES : IMAGES.filter(img => img.category === filter)

  const lightboxIdx = lightbox ? filtered.findIndex(img => img.id === lightbox.id) : -1

  const prev = useCallback(() => {
    if (lightboxIdx > 0) setLightbox(filtered[lightboxIdx - 1])
  }, [lightboxIdx, filtered])

  const next = useCallback(() => {
    if (lightboxIdx < filtered.length - 1) setLightbox(filtered[lightboxIdx + 1])
  }, [lightboxIdx, filtered])

  useEffect(() => {
    if (!lightbox) return
    const handler = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, prev, next])

  const filterLabel = {
    all: t('gallery_filter_all'),
    students: t('gallery_filter_students'),
    programs: 'Classes',
    facilities: t('gallery_filter_facilities'),
  }

  return (
    <>
      <Helmet>
        <title>Gallery — Shahidul Uloom</title>
        <meta name="description" content="Photo gallery of Madarsa-E-Arabiya Shahidul-Uloom — students, events and facilities." />
      </Helmet>

      <PageHero
        title={t('gallery_page_title')}
        subtitle="Glimpses of life at Shahidul Uloom."
        breadcrumb={[{ label: t('gallery_page_title') }]}
        t={t}
      />

      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 font-body text-[11px] tracking-[0.1em] uppercase border transition-all duration-200 ${filter === cat ? 'bg-forest text-white border-forest' : 'border-line text-mid hover:border-green hover:text-forest'}`}
                style={{ borderRadius: '2px' }}
              >
                {filterLabel[cat]}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.map((img) => (
              <GalleryItem key={img.id} img={img} onClick={setLightbox} />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-charcoal/95 z-50 flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            {/* Counter */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 font-body text-[12px] text-white/40">
              {lightboxIdx + 1} {t('gallery_counter')} {filtered.length}
            </div>

            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
            >
              <X size={24} weight="regular" />
            </button>

            {/* Prev */}
            {lightboxIdx > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); prev() }}
                className="absolute left-4 md:left-8 text-white/60 hover:text-white transition-colors p-2"
              >
                <ArrowLeft size={28} weight="regular" />
              </button>
            )}

            {/* Image */}
            <motion.img
              key={lightbox.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-w-[90vw] max-h-[85vh] object-contain"
              onClick={(e) => e.stopPropagation()}
              style={{ borderRadius: '2px' }}
            />

            {/* Next */}
            {lightboxIdx < filtered.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); next() }}
                className="absolute right-4 md:right-8 text-white/60 hover:text-white transition-colors p-2"
              >
                <ArrowRight size={28} weight="regular" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
