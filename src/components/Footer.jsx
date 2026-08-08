import React, { useState } from 'react';
import { Disc } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const [staticActive, setStaticActive] = useState(false);

  const triggerEasterEgg = () => {
    setStaticActive(true);

    // Apply shake to the entire HTML body for glitch effect
    document.body.style.animation = 'glitch-anim 0.3s infinite';
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `
      @keyframes glitch-anim {
        0% { transform: translate(0, 0) skewX(0deg); }
        20% { transform: translate(-4px, 2px) skewX(2deg); }
        40% { transform: translate(4px, -2px) skewX(-2deg); }
        60% { transform: translate(-2px, -3px) skewX(0deg); }
        80% { transform: translate(3px, 3px) skewX(1deg); }
        100% { transform: translate(0, 0) skewX(0deg); }
      }
    `;
    document.head.appendChild(styleEl);

    // Turn off glitch and reset layout after 3 seconds
    setTimeout(() => {
      setStaticActive(false);
      document.body.style.animation = '';
      styleEl.remove();
    }, 3000);
  };

  return (
    <footer className="footer-section">
      <div className="footer-top">
        <span className="footer-logo">Antigravity</span>
        
        {/* Animated Socials (Inline SVGs for maximum reliability) */}
        <ul className="footer-socials">
          {[
            {
              url: 'https://instagram.com',
              svg: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              )
            },
            {
              url: 'https://twitter.com',
              svg: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              )
            },
            {
              url: 'https://dribbble.com',
              svg: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.49-11.05 1-11.6 8.56"></path>
                </svg>
              )
            },
            {
              url: 'https://youtube.com',
              svg: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              )
            }
          ].map((social, idx) => {
            return (
              <li key={idx}>
                <a
                  className="social-icon-link"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="open"
                >
                  {social.svg}
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="footer-bottom">
        <span
          className="footer-egg-trigger"
          onClick={triggerEasterEgg}
          data-cursor="play"
        >
          © 2026 ANTIGRAVITY. ALL RIGHTS RESERVED. (CLICK ME)
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Disc size={12} className="spinning-icon" style={{ animation: 'spin-slow 6s linear infinite' }} />
          DESIGNED IN THE FUTURE
        </span>
        <style>
          {`
            @keyframes spin-slow {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}
        </style>
      </div>

      {/* Fullscreen VHS Static Screen Glitch Overlay */}
      <div className={`easter-egg-static ${staticActive ? 'active' : ''}`}>
        <div className="static-noise-bg" />
        <div className="static-text">SIGNAL LOST // CALIBRATING SYSTEM</div>
      </div>
    </footer>
  );
}
