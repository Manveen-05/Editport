import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);
  
  const stat1Ref = useRef(null);
  const stat2Ref = useRef(null);
  const stat3Ref = useRef(null);

  useEffect(() => {
    // 1. Scroll-triggered Image Zoom & Parallax
    gsap.fromTo(imageRef.current,
      { scale: 1.15, yPercent: -5 },
      {
        scale: 1.35,
        yPercent: 5,
        scrollTrigger: {
          trigger: imageContainerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );

    // 2. Count-Up Stats Animation
    const stats = [
      { ref: stat1Ref, end: 200, suffix: '+' },
      { ref: stat2Ref, end: 50, suffix: 'M+' },
      { ref: stat3Ref, end: 6, suffix: '+' }
    ];

    stats.forEach(stat => {
      const targetObj = { value: 0 };
      
      gsap.to(targetObj, {
        value: stat.end,
        scrollTrigger: {
          trigger: stat.ref.current,
          start: 'top 90%',
          toggleActions: 'play none none none'
        },
        duration: 2.2,
        ease: 'power3.out',
        onUpdate: () => {
          if (stat.ref.current) {
            stat.ref.current.innerText = Math.floor(targetObj.value) + stat.suffix;
          }
        }
      });
    });
  }, []);

  // 3. Mouse Tilt Interaction for Portrait Card
  const handleMouseMove = (e) => {
    const card = imageContainerRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -12; // tilt angle
    const rotateY = ((x / rect.width) - 0.5) * 12;

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1000,
      duration: 0.5,
      ease: 'power2.out'
    });
  };

  const handleMouseLeave = () => {
    const card = imageContainerRef.current;
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  };

  return (
    <section ref={containerRef} id="about" className="section about-section">
      <div className="about-grid">
        {/* Left: 3D Portrait Frame */}
        <div
          ref={imageContainerRef}
          className="about-image-container"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-cursor="view"
        >
          {/* Floating UI HUD elements */}
          <div className="about-hud-card about-hud-1">
            <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--accent-4)' }} />
            CAMERA: RED V-RAPTOR XL
          </div>
          <div className="about-hud-card about-hud-2">
            <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--accent-3)' }} />
            ISO: 800 | 24 FPS
          </div>

          <img
            ref={imageRef}
            className="about-image"
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80"
            alt="Cinematic Portrait"
          />
        </div>

        {/* Right: Narrative Story and Stats */}
        <div className="about-text-content">
          <span className="about-subtitle">Behind The Lens</span>
          <h2 className="about-title">
            Crafting stories that <span className="gradient-text" style={{ background: 'linear-gradient(135deg, var(--accent-3), var(--accent-2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>demand</span> attention.
          </h2>
          <p className="about-story">
            I am a professional Video Editor & Motion Designer based in the digital future. With over six years of experience collaborating with global brands, creative agencies, and top-tier creators, I specialize in transforming raw footage into high-octane cinematic assets.
          </p>
          <p className="about-story">
            Every frame is a canvas. By blending precise cuts, advanced color grading, three-dimensional motion graphics, and rich spatial sound design, <span className="about-highlight">I don't just assemble footage—I construct immersive experiences</span> that linger in the minds of viewers long after they exit.
          </p>

          {/* Dynamic Stats Grid */}
          <div className="about-stats">
            <div className="stat-item">
              <span ref={stat1Ref} className="stat-number">0+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="stat-item">
              <span ref={stat2Ref} className="stat-number">0M+</span>
              <span className="stat-label">Combined Views</span>
            </div>
            <div className="stat-item">
              <span ref={stat3Ref} className="stat-number">0+</span>
              <span className="stat-label">Years Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
