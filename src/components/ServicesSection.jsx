import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SERVICES_DATA } from '../data/salonData';
import Eyebrow from './Eyebrow';
import RevealText from './RevealText';

export default function ServicesSection() {
  const total = SERVICES_DATA.length;
  // 3 sets for seamless infinite wrapping
  const slides = [...SERVICES_DATA, ...SERVICES_DATA, ...SERVICES_DATA];
  const [index, setIndex] = useState(total);
  const [animate, setAnimate] = useState(false);
  const trackRef = useRef(null);
  const lockRef = useRef(false);
  const dragStartRef = useRef(null);

  const getStepPercent = () => {
    if (typeof window === 'undefined') return 25;
    if (window.innerWidth >= 1200) return 25;
    if (window.innerWidth >= 810) return 50;
    return 100;
  };

  const [stepPct, setStepPct] = useState(getStepPercent);

  useEffect(() => {
    const onResize = () => setStepPct(getStepPercent());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const move = useCallback((delta) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setAnimate(true);
    setIndex((prev) => prev + delta);
    setTimeout(() => {
      lockRef.current = false;
    }, 480);
  }, []);

  const handleTransitionEnd = () => {
    lockRef.current = false;
    if (index >= total * 2) {
      setAnimate(false);
      setIndex((prev) => prev - total);
    } else if (index < total) {
      setAnimate(false);
      setIndex((prev) => prev + total);
    }
  };

  return (
    <section id="services" className="services-section">
      <div className="section-header-center">
        <Eyebrow>What people book most</Eyebrow>
        <RevealText
          text="Nashik's unisex salon, since 2007."
          as="h2"
          className="t-h2 section-header-center__title"
        />
        <p className="t-body-lg section-header-center__desc">
          From precision men&apos;s and women&apos;s haircuts to hair colour, keratin smoothing, hair spa and bridal makeup — tailored to you.
        </p>
      </div>

      <div
        className="carousel-wrapper"
        onPointerDown={(e) => {
          dragStartRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartRef.current === null) return;
          const dx = e.clientX - dragStartRef.current;
          dragStartRef.current = null;
          if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
        }}
      >
        <div
          ref={trackRef}
          className="carousel-track"
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translate3d(-${index * stepPct}%, 0, 0)`,
            transition: animate ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
          }}
        >
          {slides.map((srv, idx) => (
            <article key={`${srv.number}-${idx}`} className="service-card">
              <img src={srv.image} alt={srv.title} className="service-card__img" draggable={false} />
              <div className="service-card__scrim" aria-hidden="true" />
              <div className="service-card__badge">{srv.number}</div>
              <div className="service-card__content">
                <h3 className="t-h4">{srv.title}</h3>
                <div className="service-card__extra">
                  <p className="service-card__desc">{srv.description}</p>
                  <span className="service-card__price">{srv.price}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          className="carousel-btn carousel-btn--prev"
          aria-label="Previous"
          onClick={() => move(-1)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          className="carousel-btn carousel-btn--next"
          aria-label="Next"
          onClick={() => move(1)}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
