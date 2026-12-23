import React, { useEffect, useRef, useState } from 'react';
import { WORK_IMAGES } from '../data/salonData';
import Eyebrow from './Eyebrow';
import RevealText from './RevealText';

export default function WorkSection() {
  const cylinderRef = useRef(null);
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const count = WORK_IMAGES.length;
  const stepAngle = 360 / count;
  const radius = 680;

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!draggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.02) {
          angleRef.current += velocityRef.current;
          velocityRef.current *= 0.94;
        } else {
          angleRef.current -= 6.5 * dt;
        }
      }

      if (cylinderRef.current) {
        cylinderRef.current.style.transform = `translateZ(${radius}px) rotateY(${angleRef.current}deg)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    setIsDragging(true);
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    const delta = dx * 0.22;
    angleRef.current += delta;
    velocityRef.current = delta;
  };

  const handlePointerEnd = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section id="work" className="work-section">
      <div className="section-header-center">
        <Eyebrow>Our work</Eyebrow>
        <RevealText
          text="A collection of transformations."
          as="h2"
          className="t-h2 section-header-center__title"
        />
        <div className="work-drag-hint">
          <span aria-hidden="true">←</span>
          <span>Click and drag to explore more</span>
          <span aria-hidden="true">→</span>
        </div>
      </div>

      <div
        className={`work-stage ${isDragging ? 'is-dragging' : ''}`}
        role="region"
        aria-label="Image carousel"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <div
          ref={cylinderRef}
          className="work-cylinder"
          style={{ transform: `translateZ(${radius}px) rotateY(0deg)` }}
        >
          {WORK_IMAGES.map((src, idx) => (
            <div
              key={idx}
              className="work-card"
              style={{
                transform: `rotateY(${idx * stepAngle}deg) translateZ(-${radius}px)`,
              }}
            >
              <img src={src} alt={`Salon transformation ${idx + 1}`} draggable={false} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
