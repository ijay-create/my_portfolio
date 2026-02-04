import React from 'react';

const ProjectCard = ({ project, onOpen }) => (
  <article className="card" aria-labelledby={project.id}>
    <h3 id={project.id}>{project.title}</h3>
    <p className="kv">{project.description}</p>
    <div style={{display:'flex',gap:8,marginTop:12}}>
      <a className="btn" href={project.live} target="_blank" rel="noreferrer">Live</a>
      <a className="btn secondary" href={project.github} target="_blank" rel="noreferrer">Code</a>
      <button className="btn secondary" onClick={() => onOpen(project)}>Details</button>
    </div>
  </article>
);

export default ProjectCard;