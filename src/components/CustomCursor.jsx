import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [cursorText, setCursorText] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Add custom cursor styling class to body
    document.body.classList.add('custom-cursor-active');

    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) return;

    // Center the custom cursor elements
    gsap.set(dot, { xPercent: -50, yPercent: -50 });
    gsap.set(ring, { xPercent: -50, yPercent: -50 });

    // GSAP quickTo is optimized for fast mouse movement, avoiding react render lag
    const xDotTo = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const yDotTo = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const xRingTo = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const yRingTo = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

    const handleMouseMove = (e) => {
      xDotTo(e.clientX);
      yDotTo(e.clientY);
      xRingTo(e.clientX);
      yRingTo(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseOver = (e) => {
      // Find closest element with data-cursor attribute
      const cursorTarget = e.target.closest('[data-cursor]');
      
      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor');
        setCursorText(text.toUpperCase());
        
        gsap.to(ring, {
          width: 75,
          height: 75,
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          borderColor: 'rgba(255, 255, 255, 0.8)',
          borderWidth: '1px',
          duration: 0.3,
          ease: 'power2.out'
        });
        gsap.to(dot, {
          scale: 0,
          duration: 0.2
        });
      } else if (e.target.closest('a, button, input, textarea, [role="button"], .before-after-handle')) {
        const isHandle = e.target.closest('.before-after-handle');
        setCursorText(isHandle ? 'DRAG' : '');
        
        gsap.to(ring, {
          width: isHandle ? 65 : 45,
          height: isHandle ? 65 : 45,
          borderColor: isHandle ? 'var(--accent-3)' : 'var(--accent-1)',
          backgroundColor: isHandle ? 'rgba(255, 106, 0, 0.15)' : 'rgba(91, 95, 255, 0.15)',
          borderWidth: '1.5px',
          duration: 0.3,
          ease: 'power2.out'
        });
        
        gsap.to(dot, {
          scale: isHandle ? 0 : 1.2,
          backgroundColor: isHandle ? 'var(--accent-3)' : 'var(--accent-1)',
          duration: 0.2
        });
      } else {
        setCursorText('');
        gsap.to(ring, {
          width: 30,
          height: 30,
          borderColor: 'rgba(255, 255, 255, 0.4)',
          backgroundColor: 'transparent',
          borderWidth: '1px',
          duration: 0.3,
          ease: 'power2.out'
        });
        gsap.to(dot, {
          scale: 1,
          backgroundColor: 'var(--text-primary)',
          duration: 0.2
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    // Hide cursor if it leaves the window viewport
    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [visible]);

  return (
    <>
      {/* Outer Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '30px',
          height: '30px',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      >
        {cursorText && (
          <span
            style={{
              color: 'var(--text-primary)',
              fontSize: '9px',
              fontWeight: '900',
              letterSpacing: '0.12em',
              fontFamily: 'var(--font-code)',
              pointerEvents: 'none',
              textShadow: '0 2px 4px rgba(0,0,0,0.5)'
            }}
          >
            {cursorText}
          </span>
        )}
      </div>

      {/* Inner Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          backgroundColor: 'var(--text-primary)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 100000,
          transform: 'translate(-50%, -50%)',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}
      />
    </>
  );
}
