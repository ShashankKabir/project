import React from 'react';
import './Products.css';

function Products() {
  const products = [
    { icon: '💻', title: 'Windows 11', description: 'The most powerful Windows operating system ever built' },
    { icon: '☁️', title: 'Azure Cloud', description: 'Secure, scalable cloud services for any business' },
    { icon: '📊', title: 'Microsoft 365', description: 'Work smarter with integrated productivity tools' },
    { icon: '🎮', title: 'Xbox Gaming', description: 'Ultimate gaming experience on any device' },
    { icon: '🤖', title: 'AI Solutions', description: 'Intelligent AI tools for modern enterprises' },
    { icon: '🔒', title: 'Security Suite', description: 'Enterprise-grade security for your peace of mind' }
  ];

  return (
    <section id="products" className="products">
      <div className="container">
        <div className="section-header">
          <h2>Our Products</h2>
          <p>Discover our innovative solutions</p>
        </div>
        <div className="products-grid">
          {products.map((product, index) => (
            <div key={index} className="product-card">
              <div className="product-icon">{product.icon}</div>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <a href="#" className="product-link">Explore →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;
