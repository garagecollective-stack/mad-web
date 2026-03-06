import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Newspaper } from '@phosphor-icons/react'
import PageHero from '../components/layout/PageHero'
import BlogCard from '../components/ui/BlogCard'
import { useBlogs } from '../hooks/useCMS'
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

export default function Blog({ t, lang }) {
  const { blogs } = useBlogs()
  const [filter, setFilter] = useState('all')

  const categories = ['all', ...new Set(blogs.map(b => b.category?.en || b.category).filter(Boolean))]

  const filtered = filter === 'all'
    ? blogs
    : blogs.filter(b => (b.category?.en || b.category) === filter)

  return (
    <>
      <Helmet>
        <title>Blog — Shahidul Uloom</title>
        <meta name="description" content="Articles on Islamic education, Quran, community and knowledge from Shahidul Uloom." />
      </Helmet>

      <PageHero
        title={t('blog_page_title')}
        subtitle="Knowledge shared is knowledge multiplied."
        breadcrumb={[{ label: t('blog_page_title') }]}
        t={t}
      />

      <section className="section-py bg-base">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          {/* Filters */}
          {categories.length > 1 && (
            <Reveal>
              <div className="flex flex-wrap gap-2 mb-10">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-5 py-2 font-body text-[11px] tracking-[0.1em] uppercase border transition-all duration-200 ${filter === cat ? 'bg-forest text-white border-forest' : 'border-line text-mid hover:border-green hover:text-forest'}`}
                    style={{ borderRadius: '2px' }}
                  >
                    {cat === 'all' ? t('blog_filter_all') : cat}
                  </button>
                ))}
              </div>
            </Reveal>
          )}

          {filtered.length === 0 ? (
            <Reveal>
              <div className="text-center py-20 flex flex-col items-center gap-4">
                <Newspaper size={48} weight="light" className="text-line" />
                <p className="font-body font-light text-mid">{t('blog_empty')}</p>
              </div>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post, i) => (
                <Reveal key={post.id} delay={i * 0.08}>
                  <BlogCard post={post} lang={lang} t={t} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
