import React, { useState, useCallback, useMemo } from 'react';
import './styles/App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

/**
 * Main App Component - Future-proof React Portfolio
 * 
 * Features:
 * - Responsive design
 * - Modern component architecture
 * - Performance optimized
 * - Accessibility-first approach
 * - Easy to maintain and extend
 */
function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Memoized navigation handler to prevent unnecessary re-renders
  const handleNavigation = useCallback((section) => {
    setActiveSection(section);
    setIsMenuOpen(false);
  }, []);

  // Memoized portfolio configuration for easy updates
  const portfolioConfig = useMemo(() => ({
    name: 'Your Name',
    title: 'Full Stack Developer',
    tagline: 'Building beautiful, scalable web experiences',
    email: 'your.email@example.com',
    phone: '+1 (XXX) XXX-XXXX',
    location: 'Your City, Country',
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourprofile',
    twitter: 'https://twitter.com/yourhandle',
  }), []);

  return (
    <div className="app" role="application">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      
      <Header 
        activeSection={activeSection}
        onNavigate={handleNavigation}
        isMenuOpen={isMenuOpen}
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        config={portfolioConfig}
      />

      <main id="main-content" className="main-content">
        <Hero 
          config={portfolioConfig}
          onNavigate={handleNavigation}
        />
        
        <Projects 
          isVisible={activeSection === 'projects' || activeSection === 'home'}
        />
        
        <Skills 
          isVisible={activeSection === 'skills' || activeSection === 'home'}
        />
        
        <Contact 
          config={portfolioConfig}
          isVisible={activeSection === 'contact' || activeSection === 'home'}
        />
      </main>

      <Footer config={portfolioConfig} />
    </div>
  );
}

export default App;
