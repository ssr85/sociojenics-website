import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { articlesData } from '../data/articlesData'

const HomeBlogSection = () => {
  const [startIndex, setStartIndex] = useState(0)
  const total = articlesData.length
  const visibleCount = Math.min(3, total)

  const handlePrev = () => setStartIndex((prev) => (prev - 1 + total) % total)
  const handleNext = () => setStartIndex((prev) => (prev + 1) % total)

  const visibleArticles = Array.from({ length: visibleCount }, (_, i) => {
    return articlesData[(startIndex + i) % total]
  })

  return (
    <section className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-pink">
              Insights &amp; Playbooks
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Latest from the Blog
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous blog post"
                className="w-10 h-10 rounded-full glass border border-white/10 hover:border-accent-pink/50 flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-xs text-text-secondary tabular-nums min-w-[3rem] text-center">
                {startIndex + 1} / {total}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next blog post"
                className="w-10 h-10 rounded-full glass border border-white/10 hover:border-accent-pink/50 flex items-center justify-center transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-pink hover:underline"
            >
              View All Blogs <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visibleArticles.map((article) => (
            <Link
              key={article.slug}
              to={`/post/${article.slug}`}
              className="group glass rounded-2xl border border-white/10 overflow-hidden flex flex-col hover:border-accent-pink/40 transition-colors"
            >
              <div className="h-48 overflow-hidden bg-white/5">
                <img
                  src={article.cover}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold leading-snug group-hover:text-accent-pink transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-text-secondary line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-pink">
                  Read Article <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HomeBlogSection
