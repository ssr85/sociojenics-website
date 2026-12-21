import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, TrendingUp, Users } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { agencyInfo } from '../data/migrationData'

const AboutPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-36 pb-24 px-6">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Founder Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent-pink">
                <Sparkles size={14} /> About Sociojenics
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                Meet {agencyInfo.founder}
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed">
                I&apos;m a digital creator passionate about crafting innovative design and marketing solutions for entrepreneurs who want their brands to stand out. Just like you, I am driven to grow and succeed.
              </p>
              <p className="text-base text-text-secondary leading-relaxed">
                Headquartered in Kuala Lumpur, Malaysia and partnering closely with ambitious brands across <strong className="text-white">Malaysia and Australia</strong>, Sociojenics has assisted numerous entrepreneurs and women-led businesses in launching, scaling, and building sustainable revenue streams.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-pink text-white font-semibold hover:opacity-90 transition-opacity"
                >
                  Scope Your Project <ArrowRight size={16} />
                </Link>
                <a
                  href={agencyInfo.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-white/15 hover:border-accent-pink/50 font-semibold transition-colors"
                >
                  Book 30-Min Discovery Call
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="glass p-3 rounded-3xl overflow-hidden border border-white/10">
                <img
                  src="/media/portfolio/jennifer.jpg"
                  alt="Jennifer Ahluwalia — Founder of Sociojenics"
                  className="w-full h-[420px] object-cover object-top rounded-2xl"
                />
              </div>
            </motion.div>
          </div>

          {/* Impact Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass p-8 rounded-2xl border border-white/10 space-y-2">
              <TrendingUp className="text-accent-pink" size={24} />
              <p className="text-3xl font-extrabold">1M+ Views</p>
              <p className="text-sm text-text-secondary">
                Generated across organic social media and short-form video campaigns—tripling reach for client brands.
              </p>
            </div>
            <div className="glass p-8 rounded-2xl border border-white/10 space-y-2">
              <Users className="text-accent-pink" size={24} />
              <p className="text-3xl font-extrabold">AU &amp; MY Focus</p>
              <p className="text-sm text-text-secondary">
                Kuala Lumpur creative hub serving startups and SMEs across Malaysia, Australia, and global markets.
              </p>
            </div>
            <div className="glass p-8 rounded-2xl border border-white/10 space-y-2">
              <Sparkles className="text-accent-pink" size={24} />
              <p className="text-3xl font-extrabold">Kaizen Approach</p>
              <p className="text-sm text-text-secondary">
                Continuous, data-backed refinement of your brand messaging, visuals, and conversion funnels.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AboutPage
