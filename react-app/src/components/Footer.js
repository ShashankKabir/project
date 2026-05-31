import React from 'react';
import './Footer.css';

function Footer() {
  const footerSections = [
    {
      title: 'Microsoft',
      links: ['About Us', 'Careers', 'News']
    },
    {
      title: 'Products',
      links: ['Windows', 'Surface', 'Xbox']
    },
    {
      title: 'Support',
      links: ['Help Center', 'Contact Us', 'Security']
    },
    {
      title: 'Legal',
      links: ['Privacy', 'Terms', 'Cookies']
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {footerSections.map((section, index) => (
            <div key={index} className="footer-section">
              <h4>{section.title}</h4>
              <ul>
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a href="#">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Microsoft Corporation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
