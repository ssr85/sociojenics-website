import { useState } from 'react'
import { ChevronDown, Calendar } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { faqs, agencyInfo } from '../data/migrationData'

const FaqPage = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-36 pb-24 px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-pink">
              FAQ
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Everything you need to know about working with Sociojenics across Malaysia, Australia, and worldwide.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div key={item.q} className="glass rounded-2xl border border-white/10 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 hover:text-accent-pink transition-colors"
                  >
                    <span className="font-semibold text-base md:text-lg">{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-accent-pink' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm md:text-base text-text-secondary leading-relaxed border-t border-white/5 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="glass p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold">Still have questions?</h2>
              <p className="text-sm text-text-secondary mt-1">
                Book a free 30-minute discovery call directly with our team.
              </p>
            </div>
            <a
              href={agencyInfo.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent-pink text-white font-semibold hover:opacity-90 transition-opacity shrink-0"
            >
              <Calendar size={16} /> Book 30-Min Call
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default FaqPage
