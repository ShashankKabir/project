import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      title: 'Enterprise Solutions',
      items: ['Cloud Migration', 'Digital Transformation', 'Business Intelligence']
    },
    {
      title: 'Developer Tools',
      items: ['Visual Studio', 'GitHub Integration', 'API Services']
    },
    {
      title: 'Consumer Products',
      items: ['Windows OS', 'Surface Devices', 'Microsoft Edge']
    },
    {
      title: 'AI & Analytics',
      items: ['Machine Learning', 'Data Analytics', 'Copilot AI']
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>Comprehensive solutions tailored to your needs</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-box">
              <h4>{service.title}</h4>
              <ul>
                {service.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
