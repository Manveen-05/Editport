import React from 'react';
import './Clients.css';

const CLIENTS = [
  'Red Bull',
  'Sony Music',
  'Mercedes-Benz',
  'Universal',
  'Adidas',
  'Netflix',
  'Behance'
];

export default function Clients() {
  const items = [...CLIENTS, ...CLIENTS, ...CLIENTS]; // Multiply for seamless scrolling width

  return (
    <section className="clients-section">
      <div className="clients-marquee-wrapper">
        <div className="marquee-container">
          <div className="marquee-content reverse">
            {items.map((name, idx) => (
              <span key={idx} className="client-logo-item">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
