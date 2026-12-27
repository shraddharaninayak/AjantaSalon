import { Sparkles, Camera, ArrowRight } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import ImageWithFallback from './ImageWithFallback'
import './SignatureSection.css'

export default function SignatureSection() {
  const { tag, title, subtitle, description, showcase } = salonData.team
  const { navigate } = useNavigation()

  const handleVisitGallery = () => {
    navigate('/services/haircuts-styling', { scrollTo: 'service-gallery' })
  }

  const renderShowcaseCard = (item, keyPrefix, isDuplicate = false) => (
    <div
      key={`${keyPrefix}-${item.id}`}
      className="team-showcase-card"
      aria-hidden={isDuplicate || undefined}
    >
      <div className="team-showcase-frame">
        {item.image ? (
          <ImageWithFallback
            src={item.image}
            alt={item.caption}
            aspectRatio="4/5"
            objectPosition={item.objectPosition || 'center center'}
            className="team-showcase-img"
          />
        ) : (
          <div className="team-showcase-placeholder">
            <div className="team-showcase-icon">
              <Camera size={24} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <span className="team-showcase-label">{item.label}</span>
            <span className="team-showcase-caption">{item.caption}</span>
          </div>
        )}
        <div className="team-showcase-border" aria-hidden="true" />
      </div>
    </div>
  )

  return (
    <section id="our-team" className="section section-dark signature-section" aria-label="Our Team">
      <div className="container">
        {/* Centered Editorial Header */}
        <div className="team-header reveal">
          <div className="signature-eyebrow-wrap">
            <Sparkles size={14} className="signature-sparkle" aria-hidden="true" />
            <span className="eyebrow">{tag}</span>
          </div>

          <h2 className="signature-title">{title}</h2>
          <p className="signature-subtitle">{subtitle}</p>
          <p className="team-intro">{description}</p>
        </div>
      </div>

      {/* Horizontal Scrolling Photo Showcase */}
      <div
        className="team-marquee-viewport reveal reveal-delay-1"
        aria-label="Team and salon work photo showcase"
      >
        <div className="team-marquee-track">
          <div className="team-marquee-group">
            {showcase.map((item) => renderShowcaseCard(item, 'primary', false))}
          </div>
          <div className="team-marquee-group team-marquee-duplicate" aria-hidden="true">
            {showcase.map((item) => renderShowcaseCard(item, 'dup', true))}
          </div>
        </div>
      </div>

      {/* Visit Gallery CTA */}
      <div className="container">
        <div className="team-gallery-cta reveal reveal-delay-2">
          <button
            type="button"
            className="btn btn-champagne"
            onClick={handleVisitGallery}
          >
            <span>Visit Our Gallery</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
