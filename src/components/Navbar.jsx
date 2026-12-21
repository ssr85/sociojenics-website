import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Phone, Menu, X, Mail } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const WhatsAppIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.01c-.24.68-1.4 1.3-1.94 1.38-.49.07-1.12.1-1.81-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
    </svg>
)

const Navbar = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const isHome = location.pathname === '/'
    const [menuOpen, setMenuOpen] = useState(false)
    const [showFloatingMail, setShowFloatingMail] = useState(false)

    // Opacity fade when CTA banner is in view
    const rawOpacity = useMotionValue(1)
    const opacity = useSpring(rawOpacity, { stiffness: 60, damping: 20 })

    useEffect(() => {
        if (!isHome) { rawOpacity.set(1); setShowFloatingMail(false); return }
        const ctaEl = document.getElementById('cta-banner')
        if (!ctaEl) return
        const observer = new IntersectionObserver(
            ([entry]) => {
                rawOpacity.set(entry.isIntersecting ? 0 : 1)
                setShowFloatingMail(entry.isIntersecting)
            },
            { threshold: 0.2 }
        )
        observer.observe(ctaEl)
        return () => observer.disconnect()
    }, [isHome, rawOpacity])

    // Close menu on route change
    useEffect(() => { setMenuOpen(false) }, [location])

    const handleSection = (hash) => (e) => {
        e.preventDefault()
        setMenuOpen(false)
        if (isHome) {
            const el = document.getElementById(hash)
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
            navigate(`/#${hash}`)
        }
    }

    const navLinks = [
        { type: 'section', label: 'Home', hash: 'hero' },
        { type: 'section', label: 'Services', hash: 'services' },
        { type: 'link', label: 'About', to: '/about' },
        { type: 'link', label: 'Successes', to: '/success-stories' },
        { type: 'link', label: 'Blog', to: '/blog' },
        { type: 'link', label: 'FAQ', to: '/faq' },
        { type: 'link', label: 'Contact', to: '/contact' },
    ]

    return (
        <>
            <div className="fixed top-0 left-0 right-0 z-50 px-6 pt-6 pointer-events-none">
                <motion.nav
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    style={{ opacity }}
                    className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center glass pointer-events-auto"
                >
                {/* Logo — text only, no icon */}
                <Link
                    to="/"
                    onClick={() => isHome && window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="cursor-pointer"
                >
                    <span className="text-xl font-extrabold tracking-tighter uppercase">SOCIOJENICS</span>
                </Link>

                {/* Desktop nav links */}
                <div className="hidden md:flex gap-8 text-sm font-medium">
                    {navLinks.map((item) =>
                        item.type === 'section' ? (
                            <a key={item.label} href={`#${item.hash}`} onClick={handleSection(item.hash)} className="hover:text-accent-pink transition-colors">
                                {item.label}
                            </a>
                        ) : (
                            <Link key={item.label} to={item.to} className={`hover:text-accent-pink transition-colors ${location.pathname === item.to ? 'text-accent-pink' : ''}`}>
                                {item.label}
                            </Link>
                        )
                    )}
                </div>

                {/* Desktop right controls: WhatsApp, Phone, Envelope */}
                <div className="hidden md:flex items-center gap-2.5">
                    <a
                        href="https://wa.me/60123013043"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-9 h-9 rounded-full glass border border-white/15 text-white hover:border-white/40 hover:bg-white/10 transition-colors duration-300"
                        aria-label="WhatsApp +60 123 013 043"
                    >
                        <WhatsAppIcon />
                    </a>
                    <a
                        href="tel:+60123013043"
                        className="relative flex items-center justify-center w-9 h-9 rounded-full glass border border-accent-pink/30 text-accent-pink hover:bg-accent-pink/10 transition-colors duration-300"
                        aria-label="Call +60 123 013 043"
                    >
                        <span className="absolute inset-0 rounded-full border border-accent-pink/40 animate-ping opacity-40" />
                        <Phone size={15} strokeWidth={2.5} />
                    </a>
                    <Link
                        to="/contact"
                        className="flex items-center justify-center w-9 h-9 rounded-full glass border border-white/15 text-white hover:border-accent-pink/50 hover:text-accent-pink transition-colors duration-300"
                        aria-label="Contact form"
                    >
                        <Mail size={15} strokeWidth={2.2} />
                    </Link>
                </div>

                {/* Mobile right controls */}
                <div className="flex md:hidden items-center gap-3">
                    {/* Phone CTA icon */}
                    <Link
                        to="/contact"
                        className="relative flex items-center justify-center w-9 h-9 rounded-full glass border border-accent-pink/30 text-accent-pink hover:bg-accent-pink/10 transition-colors duration-300"
                        aria-label="Contact us"
                    >
                        {/* Pulsing ring */}
                        <span className="absolute inset-0 rounded-full border border-accent-pink/40 animate-ping opacity-40" />
                        <Phone size={15} strokeWidth={2.5} />
                    </Link>

                    {/* Burger icon */}
                    <button
                        onClick={() => setMenuOpen((o) => !o)}
                        className="flex items-center justify-center w-9 h-9 rounded-full glass border border-white/10 hover:border-accent-pink/40 text-text-primary transition-colors duration-300"
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? <X size={16} /> : <Menu size={16} />}
                    </button>
                </div>
            </motion.nav>
            </div>

            {/* Mobile slide-down menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        key="mobile-menu"
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="fixed top-[88px] left-6 right-6 z-40 glass rounded-2xl border border-white/10 overflow-hidden md:hidden"
                    >
                        <div className="flex flex-col py-4">
                            {navLinks.map((item, i) =>
                                item.type === 'section' ? (
                                    <motion.a
                                        key={item.label}
                                        href={`#${item.hash}`}
                                        onClick={handleSection(item.hash)}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="px-6 py-3 text-sm font-semibold hover:text-accent-pink hover:bg-white/5 transition-colors duration-200"
                                    >
                                        {item.label}
                                    </motion.a>
                                ) : (
                                    <motion.div
                                        key={item.label}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                    >
                                        <Link
                                            to={item.to}
                                            onClick={() => setMenuOpen(false)}
                                            className={`block px-6 py-3 text-sm font-semibold hover:text-accent-pink hover:bg-white/5 transition-colors duration-200 ${location.pathname === item.to ? 'text-accent-pink' : ''}`}
                                        >
                                            {item.label}
                                        </Link>
                                    </motion.div>
                                )
                            )}

                            {/* CTA row */}
                            <div className="mx-6 mt-3 pt-3 border-t border-white/5">
                                <Link
                                    to="/contact"
                                    onClick={() => setMenuOpen(false)}
                                    className="btn-primary w-full text-center text-xs uppercase tracking-widest py-3 block"
                                >
                                    Let's Talk
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Backdrop to close menu */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        key="backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setMenuOpen(false)}
                        className="fixed inset-0 z-30 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Floating circular envelope button when header fades out */}
            <AnimatePresence>
                {showFloatingMail && (
                    <motion.div
                        key="floating-mail"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.25 }}
                        className="fixed bottom-6 right-6 z-50"
                    >
                        <Link
                            to="/contact"
                            aria-label="Contact us"
                            className="w-14 h-14 rounded-full bg-accent-pink text-white shadow-lg shadow-accent-pink/30 flex items-center justify-center hover:scale-110 transition-transform"
                        >
                            <Mail size={22} />
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Navbar
