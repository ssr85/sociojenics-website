import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Lenis from '@studio-freight/lenis'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Industries from './components/Industries'
import Contact from './components/Contact'
import CTABanner from './components/CTABanner'
import HomeSuccessStories from './components/HomeSuccessStories'
import PartnersTestimonials from './components/PartnersTestimonials'
import HomeBlogSection from './components/HomeBlogSection'
import Footer from './components/Footer'
import SuccessStories from './pages/SuccessStories'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import FaqPage from './pages/FaqPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import NotFound from './pages/NotFound'
import ScrollToTop from './components/ScrollToTop'
import TrackingLine from './components/TrackingLine'

// Home page as its own component so Lenis works per-route
function HomePage() {
  useEffect(() => {
    const lenis = new Lenis()
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CTABanner />
        <Industries />
        <HomeSuccessStories />
        <PartnersTestimonials />
        <HomeBlogSection />
        <Contact hideFormOnMobile />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <>
      <ScrollToTop />
      <TrackingLine />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/success-stories" element={<SuccessStories />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/post/:slug" element={<BlogPostPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
