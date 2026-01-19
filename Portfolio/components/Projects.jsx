import React, { useState } from 'react';
import '../styles/Projects.css';
import ProjectCard from './ProjectCard';

function Projects({ isVisible }) {
  const [projects] = useState([
    {
      id: 1,
      title: 'Project One',
      description: 'A modern web application built with React and Node.js. Features real-time updates and responsive design.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      liveLink: '#',
      githubLink: '#',
      image: 'https://via.placeholder.com/400x300?text=Project+1'
    },
    {
      id: 2,
      title: 'Project Two',
      description: 'Mobile-first e-commerce platform with payment integration and inventory management.',
      technologies: ['React Native', 'Firebase', 'Stripe'],
      liveLink: '#',
      githubLink: '#',
      image: 'https://via.placeholder.com/400x300?text=Project+2'
    },
    {
      id: 3,
      title: 'Project Three',
      description: 'Data visualization dashboard with real-time analytics and performance monitoring.',
      technologies: ['Vue.js', 'D3.js', 'Python', 'PostgreSQL'],
      liveLink: '#',
      githubLink: '#',
      image: 'https://via.placeholder.com/400x300?text=Project+3'
    }
  ]);

  if (!isVisible) return null;

  return (
    <section className="projects" id="projects" role="region" aria-label="Projects section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Showcase of my recent work and achievements</p>

        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
