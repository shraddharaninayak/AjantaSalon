import { ArrowUp, Phone, MessageCircle } from 'lucide-react'
import { InstagramIcon } from './Icons'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { name, establishmentYear, logo, logoAlt, footerLogo } = salonData.brand
  const { primaryAddress } = salonData.location
  const {
    primaryPhoneDisplay,
    primaryPhoneTel,
    whatsappNumber,
    instagramUrl,
    instagramHandle,
  } = salonData.contact
  const { navigate } = useNavigation()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNav = (e, path) => {
    e.preventDefault()
    navigate(path)
  }

  return (
    <footer className="footer-root" role="contentinfo" aria-label="Site Footer">
      <div className="footer-main">
        <div className="container">
          {/* Top Brand Introduction (Logo + Description) */}
          <div className="footer-intro">
            <img
              src={footerLogo || logo}
              alt={logoAlt}
              className="footer-logo-img"
              width="140"
              height="74"
              loading="lazy"
            />
            <p className="footer-intro-desc">
              For He &amp; She, Sharanpur Road, Nashik. Unisex salon, bridal makeup and beauty academy since {establishmentYear}.
            </p>
          </div>

          {/* Balanced Multi-Column Footer Row */}
          <div className="footer-columns">
            {/* Column 1: Find the Studio */}
            <div className="footer-col">
              <h3 className="footer-col-label">FIND THE STUDIO</h3>
              <p className="footer-address">{primaryAddress}</p>
              <p className="footer-hours">10:30 AM to 07:30 PM</p>
            </div>

            {/* Column 2: Say Hello */}
            <div className="footer-col">
              <h3 className="footer-col-label">SAY HELLO</h3>
              <ul className="footer-contact-list">
                <li>
                  <a href={`tel:${primaryPhoneTel}`} className="footer-contact-link">
                    <Phone size={15} aria-hidden="true" />
                    <span>{primaryPhoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-contact-link"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </li>
                <li>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-contact-link"
                    aria-label={`Visit Ajanta's Salon on Instagram (${instagramHandle})`}
                  >
                    <InstagramIcon size={15} />
                    <span>{instagramHandle}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Pages */}
            <div className="footer-col">
              <h3 className="footer-col-label">PAGES</h3>
              <ul className="footer-links-list">
                <li>
                  <a href="/" onClick={(e) => handleNav(e, '/')}>
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" onClick={(e) => handleNav(e, '/about')}>
                    About
                  </a>
                </li>
                <li>
                  <a href="/services" onClick={(e) => handleNav(e, '/services')}>
                    Services
                  </a>
                </li>
                <li>
                  <a href="/contact" onClick={(e) => handleNav(e, '/contact')}>
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-copyright">
            © {currentYear} {name}. All rights reserved.
          </p>

          <button
            type="button"
            className="footer-scroll-top"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
