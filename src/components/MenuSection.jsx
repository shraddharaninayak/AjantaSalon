import React, { useState } from 'react';
import { MENU_DATA } from '../data/salonData';
import Eyebrow from './Eyebrow';
import RevealText from './RevealText';

export default function MenuSection() {
  const [openIndices, setOpenIndices] = useState({});

  const toggleRow = (idx) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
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
    <section id="menu" className="menu-section">
      <div className="container">
        <div className="section-header-left">
          <Eyebrow>The service menu</Eyebrow>
          <RevealText text="Crafted for he & she." as="h2" className="t-h2" />
          <p className="t-body-lg section-header-left__desc">
            Pricing depends on the service and on your hair length and texture. Contact us with what you have in mind and we will guide you.
          </p>
        </div>

        <div className="menu-list">
          {MENU_DATA.map((cat, idx) => {
            const isOpen = !!openIndices[idx];
            return (
              <div key={cat.number} className={`menu-row ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="menu-row__header"
                  aria-expanded={isOpen}
                  onClick={() => toggleRow(idx)}
                >
                  <span className="menu-row__num">{cat.number}</span>
                  <span className="menu-row__title t-h3">{cat.title}</span>
                  <span className="menu-row__toggle" aria-hidden="true">
                    {isOpen ? '–' : '+'}
                  </span>
                </button>

                <div className="menu-row__body-wrap">
                  <div className="menu-row__body-inner">
                    <div className="menu-row__content">
                      <div className="menu-row__items">
                        <p className="menu-row__intro t-body">{cat.intro}</p>
                        {cat.items.map((item) => (
                          <div key={item.name} className="menu-item">
                            <div className="menu-item__info">
                              <span className="t-body">{item.name}</span>
                              <span className="menu-item__desc">{item.desc}</span>
                            </div>
                            <div className="menu-item__meta">
                              <span className="t-body">{item.price}</span>
                              <span className="menu-item__duration">{item.duration}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="menu-row__img-wrap">
                        <img src={cat.image} alt={cat.title} className="menu-row__img" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="menu-cta">
          <a href="#contact" className="btn btn--dark" onClick={scrollToContact}>
            Book a service
          </a>
        </div>
      </div>
    </section>
  );
}
