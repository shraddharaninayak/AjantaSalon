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

  useScrollReveal()

  // Display only the 3 approved main service categories on the homepage
  const featuredServices = services.slice(0, 3)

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
                src="/images/salon/about-client-hair.jpg"
                alt="Client with radiant hair colour and precision styling at Ajanta's Salon"
                aspectRatio="4/5"
                objectPosition="center bottom"
                className="home-story-img"
              />
            </div>
            <span className="home-story-year" aria-label="Established in 2007">
              EST. 2007
            </span>
          </div>
        </div>
      </section>

      {/* 3. Editorial Services Section (3 Approved Categories Only) */}
      <section id="home-services" className="home-featured-services" aria-label="Our Services">
        <div className="container">
          <div className="section-header reveal">
            <span className="eyebrow">OUR SERVICES</span>
            <h2 className="section-title">Beauty &amp; Care, Thoughtfully Done.</h2>
            <p className="section-subtitle">
              From everyday styling to special occasion transformations, discover services designed around you.
            </p>
          </div>

          <div className="featured-services-grid">
            {featuredServices.map((service, idx) => (
              <article
                key={service.id}
                className={`featured-service-card reveal ${idx > 0 ? `reveal-delay-${idx}` : ''}`}
                data-service={service.id}
              >
                <div
                  className="featured-service-img-wrap"
                  onClick={() => navigate(`/services/${service.id}`)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Explore ${service.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      navigate(`/services/${service.id}`)
                    }
                  }}
                >
                  <ImageWithFallback
                    src={service.image}
                    alt={service.imageAlt}
                    objectPosition={
                      service.objectPosition ||
                      (service.id === 'makeup-bridal-artistry'
                        ? 'top center'
                        : service.id === 'hair-treatments-colour'
                        ? 'center 20%'
                        : 'center')
                    }
                    aspectRatio="4/5"
                  />
                </div>

                <div className="featured-service-body">
                  <span className="featured-service-number">{service.number}</span>
                  <h3 className="featured-service-title">{service.title}</h3>
                  <p className="featured-service-desc">{service.summary}</p>
                  <button
                    type="button"
                    className="featured-service-link"
                    onClick={() => navigate(`/services/${service.id}`)}
                  >
                    <span>Explore Services</span>
                    <ArrowRight size={15} className="featured-service-arrow" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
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
