import { projects } from '../data/projects.js';
import ReadSection from './ReadSection.jsx';
import '../styles/projects.css';

function Projects({ theme }) {
  const projectItems = Array.isArray(projects) ? projects : [];

  const projectsText = [
    `Proyectos Destacados
    Casos de estudio, soluciones de software e implementaciones de impacto`,
    ...projectItems.map((project) => {
      const techText = Array.isArray(project.tech) ? project.tech.join(', ') : '';
      const titleText = project.title ? `${project.title}. ` : '';
      const descriptionText = project.description ? project.description : '';
      return `${titleText}${descriptionText}${techText ? `. Tecnologías utilizadas: ${techText}` : ''}`.trim();
    }),
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={`section project-section ${theme || ''}`} aria-labelledby="projects-title">
      <div className="project-container">
        
        {/* Encabezado de la Sección */}
        <div className="projects-header">
          <div>
            <h2 id="projects-title" className="section-title-gradient">Proyectos Destacados</h2>
            <p className="projects-subtitle">
              Casos de estudio, soluciones de software e implementaciones de impacto
            </p>
          </div>
          <div className="projects-speech">
            <ReadSection text={projectsText} ariaLabel="Escuchar la sección de proyectos" />
          </div>
        </div>

        {projectItems.length === 0 ? (
          <p className="no-projects">Actualmente no hay proyectos disponibles para mostrar.</p>
        ) : (
          <div className="projects-grid">
            {projectItems.map((project) => (
              <article className="project-card-item" key={project.title}>
                {project.image && (
                  <div className="project-image-wrapper">
                    <img
                      src={project.image}
                      alt={`Vista previa del proyecto ${project.title}`}
                      className="project-image"
                      loading="lazy"
                    />
                    {project.type && <span className="project-type-badge">{project.type}</span>}
                  </div>
                )}

                <div className="project-content">
                  <h3 className="project-item-title">{project.title}</h3>
                  <p className="project-item-description">{project.description}</p>

                  <div className="project-tech-list">
                    {Array.isArray(project.tech) &&
                      project.tech.map((item) => (
                        <span className="project-tech-badge" key={item}>
                          {item}
                        </span>
                      ))}
                  </div>

                  <div className="project-actions-group">
                    {project.demo && (
                      <a
                        className="btn-project btn-project-primary"
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Ver demostración de ${project.title}`}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        <span>Demo En Vivo</span>
                      </a>
                    )}
                    {project.link && !project.demo && (
                      <a
                        className="btn-project btn-project-primary"
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Ver detalles del proyecto ${project.title}`}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        <span>Ver Proyecto</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        className="btn-project btn-project-secondary"
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Ver código fuente de ${project.title} en GitHub`}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="btn-icon"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.82-.26.82-.58 0-.28-.01-1.03-.02-2.03-3.34.73-4.04-1.6-4.04-1.6-.54-1.4-1.33-1.77-1.33-1.77-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.24 1.83 1.24 1.07 1.82 2.8 1.3 3.48.99.11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.92 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.78.84 1.24 1.91 1.24 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.82 1.1.82 2.22 0 1.6-.01 2.88-.01 3.28 0 .32.22.69.83.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
                        <span>Repositorio</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;