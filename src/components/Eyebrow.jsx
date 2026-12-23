import React from 'react';

export default function Eyebrow({ children, light = false, className = '' }) {
  return (
    <div className={`eyebrow t-eyebrow ${light ? 'eyebrow--light' : ''} ${className}`.trim()}>
      <span className="eyebrow__diamond" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
