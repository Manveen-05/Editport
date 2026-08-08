import React from 'react';
import { Star } from 'lucide-react';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    text: "Antigravity cuts are surgical, and the pacing is perfect. A complete genius who understands cinematic rhythms.",
    name: "John Woo",
    job: "Director at Horizon Films",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
  },
  {
    text: "Brought a level of color depth and 3D motion design that boosted our brand ad campaign engagement by 180%.",
    name: "Elena Rostova",
    job: "Marketing VP, Sony Music",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
  },
  {
    text: "The audio spatial work was a complete sensory experience. Every bass drop and transition is detailed.",
    name: "Marcus Vane",
    job: "Vocalist, Apex Records",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80"
  },
  {
    text: "Exceeded all timelines while delivering pristine Hollywood-grade edits. The color correction was masterfully done.",
    name: "Sarah Jenkins",
    job: "Creative Producer, Red Bull Studios",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80"
  }
];

export default function Testimonials() {
  // Duplicate array list to build seamless loop marquee
  const items = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="section testimonials-section">
      <div className="workspace-header">
        <span className="about-subtitle">Reviews</span>
        <h2 className="workspace-title">Client Feedback</h2>
      </div>

      <div className="testimonials-marquee-wrapper">
        <div className="marquee-container">
          <div className="marquee-content">
            {items.map((t, idx) => (
              <div key={idx} className="testimonial-card-marquee">
                {/* 5 Stars */}
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="var(--accent-3)" stroke="none" />
                  ))}
                </div>

                <p className="testimonial-text">"{t.text}"</p>

                <div className="testimonial-user">
                  <img className="testimonial-avatar" src={t.avatar} alt={t.name} />
                  <div>
                    <h4 className="testimonial-username">{t.name}</h4>
                    <span className="testimonial-userjob">{t.job}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
