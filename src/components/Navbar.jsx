import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current active section for nav active indicator
      const sections = ['home', 'showreel', 'about', 'portfolio', 'process', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMagneticMove = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(btn, {
      x: x * 0.4,
      y: y * 0.4,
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

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      {/* Morphing Logo */}
      <div className="logo-container" onClick={() => scrollToSection('home')} style={{ cursor: 'pointer' }}>
        <svg
          className="logo-icon-svg"
          width="32"
          height="32"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Animated geometric icon */}
          <polygon
            points="50,5 95,85 5,85"
            stroke="url(#logoGrad)"
            strokeWidth="8"
            fill="none"
            strokeLinejoin="round"
          />
          <circle cx="50" cy="55" r="15" fill="var(--text-primary)" />
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="var(--accent-1)" />
              <stop offset="50%" stopColor="var(--accent-2)" />
              <stop offset="100%" stopColor="var(--accent-3)" />
            </linearGradient>
          </defs>
        </svg>
        <span className="logo-text">Antigravity</span>
        <span className="logo-short-text">A // G</span>
      </div>

      {/* Nav Links */}
      <ul className="nav-links">
        {['home', 'showreel', 'about', 'portfolio', 'process', 'contact'].map((section) => (
          <li key={section} className="nav-item">
            <a
              onClick={() => scrollToSection(section)}
              className={`nav-link ${activeSection === section ? 'active' : ''}`}
              style={{ cursor: 'pointer' }}
            >
              {section}
            </a>
          </li>
        ))}
      </ul>

      {/* Magnetic Action Button */}
      <div
        className="nav-action"
        onMouseMove={handleMagneticMove}
        onMouseLeave={handleMagneticLeave}
      >
        <button className="nav-btn" onClick={() => scrollToSection('contact')}>
          Hire Me
        </button>
      </div>
    </nav>
  );
}
