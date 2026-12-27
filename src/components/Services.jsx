import { useRef, useState } from 'react'
import { MessageCircle, Check, Calendar, Play, Pause } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './Services.css'

function GalleryVideoTile({ item }) {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  return (
    <figure className="service-gallery-card">
      <div
        className="service-gallery-img-wrap service-gallery-video-wrap"
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${item.title} video`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            togglePlay()
          }
        }}
      >
        <video
          ref={videoRef}
          playsInline
          muted
          preload="metadata"
          loop
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="service-gallery-video"
        >
          <source src={item.video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <span
          className={`service-gallery-play-badge ${isPlaying ? 'is-playing' : ''}`}
          aria-hidden="true"
        >
          {isPlaying ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
        </span>
      </div>
      <figcaption className="service-gallery-caption">{item.title}</figcaption>
    </figure>
  )
}

export default function Services({ categorySlug = null }) {
  const { services, packages, gallery } = salonData
  const { whatsappNumber } = salonData.contact
  const { navigate } = useNavigation()

  const activeService =
    services.find((s) => s.id === categorySlug) || services[0]

  const relatedPackages = packages.items.filter(
    (pkg) => pkg.serviceId === activeService.id
  )
  const categoryMedia = gallery.filter(
    (item) => item.serviceId === activeService.id
  )

  const handleSelectCategory = (slug) => {
    navigate(`/services/${slug}`)
  }

  const handleEnquireWhatsApp = (subjectTitle) => {
    const text = encodeURIComponent(
      `Hello Ajanta's Salon, I would like to enquire about details and pricing for: ${subjectTitle}.`
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const handleBookService = (serviceTitle) => {
    navigate('/contact', {
      scrollTo: 'appointment',
      service: serviceTitle,
    })
  }

  return (
    <section id="services-list" className="section section-alt services-section" aria-label="Service Category Details">
      <div className="container">
        {/* Category Switcher Navigation */}
        <nav className="service-category-tabs" aria-label="Service Categories">
          {services.map((cat) => {
            const isActive = cat.id === activeService.id
            return (
              <button
                key={cat.id}
                type="button"
                className={`service-tab-btn ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectCategory(cat.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="service-tab-num">{cat.number}</span>
                <span className="service-tab-title">{cat.title}</span>
              </button>
            )
          })}
        </nav>

        {/* Active Category Detail View (Only Selected Category Displayed) */}
        <article
          key={activeService.id}
          id={activeService.id}
          className="service-detail-view"
          aria-label={activeService.title}
        >
          <div className="service-detail-hero">
            {/* Left Column: Heading, Intro, Individual Services & Packages */}
            <div className="service-detail-content">
              <span className="eyebrow">
                {activeService.number} • {activeService.tag}
              </span>
              <h2 className="service-detail-heading">{activeService.title}</h2>
              <p className="service-detail-intro">{activeService.summary}</p>

              <div className="service-detail-block">
                <h3 className="service-detail-subheading">Included Services</h3>
                <ul className="service-items-list" aria-label={`Services in ${activeService.title}`}>
                  {activeService.items.map((item, idx) => (
                    <li key={idx} className="service-item">
                      <Check size={15} className="service-check" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {relatedPackages.length > 0 && (
                <div className="service-detail-block">
                  <h3 className="service-detail-subheading">Packages &amp; Pricing</h3>
                  <div className="service-packages-list">
                    {relatedPackages.map((pkg) => (
                      <div key={pkg.id} className="service-package-item">
                        <div className="service-package-head">
                          <span className="service-package-title">{pkg.title}</span>
                          <span className="service-package-price">
                            {pkg.price ? pkg.price : 'Consultation-based'}
                          </span>
                        </div>
                        <p className="service-package-desc">{pkg.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="service-detail-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => handleBookService(activeService.title)}
                >
                  <Calendar size={16} aria-hidden="true" />
                  <span>Book Appointment</span>
                </button>

                <button
                  type="button"
                  className="btn btn-whatsapp"
                  onClick={() => handleEnquireWhatsApp(activeService.title)}
                  aria-label={`Enquire about ${activeService.title} on WhatsApp`}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>
            </div>

            {/* Right Column: Category Hero Photograph */}
            <div className="service-detail-media">
              <div className="service-detail-frame">
                <ImageWithFallback
                  src={activeService.image}
                  alt={activeService.imageAlt}
                  aspectRatio="4/5"
                  objectPosition={
                    activeService.objectPosition ||
                    (activeService.id === 'makeup-bridal-artistry'
                      ? 'top center'
                      : activeService.id === 'hair-treatments-colour'
                      ? 'center 20%'
                      : 'center center')
                  }
                  className="service-detail-img"
                />
              </div>
            </div>
          </div>

          {/* Combined Category-Specific Photo & Video Gallery */}
          {categoryMedia.length > 0 && (
            <div id="service-gallery" className="service-category-gallery">
              <div className="service-gallery-header">
                <span className="eyebrow">GALLERY</span>
                <h3 className="service-gallery-title">{activeService.title} Gallery</h3>
              </div>

              <div className="service-gallery-grid">
                {categoryMedia.map((item) =>
                  item.type === 'video' ? (
                    <GalleryVideoTile key={item.id} item={item} />
                  ) : (
                    <figure key={item.id} className="service-gallery-card">
                      <div className="service-gallery-img-wrap">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.alt}
                          aspectRatio="3/4"
                          objectPosition={item.objectPosition || 'center center'}
                        />
                      </div>
                      <figcaption className="service-gallery-caption">
                        {item.title}
                      </figcaption>
                    </figure>
                  )
                )}
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  )
}
