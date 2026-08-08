import React, { useState, useRef, useEffect } from 'react';
import './BeforeAfter.css';

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleTouchStart = () => {
    setIsDragging(true);
  };

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="before-after-container"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* Graded/Edited Image (Bottom Layer) */}
      <div className="before-after-media graded-media">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
          alt="Color Graded Cinematic"
          draggable="false"
        />
        <div className="before-after-badge badge-graded">GRADED HDR</div>
      </div>

      {/* Raw/Log Image (Top Layer, width cropped dynamically) */}
      <div
        className="before-after-media raw-media"
        style={{ width: `${sliderPos}%` }}
      >
        {/* We must set the width of the inner image to match the container width */}
        <div style={{ width: containerRef.current?.offsetWidth || '100%', height: '100%' }}>
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
            alt="RAW Log Footage"
            draggable="false"
            style={{ width: containerRef.current?.offsetWidth || '100%', height: '100%' }}
          />
        </div>
        <div className="before-after-badge badge-raw">RAW LOG</div>
      </div>

      {/* Interactive Drag Handle Bar */}
      <div
        className="before-after-handle"
        style={{ left: `${sliderPos}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* Visual Handle Button */}
        <div className="before-after-button" />
      </div>
    </div>
  );
}
