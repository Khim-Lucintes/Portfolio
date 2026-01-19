import React, { useState } from 'react';
import '../styles/Skills.css';

function Skills({ isVisible }) {
  const [skills] = useState({
    frontend: ['React', 'Vue.js', 'TypeScript', 'CSS3', 'Responsive Design', 'Web Accessibility'],
    backend: ['Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'REST APIs', 'GraphQL'],
    tools: ['Git', 'Docker', 'AWS', 'CI/CD', 'Webpack', 'Jest']
  });

  if (!isVisible) return null;

  return (
    <section className="skills" id="skills" role="region" aria-label="Skills section">
      <div className="container">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">Technologies and tools I work with</p>

        <div className="skills-grid">
          <div className="skill-category">
            <h3>Frontend</h3>
            <ul className="skill-list">
              {skills.frontend.map((skill, index) => (
                <li key={index} className="skill-item">
                  <span className="skill-name">{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="skill-category">
            <h3>Backend</h3>
            <ul className="skill-list">
              {skills.backend.map((skill, index) => (
                <li key={index} className="skill-item">
                  <span className="skill-name">{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="skill-category">
            <h3>Tools & Platforms</h3>
            <ul className="skill-list">
              {skills.tools.map((skill, index) => (
                <li key={index} className="skill-item">
                  <span className="skill-name">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
