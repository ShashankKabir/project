import React from 'react';
import './Features.css';

function Features() {
  const features = [
    {
      number: '01',
      title: 'Innovation First',
      description: 'Constantly pushing the boundaries of technology to deliver next-generation solutions'
    },
    {
      number: '02',
      title: 'Global Reach',
      description: 'Serving millions of customers across 190 countries with reliable services'
    },
    {
      number: '03',
      title: 'Security Focus',
      description: 'Advanced security measures to protect your data and privacy at all times'
    },
    {
      number: '04',
      title: 'Expert Support',
      description: '24/7 professional support team ready to assist you anytime'
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose Microsoft?</h2>
          <p>Leading innovation with customer-focused solutions</p>
        </div>
        <div className="features-container">
          {features.map((feature, index) => (
            <div key={index} className="feature-item">
              <div className="feature-number">{feature.number}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
