import { useState } from 'react'
import type { Project } from '../../data/projects'

type ProjectCardProps = {
  project: Project
  onOpenProject: (projectId: string) => void
}

export function ProjectCard({ project, onOpenProject }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = project.image && !imageFailed

  return (
    <article className="project-card">
      <button
        className="project-card-main"
        onClick={() => onOpenProject(project.id)}
        type="button"
      >
        <div className="project-media" aria-hidden="true">
          {showImage ? (
            <img
              src={project.image}
              alt=""
              onError={() => setImageFailed(true)}
            />
          ) : (
            <span>{project.title.slice(0, 2).toUpperCase()}</span>
          )}
        </div>
        <div className="project-content">
          <div>
            <p className="project-period">{project.period}</p>
            {project.awardBadge ? (
              <span className="award-badge">{project.awardBadge}</span>
            ) : null}
            <h3>{project.title}</h3>
            <p className="project-subtitle">{project.subtitle}</p>
          </div>
          <p>{project.summary}</p>
          <dl className="project-meta">
            <div>
              <dt>역할</dt>
              <dd>{project.role}</dd>
            </div>
          </dl>
          <div className="tag-list" aria-label={`${project.title} tech stack`}>
            {project.techStack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <ul className="highlight-list">
            {project.highlights.slice(0, 5).map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      </button>
      <div className="card-actions project-card-actions">
        <button onClick={() => onOpenProject(project.id)} type="button">
          상세 보기
        </button>
        {project.githubUrl ? (
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            GitHub 저장소
          </a>
        ) : null}
        {project.demoUrl ? (
          <a href={project.demoUrl} target="_blank" rel="noreferrer">
            데모
          </a>
        ) : null}
      </div>
    </article>
  )
}
