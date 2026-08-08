import React, { useRef } from 'react';
import gsap from 'gsap';
import { Video, Sliders, Zap, Volume2, Tv, Share2 } from 'lucide-react';
import './Services.css';

const SERVICES = [
  { icon: Video, title: 'Cinematic Editing', desc: 'Narrative cuts, pace structures, pacing modifications, and raw assembly matching for trailers, ads, and shorts.' },
  { icon: Sliders, title: 'Color Grading', desc: 'HDR mapping, desaturation logging, custom film print lookup emulations (LUTs), and matching multi-cam color spaces.' },
  { icon: Zap, title: 'Motion Graphics', desc: 'High-octane kinetic typography, 3D title design, screen compositing, object tracking, and vector outlines.' },
  { icon: Volume2, title: 'Sound Design', desc: 'Synthesizer layers, environmental ambient soundscapes, voiceover mixing, and spatial rumble effects.' },
  { icon: Tv, title: 'Commercial Ads', desc: 'Conversion-driven short-form promotions, corporate storytelling, product showcases, and high-production social trailers.' },
  { icon: Share2, title: 'Vertical Reels', desc: 'High-retention editing for TikTok, YouTube Shorts, and Instagram Reels with rapid-fire transitions and captions.' }
];

export default function Services() {
  const cardRefs = useRef([]);

  const handleCardMouseMove = (e, idx) => {
    const card = cardRefs.current[idx];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -12;
    const rotateY = ((x / rect.width) - 0.5) * 12;

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1000,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const handleCardMouseLeave = (idx) => {
    const card = cardRefs.current[idx];
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'power3.out'
    });
  };

  return (
    <section id="services" className="section services-section">
      <div className="workspace-header">
        <span className="about-subtitle">Capabilities</span>
        <h2 className="workspace-title">Services Offered</h2>
      </div>

      <div className="services-grid">
        {SERVICES.map((srv, idx) => {
          const IconComponent = srv.icon;
          return (
            <div
              key={idx}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="service-card"
              onMouseMove={(e) => handleCardMouseMove(e, idx)}
              onMouseLeave={() => handleCardMouseLeave(idx)}
              data-cursor="open"
            >
              <div className="service-icon-wrapper">
                <IconComponent size={24} />
              </div>
              <h3>{srv.title}</h3>
              <p>{srv.desc}</p>
              
              {/* Glow particle overlay */}
              <div className="service-card-glow" />
            </div>
          );
        })}
      </div>
    </section>
  );
}
