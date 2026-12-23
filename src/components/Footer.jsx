import React from 'react';
import { CONTACT_INFO, NAV_LINKS } from '../data/salonData';

export default function Footer() {
  const handleAnchor = (e, hash) => {
    e.preventDefault();
    const target = document.querySelector(hash);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-strip">
        <div className="footer-strip__cell">
          <span className="t-eyebrow footer-strip__label">Find the studio</span>
          <div className="footer-strip__value t-body">
            <a
              href={CONTACT_INFO.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-strip__link"
            >
              <span>{CONTACT_INFO.addressLine1}</span>
            </a>
            <a
              href={CONTACT_INFO.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-strip__link"
            >
              <span>{CONTACT_INFO.addressLine2}</span>
            </a>
          </div>
        </div>

        <div className="footer-strip__cell">
          <span className="t-eyebrow footer-strip__label">Opening hours</span>
          <div className="footer-strip__value t-body">
            <span>{CONTACT_INFO.hours}</span>
            <span>4 Branches · Nashik &amp; Ahmednagar</span>
          </div>
        </div>

        <div className="footer-strip__cell">
          <span className="t-eyebrow footer-strip__label">Say hello</span>
          <div className="footer-strip__value t-body">
            <a href={CONTACT_INFO.phonePrimaryHref} className="footer-strip__link">
              {CONTACT_INFO.phonePrimary}
            </a>
            <a href={CONTACT_INFO.phoneSecondaryHref} className="footer-strip__link">
              {CONTACT_INFO.phoneSecondary}
            </a>
          </div>
        </div>
      </div>

      <div className="footer-body">
        <div className="footer-cols">
          <div className="footer-col">
            <span className="t-eyebrow footer-col__title">About</span>
            <p className="t-body footer-col__blurb">
              For He &amp; She, Sharanpur Road, Nashik. Unisex salon, bridal makeup and beauty academy since 2007.
            </p>
          </div>

          <div className="footer-col">
            <span className="t-eyebrow footer-col__title">Quick links</span>
            <div className="footer-col__list t-body">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="footer-col__link"
                  onClick={(e) => handleAnchor(e, item.href)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <span className="t-eyebrow footer-col__title">Services</span>
            <div className="footer-col__list t-body">
              <a href="#menu" className="footer-col__link" onClick={(e) => handleAnchor(e, '#menu')}>
                hair studio
              </a>
              <a href="#menu" className="footer-col__link" onClick={(e) => handleAnchor(e, '#menu')}>
                hair chemistry
              </a>
              <a href="#menu" className="footer-col__link" onClick={(e) => handleAnchor(e, '#menu')}>
                bridal artistry
              </a>
              <a href="#menu" className="footer-col__link" onClick={(e) => handleAnchor(e, '#menu')}>
                beauty academy
              </a>
            </div>
          </div>

          <div className="footer-col">
            <span className="t-eyebrow footer-col__title">Connect</span>
            <div className="footer-col__list t-body">
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-col__link"
              >
                whatsapp
              </a>
              <a
                href={CONTACT_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-col__link"
              >
                {CONTACT_INFO.instagramHandle}
              </a>
              <a href={CONTACT_INFO.mapsLink} target="_blank" rel="noopener noreferrer" className="footer-col__link">
                google maps
              </a>
            </div>
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          AJANTA&apos;S
        </div>

        <div className="footer-copyright t-eyebrow">
          © 2026 AJANTA&apos;S SALON FOR HE &amp; SHE. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
