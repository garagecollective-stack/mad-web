import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, CalendarBlank, Clock, ArrowRight } from '@phosphor-icons/react'
import BlogCard from '../components/ui/BlogCard'
import { useBlogs } from '../hooks/useCMS'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

export default function BlogPost({ t, lang }) {
  const { id } = useParams()
  const { blogs } = useBlogs()
  const post = blogs.find(b => b.id === id)

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-base pt-[72px]">
        <p className="font-display font-light text-[28px] text-charcoal mb-4">Post not found.</p>
        <Link to="/blog" className="inline-flex items-center gap-2 font-body text-[12px] tracking-[0.1em] uppercase text-forest">
          <ArrowLeft size={14} weight="regular" /> {t('blog_back')}
        </Link>
      </div>
    )
  }

  const title = post.title?.[lang] || post.title?.en || ''
  const body = post.body?.[lang] || post.body?.en || ''
  const excerpt = post.excerpt?.[lang] || post.excerpt?.en || ''
  const category = post.category?.[lang] || post.category?.en || post.category || ''
  const related = blogs.filter(b => b.id !== id).slice(0, 3)

  return (
    <>
      <Helmet>
        <title>{title} — Shahidul Uloom Blog</title>
        <meta name="description" content={excerpt} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": title,
          "datePublished": post.date,
          "description": excerpt,
          "author": { "@type": "Organization", "name": "Shahidul Uloom" }
        })}</script>
      </Helmet>

      {/* Hero image */}
      <div className="pt-[72px] bg-forest">
        <div className="relative h-[50vh] min-h-[320px] overflow-hidden">
          {post.imageUrl ? (
            <>
              <img src={post.imageUrl} alt={title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-forest/60" />
            </>
          ) : (
            <div className="w-full h-full bg-forest flex items-center justify-center">
              <span className="font-amiri text-[80px] text-white/10">﷽</span>
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 max-w-[900px] mx-auto">
            {category && (
              <span className="inline-block mb-4 px-3 py-1 bg-gold text-forest font-body text-[10px] tracking-[0.14em] uppercase" style={{ borderRadius: '2px' }}>
                {category}
              </span>
            )}
            <h1 className="font-display font-light text-[36px] md:text-[52px] text-white leading-[1.1] tracking-[-0.01em]">
              {title}
            </h1>
          </div>
        </div>
      </div>

      <article className="section-py bg-base">
        <div className="max-w-[720px] mx-auto px-6 md:px-10">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-5 mb-8 pb-8 border-b border-line">
            <Link to="/blog" className="flex items-center gap-1.5 font-body text-[11px] tracking-[0.1em] uppercase text-mid hover:text-forest transition-colors">
              <ArrowLeft size={13} weight="regular" /> {t('blog_back')}
            </Link>
            <span className="flex items-center gap-1.5 font-body text-[12px] font-light text-mid">
              <CalendarBlank size={13} weight="regular" className="text-gold" />
              {formatDate(post.date)}
            </span>
            {post.readTime && (
              <span className="flex items-center gap-1.5 font-body text-[12px] font-light text-mid">
                <Clock size={13} weight="regular" className="text-gold" />
                {post.readTime} {t('blog_min_read')}
              </span>
            )}
          </div>

          {/* Excerpt */}
          {excerpt && (
            <p className="font-display font-light text-[20px] leading-[1.65] text-mid italic mb-8">
              {excerpt}
            </p>
          )}

          {/* Body */}
          {body ? (
            <div
              className="font-body font-light text-[16px] leading-[1.9] text-charcoal space-y-5 [&_p]:mb-5"
              dangerouslySetInnerHTML={{ __html: body.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br/>') }}
            />
          ) : (
            <p className="font-body font-light text-[16px] leading-[1.9] text-mid">
              {excerpt}
            </p>
          )}
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="section-py bg-panel border-t border-line">
          <div className="max-w-[1200px] mx-auto px-6 md:px-10">
            <div className="flex items-center justify-between mb-10">
              <h2 className="font-display font-light text-[28px] text-charcoal">{t('blog_related')}</h2>
              <Link to="/blog" className="hidden md:flex items-center gap-2 font-body text-[11px] tracking-[0.1em] uppercase text-forest hover:gap-4 transition-all duration-300">
                {t('blog_view_all')} <ArrowRight size={13} weight="regular" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map(post => (
                <BlogCard key={post.id} post={post} lang={lang} t={t} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
