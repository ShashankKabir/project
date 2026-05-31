import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Empower Your Potential</h1>
        <p className="hero-subtitle">Experience cutting-edge technology designed for your success</p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Get Started</button>
          <button className="btn btn-secondary">Learn More</button>
        </div>
      </div>
      <div className="hero-image">
        <div className="floating-box box-1"></div>
        <div className="floating-box box-2"></div>
        <div className="floating-box box-3"></div>
      </div>
    </section>
  );
}

export default Hero;
