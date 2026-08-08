import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onViewShowreel }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const titleRef = useRef(null);
  const ctasRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    // 1. Particle Canvas System
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2 + 1,
        color: i % 4 === 0 
          ? '91, 95, 255'   // Accent 1 (Blue)
          : i % 4 === 1 
            ? '138, 43, 226' // Accent 2 (Purple)
            : '255, 106, 0', // Accent 3 (Orange)
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        baseAlpha: Math.random() * 0.5 + 0.1,
        alpha: 0
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse tracking interpolation for spotlight
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.1;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.1;

      // Draw light flares
      const flareGlow = ctx.createRadialGradient(
        mouse.current.x, mouse.current.y, 0,
        mouse.current.x, mouse.current.y, 250
      );
      flareGlow.addColorStop(0, 'rgba(91, 95, 255, 0.08)');
      flareGlow.addColorStop(0.5, 'rgba(138, 43, 226, 0.04)');
      flareGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = flareGlow;
      ctx.fillRect(0, 0, width, height);

      // Draw particles & lines
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Boundary collision
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse attraction/repulsion
        const dx = mouse.current.x - p.x;
        const dy = mouse.current.y - p.y;
        const dist = Math.hypot(dx, dy);
        
        if (dist < 180) {
          const force = (180 - dist) / 180;
          p.x -= (dx / dist) * force * 1.5;
          p.y -= (dy / dist) * force * 1.5;
          p.alpha = Math.min(p.baseAlpha + force * 0.5, 0.9);
        } else {
          p.alpha += (p.baseAlpha - p.alpha) * 0.1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();

        // Draw web lines
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const distLines = Math.hypot(p2.x - p.x, p2.y - p.y);
          if (distLines < 130) {
            const alphaLine = (130 - distLines) / 130 * 0.08;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${alphaLine})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    drawParticles();

    // Resize handler
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    // 2. Mouse Move Spotlight / Parallax Coordinates
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      container.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
      container.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);

      mouse.current.targetX = e.clientX;
      mouse.current.targetY = e.clientY;

      // Parallax effect on Title
      gsap.to(titleRef.current, {
        x: (e.clientX - window.innerWidth / 2) * -0.015,
        y: (e.clientY - window.innerHeight / 2) * -0.015,
        duration: 0.8,
        ease: 'power2.out'
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // 3. Word-by-word Animated Reveal Timeline
    const words = titleRef.current.querySelectorAll('.hero-word');
    if (!words.length) return;

    const tl = gsap.timeline({ delay: 1 });

    // Word 1: "I" (Blur Fade In)
    tl.fromTo(words[0], 
      { opacity: 0, filter: 'blur(15px)', y: 20 },
      { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.6, ease: 'power2.out' }
    );

    // Word 2: "DON'T" (Slide Up with Clip Path Mask)
    tl.fromTo(words[1],
      { opacity: 0, y: 100, clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' },
      { opacity: 1, y: 0, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 0.7, ease: 'power3.out' },
      '-=0.4'
    );

    // Word 3: "JUST" (Zoom Scale Bounce)
    tl.fromTo(words[2],
      { opacity: 0, scale: 0.3 },
      { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
      '-=0.4'
    );

    // Word 4: "EDIT" (Rotate + Scale Pop)
    tl.fromTo(words[3],
      { opacity: 0, rotationX: -90, scale: 0.6 },
      { opacity: 1, rotationX: 0, scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)' },
      '-=0.4'
    );

    // Word 5: "VIDEOS." (Glitch Slide Left)
    tl.fromTo(words[4],
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'power4.out' },
      '-=0.5'
    );

    // Line 2 Word 6: "I" (Bounce in from Left)
    tl.fromTo(words[5],
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'back.out(1.5)' },
      '-=0.3'
    );

    // Line 2 Word 7: "CREATE" (Wipe / Color Wipe Glow)
    tl.fromTo(words[6],
      { opacity: 0, y: 30, textShadow: '0 0 0px rgba(255,255,255,0)' },
      { opacity: 1, y: 0, textShadow: '0 0 25px rgba(255,255,255,0.4)', duration: 0.6, ease: 'power2.out' },
      '-=0.3'
    );

    // Line 2 Word 8: "EXPERIENCES." (Gradient reveal with large elastic scale)
    tl.fromTo(words[7],
      { opacity: 0, scaleY: 0, transformOrigin: 'bottom center' },
      { opacity: 1, scaleY: 1, duration: 0.9, ease: 'elastic.out(1, 0.4)' },
      '-=0.4'
    );

    // Fade in buttons
    tl.to(ctasRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.3');

    // 4. Hero scroll trigger animations (Scale title down, Zoom background/canvas)
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    scrollTimeline
      .to(titleRef.current, {
        scale: 0.8,
        opacity: 0.15,
        y: 100,
        ease: 'none'
      }, 0)
      .to(canvasRef.current, {
        scale: 1.15,
        opacity: 0.3,
        ease: 'none'
      }, 0)
      .to('.hero-bg-video', {
        scale: 1.2,
        opacity: 0,
        ease: 'none'
      }, 0);

  }, []);

  const handleMagneticMove = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.35,
      y: y * 0.35,
      duration: 0.3,
      ease: 'power2.out'
    });
  };

  const handleMagneticLeave = (e) => {
    gsap.to(e.currentTarget, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)'
    });
  };

  return (
    <section ref={containerRef} id="home" className="hero-section">
      {/* Cinematic Looping video background (low opacity) */}
      <video
        className="hero-bg-video"
        src="https://assets.mixkit.co/videos/preview/mixkit-futuristic-subway-station-with-neon-lights-41926-large.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      
      {/* Abstract Glowing Particles Canvas */}
      <canvas ref={canvasRef} className="hero-canvas" />

      {/* Spotlight follow overlay */}
      <div className="hero-spotlight" />

      {/* Hero Central Content */}
      <div className="hero-content">
        <h1 ref={titleRef} className="hero-title">
          <div className="hero-line-1">
            <span className="hero-word">I</span>
            <span className="hero-word">Don't</span>
            <span className="hero-word">Just</span>
            <span className="hero-word">Edit</span>
            <span className="hero-word">Videos.</span>
          </div>
          <div className="hero-line-2">
            <span className="hero-word">I</span>
            <span className="hero-word text-stroke">Create</span>
            <span className="hero-word gradient-text">Experiences.</span>
          </div>
        </h1>

        {/* Action Buttons */}
        <div ref={ctasRef} className="hero-ctas">
          <div
            className="btn-magnetic-container"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
          >
            <button
              onClick={onViewShowreel}
              className="btn-magnetic btn-primary btn-glow-border"
              data-cursor="play"
            >
              ▶ View Showreel
            </button>
          </div>

          <div
            className="btn-magnetic-container"
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
          >
            <button
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-magnetic btn-secondary"
            >
              Hire Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
