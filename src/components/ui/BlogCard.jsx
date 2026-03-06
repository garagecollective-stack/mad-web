import { Link } from 'react-router-dom'
import { CalendarBlank, Clock, ArrowRight } from '@phosphor-icons/react'

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

export default function BlogCard({ post, lang = 'en', t }) {
  const title = post.title?.[lang] || post.title?.en || ''
  const excerpt = post.excerpt?.[lang] || post.excerpt?.en || ''
  const category = post.category?.[lang] || post.category?.en || post.category || ''

  return (
    <Link to={`/blog/${post.id}`} className="group block bg-white border border-line hover:shadow-hover transition-all duration-500" style={{ borderRadius: '2px' }}>
      {/* Image */}
      <div className="aspect-[16/9] overflow-hidden bg-panel relative">
        {post.imageUrl ? (
          <img
            src={post.imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-amiri text-[48px] text-gold/20">﷽</span>
          </div>
        )}
        {/* Category tag */}
        {category && (
          <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 font-body text-[9px] tracking-[0.14em] uppercase text-gold" style={{ borderRadius: '2px' }}>
            {category}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Meta */}
        <div className="flex items-center gap-4 mb-4">
          <span className="flex items-center gap-1.5 font-body text-[11px] font-light text-mid">
            <CalendarBlank size={12} weight="regular" className="text-gold" />
            {formatDate(post.date)}
          </span>
          {post.readTime && (
            <span className="flex items-center gap-1.5 font-body text-[11px] font-light text-mid">
              <Clock size={12} weight="regular" className="text-gold" />
              {post.readTime} {t ? t('blog_min_read') : 'min read'}
            </span>
          )}
        </div>

        <h3 className="font-display font-light text-[22px] leading-[1.3] text-charcoal mb-3 group-hover:text-forest transition-colors duration-300">
          {title}
        </h3>

        {excerpt && (
          <p className="font-body font-light text-[14px] leading-[1.75] text-mid line-clamp-3 mb-5">
            {excerpt}
          </p>
        )}

        <span className="inline-flex items-center gap-1.5 font-body text-[11px] tracking-[0.1em] uppercase text-forest group-hover:gap-3 transition-all duration-300">
          {t ? t('blog_read_more') : 'Read More'}
          <ArrowRight size={13} weight="regular" />
        </span>
      </div>
    </Link>
  )
}
