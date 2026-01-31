import React, { useContext, useState } from 'react';
import './Projects.css';
import { LanguageContext } from '../context/LanguageContext';
import projectsData from '../data/projects.json';

const Projects = () => {
  const { t } = useContext(LanguageContext);
  
  const [category, setCategory] = useState('all');

  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['all', 'Frontend', 'Backend', 'Desktop'];

  const filteredProjects = projectsData.filter(project => 
    category === 'all' ? true : project.category === category
  );

  return (
    <div className="projects-container">
      <h1 style={{ textAlign: 'center' }}>{t('projectsPage.title')}</h1>

      <div className="filter-container">
        {categories.map(cat => (
          <button 
            key={cat}
           
            className={`filter-btn ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat === 'all' ? t('projectsPage.filterAll') : cat}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map(project => (
          <div 
            key={project.id} 
            className="project-card"
            
            onClick={() => setSelectedProject(project)}
          >
            <img src={project.image} alt={project.title} className="project-image" />
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description.substring(0, 50)}...</p> 
              <div className="tech-tags">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            
            <button className="close-btn" onClick={() => setSelectedProject(null)}>
              X
            </button>
            
            <img 
              src={selectedProject.image} 
              alt={selectedProject.title} 
              style={{ width: '100%', borderRadius: '8px', maxHeight: '300px', objectFit: 'cover' }}
            />
            
            <h2>{selectedProject.title}</h2>
            <p>{selectedProject.description}</p>
            
            <div className="tech-tags" style={{justifyContent: 'center', margin: '20px 0'}}>
                {selectedProject.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag" style={{background: 'var(--primary-color)', color: 'white'}}>{tech}</span>
                ))}
            </div>

            <div className="modal-links">
              {selectedProject.githubUrl && (
                <a href={selectedProject.githubUrl} target="_blank" className="modal-link">
                  {t('projectsPage.viewCode')}
                </a>
              )}
              {selectedProject.demoUrl && (
                <a href={selectedProject.demoUrl} target="_blank" className="modal-link">
                  {t('projectsPage.liveDemo')}
                </a>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;