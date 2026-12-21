import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { articlesData } from '../data/articlesData'

const BlogPostPage = () => {
  const { slug } = useParams()
  const article = articlesData.find((a) => a.slug === slug)

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-36 pb-24 px-6 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold">Article not found</h1>
            <Link to="/blog" className="text-accent-pink hover:underline inline-flex items-center gap-2">
              <ArrowLeft size={16} /> Back to Blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-36 pb-24 px-6">
        <article className="max-w-3xl mx-auto space-y-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent-pink transition-colors"
          >
            <ArrowLeft size={16} /> Back to all articles
          </Link>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {article.title}
          </h1>

          <div className="rounded-3xl overflow-hidden glass border border-white/10">
            <img src={article.cover} alt={article.title} className="w-full max-h-[420px] object-cover" />
          </div>

          <div className="space-y-5 text-text-secondary leading-relaxed text-base md:text-lg">
            {article.blocks.map((block, i) => (
              <p key={i}>{block}</p>
            ))}
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-secondary">
              Want Sociojenics to execute this for your brand in Malaysia or Australia?
            </p>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-accent-pink text-white font-semibold hover:opacity-90 transition-opacity shrink-0"
            >
              Start a Project
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}

export default BlogPostPage
