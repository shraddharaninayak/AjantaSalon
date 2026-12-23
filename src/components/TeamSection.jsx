import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FOUNDER_DATA, PHILOSOPHY_CARDS } from '../data/salonData';
import Eyebrow from './Eyebrow';
import RevealText from './RevealText';

gsap.registerPlugin(ScrollTrigger);

export default function TeamSection() {
  const founderRef = useRef(null);
  const total = PHILOSOPHY_CARDS.length;
  const slides = [...PHILOSOPHY_CARDS, ...PHILOSOPHY_CARDS, ...PHILOSOPHY_CARDS];
  const [index, setIndex] = useState(total);
  const [animate, setAnimate] = useState(false);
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

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        founderRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: founderRef.current, start: 'top 85%', once: true },
        }
      );
    }, founderRef);
    return () => ctx.revert();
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

  const scrollToContact = (e) => {
    e.preventDefault();
    const target = document.querySelector('#contact');
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <section id="team" className="team-section">
      {/* Part A: Meet the Founder */}
      <div className="founder-grid" ref={founderRef}>
        <div className="container founder-inner">
          <div className="founder-img-wrap">
            <img src={FOUNDER_DATA.image} alt={FOUNDER_DATA.name} className="founder-img" />
          </div>

          <div className="founder-text">
            <Eyebrow>{FOUNDER_DATA.eyebrow}</Eyebrow>
            <RevealText text={FOUNDER_DATA.name} as="h2" className="t-h2" />
            <div className="founder-bios t-body-lg">
              <p>{FOUNDER_DATA.bio1}</p>
              <p>{FOUNDER_DATA.bio2}</p>
            </div>
            <a href="#contact" className="btn btn--dark-outline" onClick={scrollToContact}>
              {FOUNDER_DATA.cta}
            </a>
          </div>
        </div>
      </div>

      {/* Part B: Philosophy & Studio Experience Carousel */}
      <div className="team-carousel-block">
        <div className="team-header">
          <div className="container">
            <RevealText text="More than a salon, a beauty experience." as="h3" className="t-h3" />
          </div>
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
            className="carousel-track"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translate3d(-${index * stepPct}%, 0, 0)`,
              transition: animate ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
            }}
          >
            {slides.map((member, idx) => (
              <article key={`${member.name}-${idx}`} className="team-card">
                <div className="team-card__img-wrap">
                  <img src={member.image} alt={member.name} className="team-card__img" draggable={false} />
                </div>
                <div className="team-card__info">
                  <span className="team-card__role">{member.role}</span>
                  <h4 className="t-h5">{member.name}</h4>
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
      </div>
    </section>
  );
}
