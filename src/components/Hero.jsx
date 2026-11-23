import React from 'react';

// The hero is the first layer of the pinned "zoom through a letter" stage
// (see useZoomThrough and HomePage). `letterRef` marks the letter the scroll
// flies through.
export default function Hero({ letterRef }) {
  return (
    <header className="hero">
      <div className="wrap">
        <div className="hero-mark">
          <span className="hero-mark-shape" aria-hidden="true" />
          <span className="hero-mark-text">Aris Neos</span>
          <span className="dot">.</span>
        </div>
        <p className="hero-statement">
          I am a Pr<span ref={letterRef}>o</span>duct Designer who builds stuff.
        </p>
        <h1 className="hero-headline">
          Team, product or code, I solve the problems ahead.
        </h1>
      </div>
      <a href="#figma" className="hero-scroll-cue">
        <span className="hero-scroll-chevrons" aria-hidden="true">
          <svg viewBox="0 0 24 14" width="20" height="12">
            <polyline points="1,1 12,10 23,1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg viewBox="0 0 24 14" width="20" height="12">
            <polyline points="1,1 12,10 23,1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="hero-scroll-label">Skip to Figma links</span>
      </a>
    </header>
  );
}
