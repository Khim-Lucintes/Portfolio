import React from 'react';
import '../styles/Footer.css';

function Footer({ config }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <div className="footer-section">
          <h4>{config.name}</h4>
          <p>{config.tagline}</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-links">
            {config.github && (
              <a href={config.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            )}
            {config.linkedin && (
              <a href={config.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            )}
            {config.twitter && (
              <a href={config.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
            )}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} {config.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
