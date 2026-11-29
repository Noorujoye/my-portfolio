import { projects } from '../data/portfolio'

export default function Projects() {
  const items = Array.isArray(projects) ? projects.filter(Boolean) : []
  const itemColumnClass = items.length === 1 ? 'col-12' : items.length === 2 ? 'col-lg-6 col-md-6' : 'col-lg-4 col-md-6'

  if (!items.length) return null

  return (
    <section id="projects" className="portfolio section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Projects</h2>
        <p>A few projects I have worked on.</p>
      </div>

      <div className="container">
        <div className="row gy-4">
          {items.map((project, index) => (
            <div
              className={itemColumnClass}
              data-aos="fade-up"
              data-aos-delay={Math.min((index % 3) * 100, 200)}
              key={project.title || index}
            >
              <div className="project-card h-100 d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start gap-3 mb-3">
                  <i className="bi bi-folder2-open project-card-icon" aria-hidden="true" />
                  <div className="d-flex gap-3 project-card-links">
                    {project.github && (
                      <a
                        href={project.github}
                        title={`${project.title || 'Project'} on GitHub`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title || 'Project'} on GitHub`}
                      >
                        <i className="bi bi-github" aria-hidden="true" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        title={`${project.title || 'Project'} live demo`}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title || 'Project'} live demo`}
                      >
                        <i className="bi bi-box-arrow-up-right" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {project.title && <h4 className="project-card-title">{project.title}</h4>}
                {project.role && <p className="project-card-role">{project.role}</p>}
                {project.description && <p className="project-card-desc flex-grow-1">{project.description}</p>}

                {Array.isArray(project.tech) && project.tech.length > 0 && (
                  <div className="project-card-tech d-flex flex-wrap gap-2 mt-3">
                    {project.tech.map((tech, techIndex) => (
                      <span key={`${tech}-${techIndex}`} className="project-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {project.live && (
                  <div className="mt-3 pt-2">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="project-live-link"
                    >
                      <span>{project.live.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
                      <i className="bi bi-arrow-up-right" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
