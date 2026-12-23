import React, { useEffect, useState } from 'react';
import { NAV_LINKS, TICKER_MESSAGES } from '../data/salonData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchorClick = (e, hash) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(hash);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const tickerItems = [...TICKER_MESSAGES, ...TICKER_MESSAGES, ...TICKER_MESSAGES, ...TICKER_MESSAGES];

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-open' : ''}`}>
      <div className="ticker-bar" aria-label="Studio announcements">
        <div className="ticker-track">
          {tickerItems.map((msg, idx) => (
            <span key={idx} className="ticker-item">
              <span>{msg}</span>
              <span className="ticker-dot" aria-hidden="true">•</span>
            </span>
          ))}
        </div>
      </div>

      <nav className="navbar" aria-label="Primary navigation">
        <a
          href="#home"
          className="navbar__logo"
          aria-label="Ajanta's Salon for He & She"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img
            src={scrolled || menuOpen ? '/images/ajanta/logo-dark.webp' : '/images/ajanta/logo-light.webp'}
            alt="Ajanta's Salon for He & She"
            className="navbar__logo-img"
          />
        </a>

        <div className="navbar__links">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="navbar__link"
              onClick={(e) => handleAnchorClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="navbar__cta"
          onClick={(e) => handleAnchorClick(e, '#contact')}
        >
          Book a visit
        </a>

        <button
          type="button"
          className="navbar__menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'close' : 'menu'}
        </button>
      </nav>

      <div className="mobile-drawer" aria-hidden={!menuOpen}>
        <div className="mobile-drawer__inner">
          <div className="mobile-drawer__links">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-drawer__link"
                onClick={(e) => handleAnchorClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="btn btn--dark"
            style={{ width: '100%' }}
            onClick={(e) => handleAnchorClick(e, '#contact')}
          >
            Book a visit
          </a>
        </div>
      </div>
    </header>
  );
}
