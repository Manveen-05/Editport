import React, { useState } from 'react';
import { X, Play } from 'lucide-react';
import './PortfolioGrid.css';
import BeforeAfter from './BeforeAfter'; // We will create this next

const CATEGORIES = ['all', 'commercial', 'music videos', 'gaming', 'short films'];

const PROJECTS = [
  {
    id: 1,
    category: 'commercial',
    title: 'Cyberpunk Tokyo',
    desc: 'High-octane edits and glow overlays for street wear brand.',
    poster: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-flying-cars-in-a-futuristic-cyberpunk-city-41923-large.mp4',
    heightClass: 'height-tall',
    role: 'VFX Compositor & Editor',
    client: 'Tokyo Cyber Apparel',
    tools: 'After Effects, Premiere Pro',
    timeline: '4 Weeks',
    fullDesc: 'Creating an immersive, high-speed commercial sequence featuring overlay lighting streaks, camera shake filters, and quick-cut match cuts. The goal was to align with the brand’s gritty, futuristic urban aesthetics.',
    testimonial: 'Absolutely stellar motion design and speed. Antigravity brought our vision to life in a way that exceeded all marketing goals.',
    author: 'Kenji Sato, Creative Director'
  },
  {
    id: 2,
    category: 'music videos',
    title: 'Echoes of Midnight',
    desc: 'Trippy overlays, VHS filters and pacing for rock anthem.',
    poster: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-crowd-raising-hands-at-a-music-concert-34304-large.mp4',
    heightClass: 'height-short',
    role: 'Lead Editor',
    client: 'The Midnight Band',
    tools: 'Premiere Pro, Audition',
    timeline: '2.5 Weeks',
    fullDesc: 'A fast-paced music video compiled with rhythmic beat-matching, visual glitch artifacts, and custom split-screen panel arrangements to capture the band’s high energy live show.',
    testimonial: 'The cut is so clean and flows with the beat perfectly. Our fans have been raving about the visuals.',
    author: 'Dave Gahan, Drummer'
  },
  {
    id: 3,
    category: 'gaming',
    title: 'Apex Legends: Ignite',
    desc: 'Hype trailer using 3D camera tracker and color pops.',
    poster: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-gamer-playing-with-a-controller-40097-large.mp4',
    heightClass: 'height-medium',
    role: 'Sound Designer & Motion Artist',
    client: 'Apex Esports',
    tools: 'After Effects, Blender, Premiere',
    timeline: '3 Weeks',
    fullDesc: 'Crafting a high-adrenaline esports highlight reel. Used Blender to render custom 3D gaming assets and After Effects for neon glow trackers and text callouts synced to audio design.',
    testimonial: 'Exquisite pacing. The sound design is punchy and elevates every single frag edit.',
    author: 'Alex Hunter, Esports Lead'
  },
  {
    id: 4,
    category: 'short films',
    title: 'Waves of Time',
    desc: 'Atmospheric grading and soundscapes.',
    poster: 'https://images.unsplash.com/photo-1473116763269-255ea7b2f5f9?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-waves-breaking-in-the-sea-from-above-43022-large.mp4',
    heightClass: 'height-tall',
    role: 'Color Grader & Editor',
    client: 'Horizon Cinema',
    tools: 'DaVinci Resolve, Premiere Pro',
    timeline: '5 Weeks',
    fullDesc: 'A slow-burning, cinematic documentary short. The focus was on pristine HDR color grading, creating visual depth through volumetric contrast, and utilizing organic ambient soundscapes.',
    testimonial: 'The grading is breathtaking. It feels like a high-budget indie feature.',
    author: 'Chloe Zhao, Director'
  },
  {
    id: 5,
    category: 'commercial',
    title: 'Liquid Sound',
    desc: 'Neon lighting edits and bass drop timing.',
    poster: 'https://images.unsplash.com/photo-1484755560693-a4074577af3a?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-dj-controlling-sound-at-a-party-34303-large.mp4',
    heightClass: 'height-short',
    role: 'Lead Sound Editor & Colorist',
    client: 'Acoustic Audio',
    tools: 'DaVinci Resolve, Premiere Pro, Audition',
    timeline: '2 Weeks',
    fullDesc: 'A fast-paced brand trailer for premium audio headphones. Used sub-bass audio rumble triggers to drive visual glitch-cuts and neon particle lighting leaks.',
    testimonial: 'Sensory overload in the best way possible. A masterpiece of audio-visual alignment.',
    author: 'Marcus Aurelius, Marketing VP'
  },
  {
    id: 6,
    category: 'gaming',
    title: 'Neon Drift',
    desc: 'Retro synthwave vibes with visual glitches.',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-subway-station-with-neon-lights-41926-large.mp4',
    heightClass: 'height-medium',
    role: 'Video Editor & Compositor',
    client: 'Retro Racer Games',
    tools: 'After Effects, Premiere Pro',
    timeline: '3 Weeks',
    fullDesc: 'Retro synthwave visual design and color styling. Applied chromatic aberration, VHS tape tracking glitches, and neon mesh flares to support high-tempo driving footage.',
    testimonial: 'Nailed the retro-arcade aesthetic perfectly! 10/10.',
    author: 'Ray Gibson, Studio Founder'
  }
];

export default function PortfolioGrid() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  };

  return (
    <section id="portfolio" className="section portfolio-section">
      <div className="portfolio-header">
        <div>
          <span className="about-subtitle">Creative Archive</span>
          <h2>Project Portfolio</h2>
        </div>

        {/* Filter Navigation */}
        <ul className="portfolio-filters">
          {CATEGORIES.map(cat => (
            <li key={cat}>
              <button
                className={`filter-btn ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Masonry Layout */}
      <div className="portfolio-masonry">
        {filteredProjects.map((project) => {
          let cardVideo = null;
          return (
            <div
              key={project.id}
              className={`portfolio-card ${project.heightClass}`}
              onClick={() => openProjectModal(project)}
              onMouseEnter={() => cardVideo && cardVideo.play().catch(() => {})}
              onMouseLeave={() => {
                if (cardVideo) {
                  cardVideo.pause();
                  cardVideo.currentTime = 0;
                }
              }}
              data-cursor="view"
            >
              <div className="portfolio-card-media">
                <img
                  className="portfolio-card-img"
                  src={project.poster}
                  alt={project.title}
                />
                <video
                  ref={(el) => (cardVideo = el)}
                  className="portfolio-card-video"
                  src={project.video}
                  loop
                  muted
                  playsInline
                />
              </div>

              {/* Description Hover Details */}
              <div className="portfolio-card-overlay">
                <span className="portfolio-card-cat">{project.category}</span>
                <h3 className="portfolio-card-title">{project.title}</h3>
                <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>{project.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Shared Element Project Modal */}
      <div className={`detail-modal-overlay ${selectedProject ? 'active' : ''}`} onClick={closeProjectModal}>
        {selectedProject && (
          <>
            <button className="detail-modal-close" onClick={closeProjectModal} aria-label="Close modal">
              <X size={24} />
            </button>

            <div className="detail-modal-content" onClick={(e) => e.stopPropagation()}>
              
              {/* Top video player */}
              <div className="detail-hero">
                <video
                  className="detail-hero-video"
                  src={selectedProject.video}
                  autoPlay
                  loop
                  controls
                  playsInline
                />
              </div>

              {/* Body stats & description */}
              <div className="detail-body">
                <div className="detail-meta-grid">
                  <div className="detail-meta-item">
                    <h4>ROLE</h4>
                    <p>{selectedProject.role}</p>
                  </div>
                  <div className="detail-meta-item">
                    <h4>CLIENT</h4>
                    <p>{selectedProject.client}</p>
                  </div>
                  <div className="detail-meta-item">
                    <h4>TOOLS</h4>
                    <p>{selectedProject.tools}</p>
                  </div>
                  <div className="detail-meta-item">
                    <h4>TIMELINE</h4>
                    <p>{selectedProject.timeline}</p>
                  </div>
                </div>

                <div className="detail-desc-group">
                  <h3>Overview</h3>
                  <p>{selectedProject.fullDesc}</p>
                </div>

                {/* Integrated Color Grading Slider! */}
                <div className="detail-desc-group" style={{ marginTop: '50px' }}>
                  <h3 style={{ marginBottom: '24px' }}>Color Grading Breakdown (RAW vs. Graded)</h3>
                  {/* Before / After Slider Component */}
                  <BeforeAfter />
                </div>

                <div className="detail-testimonial">
                  <p className="detail-testimonial-quote">"{selectedProject.testimonial}"</p>
                  <span className="detail-testimonial-author">— {selectedProject.author}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
