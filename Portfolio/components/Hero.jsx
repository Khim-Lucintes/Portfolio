import React from 'react';
import '../styles/Hero.css';

function Hero({ config, onNavigate }) {
  return (
    <section className="hero" id="home" role="region" aria-label="Hero section">
      <div className="hero-content">
        <h1 className="hero-title">Hi, I'm {config.name}</h1>
        <p className="hero-subtitle">{config.title}</p>
        <p className="hero-tagline">{config.tagline}</p>
        
        <div className="hero-cta">
          <button 
            className="btn btn-primary"
            onClick={() => onNavigate('projects')}
            aria-label="View my projects"
          >
            View My Work
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => onNavigate('contact')}
            aria-label="Contact me"
          >
            Get In Touch
          </button>
        </div>

        <div className="social-links">
          {config.github && (
            <a 
              href={config.github} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              GitHub
            </a>
          )}
          {config.linkedin && (
            <a 
              href={config.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              LinkedIn
            </a>
          )}
          {config.twitter && (
            <a 
              href={config.twitter} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Twitter profile"
            >
              Twitter
            </a>
          )}
        </div>
      </div>

      <div className="hero-background">
        <div className="gradient-blob blob-1"></div>
        <div className="gradient-blob blob-2"></div>
        <div className="gradient-blob blob-3"></div>
      </div>
    </section>
  );
}

export default Hero;
