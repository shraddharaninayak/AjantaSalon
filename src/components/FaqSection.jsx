import React, { useState } from 'react';
import { FAQ_DATA } from '../data/salonData';
import Eyebrow from './Eyebrow';
import RevealText from './RevealText';

export default function FaqSection() {
  // 1st FAQ item expanded on initial load matching reference
  const [openMap, setOpenMap] = useState({ 0: true });

  const toggle = (idx) => {
    setOpenMap((prev) => ({ ...prev, [idx]: !prev[idx] }));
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
    <section id="faq" className="faq-section">
      <div className="container faq-grid">
        <div className="faq-intro">
          <Eyebrow>Good to know</Eyebrow>
          <RevealText text="Frequently asked questions." as="h2" className="t-h2" />
          <p className="t-body-lg faq-desc">
            Not sure which treatment is right for your hair? Message us on WhatsApp or call us directly.
          </p>
          <a href="#contact" className="btn btn--dark-outline" onClick={scrollToContact}>
            Contact us
          </a>
        </div>

        <div className="faq-list">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = !!openMap[idx];
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-question-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                >
                  <span className="t-body">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? '–' : '+'}
                  </span>
                </button>

                <div className="faq-answer-wrap">
                  <div className="faq-answer-inner">
                    <p className="faq-answer t-body">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
