import type { Project } from '../../data/projects'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-media" aria-hidden="true">
        {project.image ? (
          <img src={project.image} alt="" />
        ) : (
          <span>{project.title.slice(0, 2).toUpperCase()}</span>
        )}
      </div>
      <div className="project-content">
        <div>
          <p className="project-period">{project.period}</p>
          <h3>{project.title}</h3>
          <p className="project-subtitle">{project.subtitle}</p>
        </div>
        <p>{project.summary}</p>
        <dl className="project-meta">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
        </dl>
        <div className="tag-list" aria-label={`${project.title} tech stack`}>
          {project.techStack.length > 0 ? (
            project.techStack.map((tech) => <span key={tech}>{tech}</span>)
          ) : (
            <span>TODO: Tech Stack</span>
          )}
        </div>
        <ul className="highlight-list">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <div className="card-actions">
          {project.githubUrl ? (
            <a href={project.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
          ) : (
            <span>GitHub TODO</span>
          )}
          {project.demoUrl ? (
            <a href={project.demoUrl} target="_blank" rel="noreferrer">
              Demo
            </a>
          ) : (
            <span>Demo TODO</span>
          )}
        </div>
      </div>
    </article>
  )
}
