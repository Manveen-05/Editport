import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Timeline.css';

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  {
    year: '2021',
    title: 'Studio Foundation',
    desc: 'Began as an independent studio editor. Collaborated with underground rap artists and lifestyle brands to establish high-tempo, glitch-cut aesthetics.'
  },
  {
    year: '2023',
    title: 'Viral Breakthroughs',
    desc: 'Cut commercials for Mercedes and Red Bull. Combined 50M+ views, introducing HDR DaVinci color grades and rich soundscapes to digital social campaigns.'
  },
  {
    year: '2024',
    title: '3D VFX Integration',
    desc: 'Studied Blender and Cinema4D. Integrated 3D tracking cameras, particle simulations, and CG landscapes directly into music video narratives.'
  },
  {
    year: '2026',
    title: 'Cinematic Frontiers',
    desc: 'Directing studio trailers, cinematic title design, and multi-cam workflows for independent feature films and documentary projects.'
  }
];

export default function Timeline() {
  const lineRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const line = lineRef.current;
    if (!line) return;

    // 1. Animate SVG Path Drawing (strokeDashoffset)
    const pathLength = line.getTotalLength();
    
    // Set up initial dash properties
    gsap.set(line, {
      strokeDasharray: pathLength,
      strokeDashoffset: pathLength
    });

    const drawAnim = gsap.to(line, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 25%',
        end: 'bottom 75%',
        scrub: 0.5
      }
    });

    // 2. Active Node triggers (reveal cards & activate nodes)
    const items = gsap.utils.toArray('.timeline-item');
    const scrollTriggers = items.map(item => {
      return ScrollTrigger.create({
        trigger: item,
        start: 'top 70%',
        onEnter: () => item.classList.add('active-node'),
        onLeaveBack: () => item.classList.remove('active-node')
      });
    });

    // 3. Subtly shift background color when scrolling through timeline
    const bgShift = gsap.to('.timeline-section', {
      backgroundColor: '#0a0518', // Deep luxury indigo/violet background tint
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%',
        end: 'bottom 40%',
        toggleActions: 'play reverse play reverse'
      }
    });

    return () => {
      drawAnim.scrollTrigger?.kill();
      scrollTriggers.forEach(st => st.kill());
      bgShift.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section className="section timeline-section">
      <div className="workspace-header">
        <span className="about-subtitle">The Journey</span>
        <h2 className="workspace-title">Interactive Timeline</h2>
      </div>

      <div ref={containerRef} className="timeline-container">
        {/* Vertical SVG Line */}
        <svg className="timeline-svg-line" viewBox="0 0 10 100" preserveAspectRatio="none">
          {/* Background guide path */}
          <path d="M5,0 L5,100" stroke="rgba(255,255,255,0.06)" strokeWidth="2" fill="none" />
          {/* Animated drawing path */}
          <path
            ref={lineRef}
            d="M5,0 L5,100"
            stroke="url(#timelineGrad)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="timelineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent-1)" />
              <stop offset="50%" stopColor="var(--accent-2)" />
              <stop offset="100%" stopColor="var(--accent-3)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Timeline Items */}
        {MILESTONES.map((milestone, index) => (
          <div key={index} className="timeline-item">
            {/* The circle node */}
            <div className="timeline-node" />

            {/* The milestone card wrapper */}
            <div className="timeline-card-wrapper">
              <div className="timeline-card">
                <span className="timeline-year">{milestone.year}</span>
                <h3>{milestone.title}</h3>
                <p>{milestone.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
