import { useState, useEffect } from 'react'
import { Menu, X, Phone, Calendar, MapPin } from 'lucide-react'
import { salonData } from '../data/salonData'
import { useNavigation } from '../context/NavigationContext'
import './Navbar.css'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const { name, tagline, logo, logoAlt, navbarLogo } = salonData.brand
  const { primaryPhoneTel, primaryPhoneDisplay } = salonData.contact
  const { currentPath, navigate } = useNavigation()
  const isHomepage = currentPath === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [currentPath])

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const closeMenu = () => {
    setMobileMenuOpen(false)
  }

  const handleNavClick = (e, path, scrollTo) => {
    e.preventDefault()
    navigate(path, scrollTo ? { scrollTo } : undefined)
    closeMenu()
  }

  const handleBookClick = (e) => {
    e.preventDefault()
    navigate('/contact', { scrollTo: 'appointment' })
    closeMenu()
  }

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ]

  const isLinkActive = (link) => {
    if (link.scrollTo) return false
    if (link.path === '/') return currentPath === '/'
    return currentPath === link.path || currentPath.startsWith(link.path + '/')
  }

  return (
    <header
      className={`navbar-header ${isHomepage ? 'navbar-on-hero' : ''} ${
        isScrolled ? 'scrolled' : ''
      }`}
    >
      <div className="container navbar-container">
        {/* Salon Brand with Logo */}
        <a
          href="/"
          className="navbar-brand"
          onClick={(e) => handleNavClick(e, '/')}
          aria-label={`${name} - Return to Homepage`}
        >
          <img
            src={navbarLogo || '/images/ajantas-salon-logo-transparent.png'}
            alt={name}
            className="navbar-logo-img"
            width="96"
            height="64"
            loading="eager"
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => {
              const active = isLinkActive(link)
              return (
                <li key={link.label} className="nav-item">
                  <a
                    href={link.scrollTo ? `/#${link.scrollTo}` : link.path}
                    className={`nav-link ${active ? 'active' : ''}`}
                    onClick={(e) => handleNavClick(e, link.path, link.scrollTo)}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span>{link.label}</span>
                    {active && <span className="active-dot" aria-hidden="true" />}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Header Actions: Visible on Both Desktop & Mobile */}
        <div className="navbar-actions">
          {/* Desktop Location Pin shortcut */}
          <a
            href="https://www.bing.com/maps/directions?ty=0&v=2&sV=1&rtp=%7Epos.20.001632690429688_73.77310943603516__Ajanta%25E2%2580%2599s%2520SALON%2520For%2520HE%2520%2526%2520SHE_&cp=20.001633%7E73.773109&lvl=16&style=r"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-action-location"
            aria-label="Open Ajanta Salon location on map"
            title="View Salon Location"
          >
            <MapPin size={17} aria-hidden="true" />
          </a>

          {/* Appointment Button: Always visible and clickable on desktop AND mobile */}
          <a
            href="/contact"
            className="btn btn-primary nav-cta"
            onClick={handleBookClick}
            aria-label="Book an Appointment"
          >
            <Calendar size={14} className="nav-cta-icon" aria-hidden="true" />
            <span className="nav-cta-text-full">Book an Appointment</span>
            <span className="nav-cta-text-short">Book</span>
          </a>

          {/* Working Hamburger Menu Toggle Button for Mobile */}
          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-drawer-inner">
          {/* Mobile Drawer Header with Logo & Close Button */}
          <div className="mobile-drawer-header">
            <div className="mobile-drawer-brand">
              <div className="mobile-logo-frame">
                <img
                  src={logo}
                  alt={logoAlt}
                  className="mobile-logo-img"
                  width="54"
                  height="54"
                />
              </div>
              <div className="mobile-brand-meta">
                <span className="brand-title">Ajanta's</span>
                <span className="brand-subtitle">{tagline}</span>
                <span className="mobile-est-tag">Estd. 2007 • Nashik</span>
              </div>
            </div>

            <button
              type="button"
              className="mobile-drawer-close"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <nav className="mobile-nav" aria-label="Mobile Navigation">
            <ul className="mobile-nav-list">
              {navLinks.map((link) => {
                const active = isLinkActive(link)
                return (
                  <li key={link.label} className="mobile-nav-item">
                    <a
                      href={link.scrollTo ? `/#${link.scrollTo}` : link.path}
                      className={`mobile-nav-link ${active ? 'active' : ''}`}
                      onClick={(e) => handleNavClick(e, link.path, link.scrollTo)}
                      aria-current={active ? 'page' : undefined}
                    >
                      <span className="mobile-nav-label">{link.label}</span>
                      {active ? (
                        <span className="mobile-active-badge">Current</span>
                      ) : (
                        <span className="mobile-nav-arrow" aria-hidden="true">→</span>
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Mobile Drawer Action Buttons */}
          <div className="mobile-drawer-footer">
            <a
              href="/contact"
              className="btn btn-primary btn-full mobile-drawer-book-btn"
              onClick={handleBookClick}
            >
              <Calendar size={16} aria-hidden="true" />
              <span>Book an Appointment</span>
            </a>

            <a
              href={`tel:${primaryPhoneTel}`}
              className="btn btn-secondary btn-full mobile-drawer-call-btn"
              onClick={closeMenu}
            >
              <Phone size={15} aria-hidden="true" />
              <span>Call: {primaryPhoneDisplay}</span>
            </a>

            <div className="mobile-location-tag">
              Sharanpur Road, Nashik • He & She Salon
            </div>
          </div>
        </div>
      </div>

      {/* Overlay Backdrop for Mobile Menu */}
      {mobileMenuOpen && (
        <div
          className="mobile-backdrop"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </header>
  )
}
