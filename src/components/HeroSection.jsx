import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_DATA } from '../data/salonData';
import RevealText from './RevealText';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const locRef = useRef(null);
  const descRef = useRef(null);
  const actionsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations matching recording 00:01 - 00:04
      gsap.fromTo(
        bgRef.current,
        { scale: 1.08, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' }
      );

      gsap.fromTo(
        [locRef.current, descRef.current, actionsRef.current],
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.12,
          delay: 0.25,
          ease: 'power3.out',
        }
      );

      // Subtle scroll parallax on hero background
      gsap.to(bgRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (e, selector) => {
    e.preventDefault();
    const target = document.querySelector(selector);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <section id="home" ref={sectionRef} className="hero">
      <img
        ref={bgRef}
        src={HERO_DATA.image}
        alt="Inside Ajanta's Salon for He & She, Sharanpur Road, Nashik"
        className="hero__bg"
        style={{ objectPosition: 'center center' }}
      />
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__content">
        <div ref={locRef} className="hero__location t-body">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          <span>{HERO_DATA.location}</span>
        </div>

        <RevealText text={HERO_DATA.headline} as="h1" className="t-h1" immediate delay={0.15} />

        <p ref={descRef} className="hero__desc t-body-lg">
          {HERO_DATA.description}
        </p>

        <div ref={actionsRef} className="hero__actions">
          <a href="#contact" className="btn btn--light" onClick={(e) => scrollTo(e, '#contact')}>
            Book a visit
          </a>
          <a href="#services" className="btn btn--light-outline" onClick={(e) => scrollTo(e, '#services')}>
            See services
          </a>
        </div>
      </div>
    </section>
  );
}
