import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RESULTS_DATA } from '../data/salonData';
import Eyebrow from './Eyebrow';
import RevealText from './RevealText';

gsap.registerPlugin(ScrollTrigger);

export default function ResultsSection() {
  const listRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = listRef.current.querySelectorAll('.result-item');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          }
        );
      });
    }, listRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="results" className="results-section">
      <div className="container">
        <div className="section-header-left">
          <Eyebrow>Artistry in hair &amp; occasion</Eyebrow>
          <RevealText text="Real client transformations" as="h2" className="t-h2" />
          <p className="t-body-lg section-header-left__desc">
            From subtle sun-kissed dimension and rich brunette gloss to bridal artistry — explore real client results at Ajanta&apos;s Salon, Nashik.
          </p>
        </div>

        <div className="results-list" ref={listRef}>
          {RESULTS_DATA.map((item) => (
            <div key={item.title} className="result-item">
              <div className="result-pair">
                <div className="result-photo-card">
                  <div className="result-photo-wrap">
                    <img
                      src={item.beforeImg}
                      alt={`${item.title} — ${item.beforeLabel}`}
                      className="result-photo"
                      style={{ objectPosition: item.beforePos || 'center 22%' }}
                    />
                  </div>
                  <span className="result-label">{item.beforeLabel}</span>
                </div>
                <div className="result-photo-card">
                  <div className="result-photo-wrap">
                    <img
                      src={item.afterImg}
                      alt={`${item.title} — ${item.afterLabel}`}
                      className="result-photo"
                      style={{ objectPosition: item.afterPos || 'center 22%' }}
                    />
                  </div>
                  <span className="result-label">{item.afterLabel}</span>
                </div>
              </div>
              <div className="result-caption">
                <h3 className="t-h5">{item.title}</h3>
                <span className="result-meta">{item.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
