import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', projectType: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const submitBtnRef = useRef(null);
  const canvasRef = useRef(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    // Simulate database submit delay
    setTimeout(() => {
      setSubmitted(true);
    }, 400);
  };

  // Magnetic Submit Button
  const handleMagneticMove = (e) => {
    const btn = submitBtnRef.current;
    if (!btn) return;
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

  const handleMagneticLeave = () => {
    const btn = submitBtnRef.current;
    if (!btn) return;
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.3)'
    });
  };

  // Rain Confetti on Success
  useEffect(() => {
    if (!submitted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const confettiCount = 100;
    const confetti = [];
    const colors = ['#5B5FFF', '#8A2BE2', '#FF6A00', '#00E5FF', '#ffffff'];

    for (let i = 0; i < confettiCount; i++) {
      confetti.push({
        x: Math.random() * width,
        y: Math.random() * -height,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: (Math.random() - 0.5) * 2,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 4
      });
    }

    const drawConfetti = () => {
      ctx.clearRect(0, 0, width, height);

      confetti.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        // Reset confetti back to top if it leaves bottom
        if (p.y > height) {
          p.y = -20;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(drawConfetti);
    };

    drawConfetti();

    // Auto close overlay after 6 seconds
    const closeTimer = setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', projectType: '', message: '' });
    }, 6000);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(closeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [submitted]);

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-grid">
        {/* Left Headline */}
        <div>
          <span className="about-subtitle">Get In Touch</span>
          <h2 className="contact-headline">
            Let's Create<br />
            Something<br />
            <span className="gradient-text" style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-4))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Cinematic.</span>
          </h2>
          <p style={{ marginTop: '24px', maxWidth: '400px' }}>
            Have a project in mind, need color grading breakdown, or a high-velocity trailer edit? Drop a message and let's craft an unforgettable experience.
          </p>
        </div>

        {/* Right Form */}
        <div>
          <form className="contact-form" onSubmit={handleFormSubmit}>
            <div className="form-group">
              <input
                className="form-input"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder=" "
                required
              />
              <label className="form-label">Full Name</label>
              <div className="form-focus-line" />
            </div>

            <div className="form-group">
              <input
                className="form-input"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder=" "
                required
              />
              <label className="form-label">Email Address</label>
              <div className="form-focus-line" />
            </div>

            <div className="form-group">
              <input
                className="form-input"
                type="text"
                name="projectType"
                value={formData.projectType}
                onChange={handleInputChange}
                placeholder=" "
              />
              <label className="form-label">Project Type (e.g. Commercial, Music Video)</label>
              <div className="form-focus-line" />
            </div>

            <div className="form-group">
              <textarea
                className="form-input"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder=" "
                rows="4"
                style={{ resize: 'none' }}
              />
              <label className="form-label">Message Details</label>
              <div className="form-focus-line" />
            </div>

            <div
              className="btn-magnetic-container"
              style={{ alignSelf: 'flex-start' }}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              <button
                ref={submitBtnRef}
                className="btn-magnetic btn-primary btn-glow-border"
                type="submit"
                style={{ padding: '18px 48px' }}
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Confetti overlay */}
      <div className={`success-overlay ${submitted ? 'active' : ''}`}>
        <canvas ref={canvasRef} className="confetti-canvas" />

        <div className="success-card">
          <svg className="success-icon-svg" viewBox="0 0 100 100">
            <circle
              className="success-icon-circle"
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="var(--accent-4)"
              strokeWidth="6"
            />
            <path
              className="success-icon-check"
              d="M30 52 L45 65 L70 38"
              fill="none"
              stroke="var(--accent-4)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>Transmission Received</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Your message has successfully bypassed all atmospheric interference. We will establish contact within 24 frames.
          </p>
        </div>
      </div>
    </section>
  );
}
