import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import './FeaturedShowreel.css';

gsap.registerPlugin(ScrollTrigger);

const SHOWREELS = [
  {
    id: 1,
    tag: 'Commercial',
    title: 'Neon Odyssey',
    desc: 'Cinematic edit for futuristic apparel line.',
    poster: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-subway-station-with-neon-lights-41926-large.mp4'
  },
  {
    id: 2,
    tag: 'Music Video',
    title: 'Sound of Shadows',
    desc: 'Glitch edits & color manipulation for indie artist.',
    poster: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-crowd-raising-hands-at-a-music-concert-34304-large.mp4'
  },
  {
    id: 3,
    tag: 'Gaming Promo',
    title: 'Cyberpunk Run',
    desc: '3D VFX compositing and motion design promo.',
    poster: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-gamer-playing-with-a-controller-40097-large.mp4'
  },
  {
    id: 4,
    tag: 'Short Film',
    title: 'Lost Horizon',
    desc: 'Color grading & immersive pacing experiment.',
    poster: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-waves-breaking-in-the-sea-from-above-43022-large.mp4'
  }
];

export default function FeaturedShowreel() {
  const scrollSectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardsRef = useRef([]);

  const [activeVideo, setActiveVideo] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const scrollSection = scrollSectionRef.current;
    if (!track || !scrollSection) return;

    // Calculate translation width (total track width minus viewport width)
    const getScrollAmount = () => {
      return -(track.scrollWidth - window.innerWidth + window.innerWidth * 0.16); // padding adjustment
    };

    const pinAnim = gsap.to(track, {
      x: getScrollAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: scrollSection,
        start: 'top top',
        end: () => `+=${track.scrollWidth - window.innerWidth + 500}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      }
    });

    return () => {
      pinAnim.scrollTrigger?.kill();
    };
  }, []);

  // Card Tilt logic
  const handleCardMouseMove = (e, index) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -10;
    const rotateY = ((x / rect.width) - 0.5) * 10;

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1000,
      scale: 1.02,
      duration: 0.35,
      ease: 'power2.out'
    });
  };

  const handleCardMouseLeave = (index, videoEl) => {
    const card = cardsRef.current[index];
    if (card) {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out'
      });
    }

    // Stop video and reset play head
    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }
  };

  const handleCardMouseEnter = (videoEl) => {
    if (videoEl) {
      videoEl.play().catch(() => {
        // Handle play abortion if hovered too fast
      });
    }
  };

  const openVideoModal = (videoUrl) => {
    setActiveVideo(videoUrl);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden'; // Lock standard page scroll
  };

  const closeVideoModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = ''; // Unlock standard page scroll
    setActiveVideo(null);
  };

  return (
    <section ref={scrollSectionRef} id="showreel" className="showreel-container">
      <div className="showreel-sticky">
        <div className="showreel-header">
          <span className="about-subtitle">Selected Work</span>
          <h2>Featured Reels</h2>
        </div>

        {/* Pin horizontal moving track */}
        <div ref={trackRef} className="showreel-track">
          {SHOWREELS.map((item, idx) => {
            let videoElement = null;
            return (
              <div
                key={item.id}
                ref={(el) => (cardsRef.current[idx] = el)}
                className="showreel-card"
                onMouseMove={(e) => handleCardMouseMove(e, idx)}
                onMouseEnter={() => handleCardMouseEnter(videoElement)}
                onMouseLeave={() => handleCardMouseLeave(idx, videoElement)}
                onClick={() => openVideoModal(item.video)}
                data-cursor="play"
              >
                <div className="showreel-media-wrapper">
                  {/* Static Thumbnail image */}
                  <img
                    className="showreel-img"
                    src={item.poster}
                    alt={item.title}
                  />
                  {/* Hover Autoplayer Video */}
                  <video
                    ref={(el) => (videoElement = el)}
                    className="showreel-video"
                    src={item.video}
                    loop
                    muted
                    playsInline
                  />
                </div>

                <div className="showreel-meta">
                  <span className="showreel-tag">{item.tag}</span>
                  <h3 className="showreel-title">{item.title}</h3>
                  <p className="showreel-desc">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Video Modal Overlay */}
      <div className={`video-modal-overlay ${isModalOpen ? 'active' : ''}`} onClick={closeVideoModal}>
        <button className="video-modal-close" onClick={closeVideoModal} aria-label="Close modal">
          <X size={24} />
        </button>

        <div className="video-modal-container" onClick={(e) => e.stopPropagation()}>
          {isModalOpen && (
            <video
              className="video-modal-player"
              src={activeVideo}
              autoPlay
              controls
              playsInline
            />
          )}
        </div>
      </div>
    </section>
  );
}
