import React, { useState, useRef, useEffect } from 'react';
import './Skills.css';

const SKILLS = [
  { name: 'Premiere Pro', abbr: 'Pr', accent: '#5B5FFF', glow: 'rgba(91, 95, 255, 0.4)', connections: [1, 2, 6] },
  { name: 'After Effects', abbr: 'Ae', accent: '#8A2BE2', glow: 'rgba(138, 43, 226, 0.4)', connections: [0, 3, 4, 5] },
  { name: 'DaVinci Resolve', abbr: 'Dr', accent: '#FF6A00', glow: 'rgba(255, 106, 0, 0.4)', connections: [0, 6] },
  { name: 'Blender', abbr: 'Bl', accent: '#00E5FF', glow: 'rgba(0, 229, 255, 0.4)', connections: [1, 4] },
  { name: 'Cinema 4D', abbr: 'C4', accent: '#5B5FFF', glow: 'rgba(91, 95, 255, 0.4)', connections: [1, 3] },
  { name: 'Photoshop', abbr: 'Ps', accent: '#8A2BE2', glow: 'rgba(138, 43, 226, 0.4)', connections: [1] },
  { name: 'Audition', abbr: 'Au', accent: '#00E5FF', glow: 'rgba(0, 229, 255, 0.4)', connections: [0, 2] },
  { name: 'Figma', abbr: 'Fi', accent: '#FF6A00', glow: 'rgba(255, 106, 0, 0.4)', connections: [3] }
];

export default function Skills() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [cardPositions, setCardPositions] = useState([]);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  // Calculate card center coordinates relative to the container
  const updatePositions = () => {
    const container = containerRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();

    const positions = cardRefs.current.map((card) => {
      if (!card) return { x: 0, y: 0 };
      const rect = card.getBoundingClientRect();
      return {
        x: rect.left - containerRect.left + rect.width / 2,
        y: rect.top - containerRect.top + rect.height / 2
      };
    });
    setCardPositions(positions);
  };

  useEffect(() => {
    // Wait a brief frame for initial layout to settle, then calculate
    const timer = setTimeout(updatePositions, 300);
    window.addEventListener('resize', updatePositions);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updatePositions);
    };
  }, []);

  return (
    <section className="section skills-section">
      <div className="workspace-header">
        <span className="about-subtitle">Tech Stack</span>
        <h2 className="workspace-title">Software Skills</h2>
      </div>

      <div ref={containerRef} className="skills-layout">
        {/* Dynamic connecting lines */}
        <svg className="skills-connections-svg">
          <defs>
            <linearGradient id="skillsLineGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent-4)" />
              <stop offset="50%" stopColor="var(--accent-2)" />
              <stop offset="100%" stopColor="var(--accent-3)" />
            </linearGradient>
          </defs>

          {cardPositions.length > 0 &&
            SKILLS.map((skill, fromIdx) => {
              return skill.connections.map((toIdx) => {
                // Avoid rendering duplicate lines (render from lower index to higher)
                if (fromIdx >= toIdx) return null;

                const startPos = cardPositions[fromIdx];
                const endPos = cardPositions[toIdx];

                if (!startPos || !endPos) return null;

                const isLineActive = hoveredIdx === fromIdx || hoveredIdx === toIdx;

                return (
                  <line
                    key={`${fromIdx}-${toIdx}`}
                    className={`connection-line ${isLineActive ? 'active' : ''}`}
                    x1={startPos.x}
                    y1={startPos.y}
                    x2={endPos.x}
                    y2={endPos.y}
                  />
                );
              });
            })}
        </svg>

        {/* Floating cards */}
        <div className="skills-grid">
          {SKILLS.map((skill, idx) => (
            <div
              key={idx}
              ref={(el) => (cardRefs.current[idx] = el)}
              className="skill-card"
              style={{
                '--active-accent': skill.accent,
                '--active-accent-glow': skill.glow
              }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <span className="skill-abbr" style={{ color: skill.accent }}>
                {skill.abbr}
              </span>
              <span className="skill-name">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
