import React from 'react';
import '../styles/ProjectCard.css';

function ProjectCard({ project }) {
  return (
    <article className="project-card" role="article">
      <div className="project-image">
        <img 
          src={project.image} 
          alt={project.title}
          loading="lazy"
        />
      </div>

      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <div className="project-technologies">
          {project.technologies.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>

        <div className="project-links">
          <a 
            href={project.liveLink}
            className="project-link"
            aria-label={`View ${project.title} live`}
          >
            Live Demo
          </a>
          <a 
            href={project.githubLink}
            className="project-link"
            aria-label={`View ${project.title} source code`}
          >
            Source Code
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
