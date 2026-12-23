import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function RevealText({
  text,
  as: Tag = 'h2',
  className = '',
  immediate = false,
  delay = 0,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const chars = el.querySelectorAll('.reveal-char');
    const ctx = gsap.context(() => {
      gsap.set(chars, {
        opacity: 0.001,
        filter: 'blur(10px)',
        y: 12,
      });

      const animConfig = {
        opacity: 1,
        filter: 'blur(0px)',
        y: 0,
        duration: 0.55,
        stagger: 0.016,
        ease: 'power3.out',
        delay,
      };

      if (immediate) {
        gsap.to(chars, animConfig);
      } else {
        gsap.to(chars, {
          ...animConfig,
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [immediate, delay]);

  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, wIdx) => (
        <React.Fragment key={wIdx}>
          <span className="reveal-word">
            {word.split('').map((ch, cIdx) => (
              <span key={cIdx} className="reveal-char">
                {ch}
              </span>
            ))}
          </span>
          {wIdx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
}
