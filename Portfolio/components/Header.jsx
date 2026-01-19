import React from 'react';
import '../styles/Header.css';

function Header({ activeSection, onNavigate, isMenuOpen, onMenuToggle, config }) {
  return (
    <header className="header" role="banner">
      <nav className="navbar" role="navigation" aria-label="Main navigation">
        <div className="navbar-container">
          <div className="logo">
            <span className="logo-text">{config.name}</span>
          </div>

          <button 
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={onMenuToggle}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <span className="hamburger"></span>
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <a 
                href="#home" 
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={() => onNavigate('home')}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#projects" 
                className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
                onClick={() => onNavigate('projects')}
              >
                Projects
              </a>
            </li>
            <li>
              <a 
                href="#skills" 
                className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}
                onClick={() => onNavigate('skills')}
              >
                Skills
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={() => onNavigate('contact')}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

export default Header;
