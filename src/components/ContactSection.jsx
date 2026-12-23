import React, { useState } from 'react';
import { CONTACT_INFO } from '../data/salonData';
import Eyebrow from './Eyebrow';
import RevealText from './RevealText';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Haircuts & Styling',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSubmitted(true);
    }, 400);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'Haircuts & Styling',
      message: '',
    });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-header">
          <Eyebrow light>Book or enquire</Eyebrow>
          <RevealText text="Speak with us directly." as="h2" className="t-h2" />
          <p className="t-body-lg contact-desc">
            Message us on WhatsApp, call {CONTACT_INFO.phonePrimary}, or send an enquiry to book your visit at Sharanpur Road, Nashik.
          </p>
        </div>

        <div className="contact-grid">
          <div className="booking-form">
            {submitted ? (
              <div className="form-success">
                <h3 className="t-h5">Enquiry received</h3>
                <p className="t-body">
                  Thank you for reaching out to Ajanta&apos;s Salon. We&apos;ll confirm your appointment availability shortly, or you can message us directly on WhatsApp.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--dark"
                  >
                    Chat on WhatsApp
                  </a>
                  <button type="button" className="btn btn--dark-outline" onClick={handleReset}>
                    Send another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="form-row-2">
                  <label className="form-field">
                    <span className="form-label">Name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your full name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </label>

                  <label className="form-field">
                    <span className="form-label">Phone</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98603 47226"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span className="form-label">Email (optional)</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </label>

                <label className="form-field">
                  <span className="form-label">Service</span>
                  <select
                    name="service"
                    className="form-select"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="Haircuts & Styling">Haircuts &amp; Styling</option>
                    <option value="Hair Colour & Balayage">Hair Colour &amp; Balayage</option>
                    <option value="Keratin & Hair Spa">Keratin &amp; Hair Spa</option>
                    <option value="Bridal & Occasion Makeup">Bridal &amp; Occasion Makeup</option>
                    <option value="Men's Grooming">Men&apos;s Grooming</option>
                    <option value="Beauty Academy Course">Beauty Academy Course</option>
                  </select>
                </label>

                <label className="form-field">
                  <span className="form-label">Message</span>
                  <textarea
                    name="message"
                    placeholder="Tell us about your hair goals or preferred date"
                    className="form-textarea"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </label>

                <button type="submit" className="btn btn--dark" style={{ width: '100%' }} disabled={sending}>
                  {sending ? 'Sending...' : 'Request appointment'}
                </button>
              </form>
            )}
          </div>

          <div className="contact-map">
            <iframe
              title="Ajanta's Salon Sharanpur Road Nashik Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=73.7635%2C19.9920%2C73.7795%2C20.0030&layer=mapnik&marker=19.9975%2C73.7715"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
