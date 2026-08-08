import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedShowreel from './components/FeaturedShowreel';
import PortfolioGrid from './components/PortfolioGrid';
import PremiereWorkspace from './components/PremiereWorkspace';
import Timeline from './components/Timeline';
import Skills from './components/Skills';
import Process from './components/Process';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize Lenis Smooth Inertial Scrolling
  useEffect(() => {
    if (isLoading) return; // Don't scroll while loading screen is active

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    // Connect Lenis RAF loop
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const handleViewShowreel = () => {
    const el = document.getElementById('showreel');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 1. Film Countdown Loading Screen */}
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Main Page Layout (Rendered only after loader exits for clean rendering/entrance) */}
      {!isLoading && (
        <div className="main-layout-wrapper">
          {/* Custom Mouse Follower Cursor */}
          <CustomCursor />

          {/* Film Grain Background static noise */}
          <div className="noise-overlay" />

          {/* Ambient Glowing Lens Flare Lights */}
          <div className="glow-bg">
            <div className="glow-circle glow-1" />
            <div className="glow-circle glow-2" />
            <div className="glow-circle glow-3" />
          </div>

          {/* Core Layout Sections */}
          <Navbar />
          <Hero onViewShowreel={handleViewShowreel} />
          
          <div id="showreel">
            <FeaturedShowreel />
          </div>
          
          <About />
          <PortfolioGrid />
          <PremiereWorkspace />
          <Timeline />
          <Skills />
          <Process />
          
          <Clients />
          <Services />
          <Testimonials />
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}
