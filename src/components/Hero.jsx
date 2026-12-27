import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Calendar } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Hero.css'

export default function Hero() {
  const { heroSubheadline } = salonData.brand
  const { navigate } = useNavigation()
  const trackRef = useRef(null)
  const [interiorOpacity, setInteriorOpacity] = useState(0)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setInteriorOpacity(0)
      return
    }

    let rafId = null

    const updateScrollProgress = () => {
      rafId = null
      if (!trackRef.current) return
      const rect = trackRef.current.getBoundingClientRect()
      const scrollableDistance = trackRef.current.offsetHeight - window.innerHeight
      if (scrollableDistance <= 0) {
        setInteriorOpacity(0)
        return
      }
      const scrolled = Math.max(0, -rect.top)
      const progress = Math.min(1, scrolled / scrollableDistance)
      setInteriorOpacity(progress)
    }

    const handleScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateScrollProgress)
    }

    updateScrollProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      id="home"
      ref={trackRef}
      className="hero-scroll-track"
      aria-label="Hero Section"
    >
      <div className="hero-sticky-viewport">
        {/* Full-Bleed Background Media Layers (Both Always Mounted) */}
        <div className="hero-bg-layers" aria-hidden="true">
          <img
            src="/images/salon/hero-exterior.jpg"
            alt=""
            loading="eager"
            decoding="async"
            className="hero-bg-img hero-bg-exterior"
          />
          <img
            src="/images/salon/hero-interior.jpg"
            alt=""
            loading="eager"
            decoding="async"
            className="hero-bg-img hero-bg-interior"
            style={{ opacity: interiorOpacity }}
          />
          <div className="hero-scrim" />
        </div>

        {/* Stable Foreground Hero Content */}
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              A little time <br className="hero-br" />
              <em>for yourself.</em>
            </h1>

            <p className="hero-lead">
              {heroSubheadline}
            </p>

            <div className="hero-cta-group">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate('/contact', { scrollTo: 'appointment' })}
              >
                <Calendar size={17} aria-hidden="true" />
                <span>Book an Appointment</span>
              </button>

              <button
                type="button"
                className="btn btn-outline-light"
                onClick={() => navigate('/services')}
              >
                <span>Explore Our Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
