import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { articlesData } from '../data/articlesData'

const BlogPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-36 pb-24 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-pink">
              Insights &amp; Playbooks
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Sociojenics Blog
            </h1>
            <p className="text-text-secondary">
              Practical strategies on branding, social media content batching, and organic growth for founders in Malaysia, Australia, and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articlesData.map((article) => (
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
                    <h2 className="text-lg font-bold leading-snug group-hover:text-accent-pink transition-colors">
                      {article.title}
                    </h2>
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
      </main>
      <Footer />
    </div>
  )
}

export default BlogPage
