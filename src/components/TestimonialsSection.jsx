import React from 'react';
import { EXPERIENCE_ROW_1, EXPERIENCE_ROW_2 } from '../data/salonData';
import Eyebrow from './Eyebrow';
import RevealText from './RevealText';

function MarqueeCard({ item }) {
  if (item.type === 'photo') {
    return (
      <div className="review-photo-card">
        <img src={item.image} alt={item.alt} />
      </div>
    );
  }

  return (
    <article className="review-card">
      <div className="review-stars" aria-hidden="true">
        ◆
      </div>
      <p className="review-quote">{item.quote}</p>
      <div className="review-author">
        <span className="t-body">{item.author}</span>
        <span className="review-service">{item.service}</span>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const row1Items = [...EXPERIENCE_ROW_1, ...EXPERIENCE_ROW_1];
  const row2Items = [...EXPERIENCE_ROW_2, ...EXPERIENCE_ROW_2];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="section-header-center">
        <Eyebrow>The Ajanta experience</Eyebrow>
        <RevealText
          text="Where beauty meets its own kind of luxury."
          as="h2"
          className="t-h2 section-header-center__title"
        />
      </div>

      <div className="marquee-rows">
        <div className="marquee-row">
          <div className="marquee-track marquee-track--left">
            {row1Items.map((item, idx) => (
              <MarqueeCard key={`r1-${idx}`} item={item} />
            ))}
          </div>
        </div>

        <div className="marquee-row">
          <div className="marquee-track marquee-track--right">
            {row2Items.map((item, idx) => (
              <MarqueeCard key={`r2-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
