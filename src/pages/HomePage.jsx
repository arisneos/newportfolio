import React, { useEffect } from 'react';
import { useLocation } from '../router';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import WorkIntro from '../components/WorkIntro';
import WorkSection from '../components/WorkSection';
import About from '../components/About';
import Experience from '../components/Experience';
import PrototypeGate from '../components/PrototypeGate';
import Footer from '../components/Footer';
import useZoomThrough from '../hooks/useZoomThrough';

export default function HomePage() {
  const location = useLocation();
  const zoom = useZoomThrough();

  // Client-side routing doesn't auto-scroll to a hash on navigation
  // the way a full page load does, so do it manually.
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location]);

  return (
    <>
      <Nav />
      <div className="zoom-stage" ref={zoom.stageRef}>
        <div className="zoom-pin">
          <div className="zoom-layer zoom-layer-work" ref={zoom.workLayerRef}>
            <WorkIntro />
          </div>
          <div className="zoom-layer zoom-layer-hero" ref={zoom.heroLayerRef}>
            <Hero letterRef={zoom.letterRef} />
          </div>
        </div>
        <span id="work" className="zoom-end-anchor" aria-hidden="true" />
      </div>
      <WorkSection />
      <About />
      <Experience />
      <PrototypeGate />
      <Footer />
    </>
  );
}
