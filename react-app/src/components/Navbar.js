import React, { useState } from 'react';
import './Navbar.css';

function Navbar({ isDarkMode, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-text">Microsoft</span>
        </div>
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" className="nav-link" onClick={handleMenuClick}>Home</a></li>
          <li><a href="#products" className="nav-link" onClick={handleMenuClick}>Products</a></li>
          <li><a href="#features" className="nav-link" onClick={handleMenuClick}>Features</a></li>
          <li><a href="#services" className="nav-link" onClick={handleMenuClick}>Services</a></li>
          <li><a href="#contact" className="nav-link" onClick={handleMenuClick}>Contact</a></li>
        </ul>
        <div className="nav-controls">
          <button className="theme-toggle" onClick={toggleTheme}>
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
