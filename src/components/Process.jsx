import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Process.css';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { num: '01 / DISCOVERY', title: 'Creative Alignment', desc: 'Understanding your script, analyzing assets, establishing moodboards, and mapping visual pacing.' },
  { num: '02 / EDITING', title: 'Assembly & Rhythm', desc: 'Constructing narrative blocks, fine-tuning beats, and implementing clean sound triggers.' },
  { num: '03 / COLORING', title: 'Cinematic Grading', desc: 'Calibrating logs, balance exposures, and applying custom look-up tables to shape moods.' },
  { num: '04 / COMPOSITING', title: 'Motion & VFX', desc: 'Adding 3D trackers, titles, glowing particle emitters, and screen adjustments.' },
  { num: '05 / AUDIO MIXING', title: 'Spatial Sound Design', desc: 'Blending dialogues, multi-layering impact sound effects, and spatial mastering.' },
  { num: '06 / MASTERING', title: 'Final Export', desc: 'Review runs, render passes, and formatting exports for social, web, and TV screens.' }
];

export default function Process() {
  useEffect(() => {
    const cards = gsap.utils.toArray('.process-card');
    
    const revealAnim = gsap.to(cards, {
      y: 0,
      scale: 1,
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.process-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });

    return () => {
      revealAnim.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section id="process" className="section process-section">
      <div className="workspace-header">
        <span className="about-subtitle">The Strategy</span>
        <h2 className="workspace-title">Production Workflow</h2>
      </div>

      <div className="process-grid">
        {STEPS.map((step, idx) => (
          <div key={idx} className="process-card">
            <span className="process-step-num">{step.num}</span>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
