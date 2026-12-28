import { Sparkles, UserRound } from 'lucide-react'
import { salonData } from '../data/salonData'
import ImageWithFallback from './ImageWithFallback'
import './SignatureSection.css'

export default function SignatureSection() {
  const { tag, title, subtitle, description, members } = salonData.team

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

        {/* Team Member Profiles Grid */}
        <div className="team-grid">
          {members.map((member, idx) => (
            <article
              key={member.id}
              className={`team-profile-card reveal${idx > 0 ? ` reveal-delay-${idx}` : ''}`}
            >
              <div className="team-profile-frame">
                {member.image ? (
                  <ImageWithFallback
                    src={member.image}
                    alt={member.imageAlt || `${member.role} — ${member.speciality}`}
                    aspectRatio="4/5"
                    objectPosition={member.objectPosition || 'center center'}
                    className="team-profile-img"
                  />
                ) : (
                  <div className="team-profile-placeholder" aria-label={member.imageAlt}>
                    <div className="team-profile-icon">
                      <UserRound size={26} strokeWidth={1.4} aria-hidden="true" />
                    </div>
                    <span className="team-profile-placeholder-role">{member.role}</span>
                    <span className="team-profile-placeholder-note">Portrait to be added</span>
                  </div>
                )}
                <div className="team-profile-border" aria-hidden="true" />
              </div>

              <div className="team-profile-info">
                <span className="team-profile-speciality">{member.speciality}</span>
                <h3 className="team-profile-name">
                  {member.name}
                  {member.role ? <span className="team-profile-role"> &middot; {member.role}</span> : null}
                </h3>
                {member.bio ? <p className="team-profile-bio">{member.bio}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
