import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import './LoadingScreen.css';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [countdown, setCountdown] = useState('3');
  const [statusText, setStatusText] = useState('INITIALIZING...');
  const [flash, setFlash] = useState(false);
  const containerRef = useRef(null);

  // Circle dimensions
  const radius = 100;
  const stroke = 4;
  const circumference = 2 * Math.PI * radius;

  // Handle progress counting
  useEffect(() => {
    const duration = 2800; // Total loading time in ms
    const intervalTime = 30; // Step interval
    const steps = duration / intervalTime;
    let currentStep = 0;
    const flashed = { '2': false, '1': false, '0': false };

    const interval = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(currentProgress);

      // Determine status text
      if (currentProgress < 20) {
        setStatusText('INITIALIZING RENDER ENGINE...');
      } else if (currentProgress < 45) {
        setStatusText('BUFFERING 4K SHOWREEL...');
      } else if (currentProgress < 70) {
        setStatusText('CALIBRATING D65 COLOR SPACES...');
      } else if (currentProgress < 90) {
        setStatusText('COMPILING MOTION GRAPHICS...');
      } else {
        setStatusText('READY TO PLAY...');
      }

      // Check countdown triggers & screen flashes
      if (currentProgress < 30) {
        setCountdown('3');
      } else if (currentProgress >= 30 && currentProgress < 60) {
        setCountdown('2');
        if (!flashed['2']) {
          flashed['2'] = true;
          triggerFlash();
        }
      } else if (currentProgress >= 60 && currentProgress < 90) {
        setCountdown('1');
        if (!flashed['1']) {
          flashed['1'] = true;
          triggerFlash();
        }
      } else if (currentProgress >= 90 && currentProgress < 100) {
        setCountdown('0');
        if (!flashed['0']) {
          flashed['0'] = true;
          triggerFlash();
        }
      } else {
        setCountdown('PLAY');
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        triggerExitAnimation();
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  const triggerFlash = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
  };

  const triggerExitAnimation = () => {
    // Elegant slide up and blur out of loader screen
    gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    })
    .to('.loader-info, .countdown-container, .film-frame, .film-grid', {
      opacity: 0,
      y: -30,
      duration: 0.5,
      ease: 'power3.inOut'
    })
    .to(containerRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: 'power4.inOut'
    }, '-=0.2');
  };

  // Calculate stroke offset based on percentage
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div ref={containerRef} className="loader-wrapper">
      {/* Background Grid */}
      <div className="film-grid" />
      
      {/* Center Crosshair */}
      <div className="film-crosshair" />

      {/* Frame Elements */}
      <div className="film-frame" />

      {/* Light Leaks */}
      <div className="loader-light-leak" style={{ top: '15%', left: '10%' }} />
      <div className="loader-light-leak" style={{ bottom: '20%', right: '10%', animationDelay: '-1.5s' }} />

      {/* Retro Flash Overlay */}
      <div className={`loader-flashes ${flash ? 'flash-trigger' : ''}`} />

      {/* CRT Vignette */}
      <div className="crt-vignette" />

      {/* Interactive Countdown */}
      <div className="countdown-container">
        <svg className="progress-circle-svg">
          <circle
            className="progress-circle-bg"
            cx="110"
            cy="110"
            r={radius}
          />
          <circle
            className="progress-circle-bar"
            cx="110"
            cy="110"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <span className={`countdown-number ${countdown !== 'PLAY' ? 'countdown-glitch' : ''}`} style={{ fontSize: countdown === 'PLAY' ? '40px' : '90px' }}>
          {countdown}
        </span>
      </div>

      {/* Status Details */}
      <div className="loader-info">
        <h2 className="loader-logo">ANTIGRAVITY</h2>
        <div className="loader-status">{statusText}</div>
        <div className="loader-percentage">{progress}%</div>
      </div>
    </div>
  );
}
