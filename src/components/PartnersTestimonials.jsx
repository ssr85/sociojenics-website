import { Quote } from 'lucide-react'
import { partners, testimonials } from '../data/migrationData'

const PartnersTestimonials = () => {
  return (
    <section className="py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Prestigious Partners */}
        <div className="space-y-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-accent-pink">
            Trusted Globally
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Our Prestigious Partners
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="group p-2 h-32 flex items-center justify-center"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-24 max-w-full object-contain scale-125 brightness-110 contrast-125 drop-shadow-[0_0_12px_rgba(255,255,255,0.28)] group-hover:scale-[1.38] group-hover:drop-shadow-[0_0_18px_rgba(236,72,153,0.55)] transition-all duration-300"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-pink">
              Client Voices
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              What Our Partners Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="glass p-8 rounded-3xl border border-white/10 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <Quote className="text-accent-pink" size={24} />
                  <p className="text-sm md:text-base text-text-secondary leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <p className="text-sm font-semibold text-white">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PartnersTestimonials
