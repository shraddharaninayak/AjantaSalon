import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Calendar, Phone, Sparkles } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import { useScrollReveal } from '../hooks/useScrollReveal'
import Hero from '../components/Hero'
import SignatureSection from '../components/SignatureSection'
import ImageWithFallback from '../components/ImageWithFallback'
import './HomePage.css'

export default function HomePage() {
  const { navigate } = useNavigation()
  const { primaryPhoneDisplay, primaryPhoneTel } = salonData.contact
  const { services } = salonData
  const stageRefs = useRef([])
  const [stageOffsets, setStageOffsets] = useState([0, 0, 0])

  useScrollReveal()

  // Display only the 3 approved main service categories on the homepage
  const featuredServices = services.slice(0, 3)

  // Stage 1 (Section Transition & Settle) -> Stage 2 (Native Internal Sticky Scroll)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setStageOffsets([0, 0, 0])
      return
    }

    let rafId = null

    const updateStageOffsets = () => {
      rafId = null
      const vh = window.innerHeight || 800
      const settleDist = vh * 0.24

      const next = featuredServices.map((_, idx) => {
        // Band 01 sits in normal flow below the intro bar; Bands 02 & 03 cover the previous band and settle at top: 0
        if (idx === 0) return 0
        const el = stageRefs.current[idx]
        if (!el) return 0
        const top = el.getBoundingClientRect().top

        // Phase A (covering previous band): stage moves 100vh -> 0; keep band flush at stage top
        if (top >= 0) return -settleDist
        // Phase B (settled at top: 0): freeze band at viewport top: 0 for settleDist before Stage 2 sticky scroll begins
        if (top > -settleDist) return -(settleDist + top)
        // Phase C & D (Stage 2 internal sticky scroll & pin): no transform so native position: sticky works untouched
        return 0
      })

      setStageOffsets((prev) => {
        if (
          prev[0] === next[0] &&
          prev[1] === next[1] &&
          prev[2] === next[2]
        ) {
          return prev
        }
        return next
      })
    }

    const handleScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateStageOffsets)
    }

    updateStageOffsets()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [featuredServices.length])

  return (
    <div className="home-page-root page-transition">
      {/* 1. Hero Section with Actual Salon Context & Dual CTAs */}
      <Hero />

      {/* 2. Editorial About Us Section */}
      <section className="home-intro-section" aria-label="Our Story — Ajanta's Salon">
        <div className="container home-story-grid">
          {/* Left Side: Editorial Storytelling */}
          <div className="home-story-content reveal">
            <span className="home-story-label">OUR STORY</span>

            <h2 className="home-story-heading">
              More than beauty.
              <br />
              <em>A tradition of care.</em>
            </h2>

            <p className="home-story-preface">
              Every beautiful transformation begins with care.
            </p>

            <div className="home-story-body">
              <p>
                Since 2007, Ajanta&apos;s Salon for He &amp; She has been a place where personal style meets thoughtful care. Built on a passion for hair and beauty, our journey has been about helping every individual feel confident, comfortable and beautiful.
              </p>
              <p>
                From everyday grooming to special occasion styling, we believe every client deserves attention that feels personal.
              </p>
            </div>

            <button
              type="button"
              className="home-story-link"
              onClick={() => navigate('/about')}
            >
              <span>Discover Our Story</span>
              <ArrowRight size={16} className="home-story-link-arrow" aria-hidden="true" />
            </button>
          </div>

          {/* Right Side: Editorial Salon Photography */}
          <div className="home-story-visual reveal reveal-delay-1">
            <div className="home-story-image-wrap">
              <ImageWithFallback
                src="/images/salon/our-story-salon.jpg"
                alt="Stylist attending to a client inside Ajanta's Salon for He & She"
                aspectRatio="4/5"
                objectPosition="center center"
                className="home-story-img"
              />
            </div>
            <span className="home-story-year" aria-label="Established in 2007">
              EST. 2007
            </span>
          </div>
        </div>
      </section>

      {/* 3. Sticky Text Overlay Services Showcase (Pure CSS Sticky Text Over Scrolling Photographs) */}
      <section
        id="home-services"
        className="home-services-editorial-section"
        aria-label="Our Services"
      >
        <div className="home-services-intro-bar">
          <div className="container home-services-intro-inner reveal">
            <div>
              <span className="eyebrow">OUR SERVICES</span>
              <h2 className="home-services-heading">Beauty &amp; Care, Thoughtfully Done.</h2>
            </div>
            <p className="home-services-intro-desc">
              From everyday styling to special occasion transformations, discover services designed around you.
            </p>
          </div>
        </div>

        <div className="home-services-bands">
          {featuredServices.map((service, idx) => {
            const offsetY = stageOffsets[idx] ?? 0
            const stageClass =
              idx === 0
                ? 'home-service-stage home-service-stage-first'
                : idx === featuredServices.length - 1
                ? 'home-service-stage home-service-stage-cover home-service-stage-last'
                : 'home-service-stage home-service-stage-cover'

            return (
              <div
                key={service.id}
                ref={(el) => {
                  stageRefs.current[idx] = el
                }}
                className={stageClass}
                style={{ zIndex: idx + 1 }}
              >
                <article
                  className="home-service-band"
                  data-service={service.id}
                  style={
                    offsetY !== 0
                      ? { transform: `translate3d(0, ${offsetY}px, 0)` }
                      : undefined
                  }
                >
                  {/* Framed Editorial Photograph (Moves Naturally With Scroll) */}
                  <div className="home-service-band-bg" aria-hidden="true">
                    <img
                      src={service.image}
                      alt=""
                      loading="eager"
                      decoding="async"
                      style={{
                        objectPosition:
                          service.id === 'haircuts-styling'
                            ? 'center 35%'
                            : service.id === 'hair-treatments-colour'
                            ? 'center 22%'
                            : 'center top',
                      }}
                    />
                  </div>

                  {/* Sticky Text Layer (Stage 2: Stays Vertically Centred Until Band Reaches Its End) */}
                  <div className="home-service-band-sticky-layer">
                    <div className="container">
                      <div className="home-service-band-content">
                        <span className="home-service-band-num">{service.number}</span>
                        <h3 className="home-service-band-title">{service.title}</h3>
                        <p className="home-service-band-desc">{service.summary}</p>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => navigate(`/services/${service.id}`)}
                        >
                          <span>Explore Services</span>
                          <ArrowRight size={16} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            )
          })}
        </div>
      </section>

      {/* 4. Meet the People Behind the Care (Our Team) */}
      <SignatureSection />

      {/* 5. Clear Appointment Booking CTA Banner */}
      <section className="home-booking-banner" aria-label="Appointment Callout">
        <div className="container">
          <div className="home-booking-card reveal">
            <div className="home-booking-text">
              <span className="eyebrow">RESERVATIONS & INQUIRIES</span>
              <h2 className="home-booking-title">Ready for Your Next Salon Visit?</h2>
              <p className="home-booking-subtitle">
                We accommodate visits throughout the week at our Sharanpur Road salon. Send a quick WhatsApp enquiry or call our desk to reserve your preferred slot.
              </p>
            </div>
            <div className="home-booking-actions">
              <button
                type="button"
                className="btn btn-champagne"
                onClick={() => navigate('/contact', { scrollTo: 'appointment' })}
              >
                <Calendar size={16} aria-hidden="true" />
                <span>Book an Appointment</span>
              </button>
              <a
                href={`tel:${primaryPhoneTel}`}
                className="btn btn-outline-light"
              >
                <Phone size={15} aria-hidden="true" />
                <span>Call: {primaryPhoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
