import { salonData } from '../data/salonData'
import ImageWithFallback from './ImageWithFallback'
import './FounderSection.css'

export default function FounderSection() {
  const {
    eyebrow,
    heading,
    name,
    designation,
    image,
    imageAlt,
    objectPosition,
    story,
    visionLabel,
    vision
  } = salonData.founder

  return (
    <section
      id="founder"
      className="section founder-section"
      aria-label="Meet the Founder — Ajanta's Salon"
    >
      <div className="container">
        <div className="founder-grid">
          {/* Left Column: Founder Portrait */}
          <div className="founder-visual reveal">
            <div className="founder-image-frame">
              <ImageWithFallback
                src={image}
                alt={imageAlt}
                aspectRatio="4/5"
                objectPosition={objectPosition || 'center 18%'}
                className="founder-portrait"
              />
              <div className="founder-image-border" aria-hidden="true" />
            </div>
          </div>

          {/* Right Column: Founder Introduction & Vision */}
          <div className="founder-content reveal reveal-delay-1">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="founder-heading">{heading}</h2>

            <div className="founder-identity">
              <h3 className="founder-name">{name}</h3>
              <p className="founder-designation">{designation}</p>
            </div>

            <div className="founder-story">
              {story.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {vision ? (
              <blockquote className="founder-vision">
                <span className="founder-vision-label">{visionLabel}</span>
                <p className="founder-vision-text">&ldquo;{vision}&rdquo;</p>
              </blockquote>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
