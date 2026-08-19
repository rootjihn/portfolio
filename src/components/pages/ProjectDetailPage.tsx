import { useState } from 'react'
import type { Project } from '../../data/projects'

type ProjectDetailPageProps = {
  project: Project
  onBackToProjects: () => void
}

function DetailListSection({
  title,
  items,
}: {
  title: string
  items: string[]
}) {
  if (items.length === 0) {
    return null
  }

  return (
    <section className="project-detail-section">
      <h2>{title}</h2>
      <ul className="highlight-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export function ProjectDetailPage({
  project,
  onBackToProjects,
}: ProjectDetailPageProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = project.image && !imageFailed
  const hasMedia = project.detail.media.length > 0

  return (
    <main className="project-detail-page">
      <button className="back-link" onClick={onBackToProjects} type="button">
        ← 프로젝트로 돌아가기
      </button>

      <section className="project-detail-hero reveal">
        <div className="project-detail-copy">
          <p className="project-period">{project.period}</p>
          <h1>{project.title}</h1>
          <p className="project-detail-subtitle">{project.subtitle}</p>
          <p>{project.summary}</p>
          <dl className="project-detail-meta">
            <div>
              <dt>역할</dt>
              <dd>{project.role}</dd>
            </div>
            {project.awardBadge ? (
              <div>
                <dt>성과</dt>
                <dd>{project.awardBadge}</dd>
              </div>
            ) : null}
          </dl>
          {project.awardBadge ? (
            <span className="award-badge">{project.awardBadge}</span>
          ) : null}
        </div>
        <div className="project-detail-media" aria-hidden="true">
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
      </section>

      <section className="project-detail-section">
        <h2>기술 스택</h2>
        <div className="tag-list">
          {project.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </section>

      <section className="project-detail-section">
        <h2>핵심 내용</h2>
        <ul className="highlight-list">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </section>

      <div className="project-detail-grid">
        <DetailListSection
          items={project.detail.architecture}
          title="아키텍처"
        />
        <DetailListSection
          items={project.detail.roleDetails}
          title="담당 역할 상세"
        />
        <DetailListSection
          items={project.detail.problemSolving}
          title="문제 해결 과정"
        />
      </div>

      {hasMedia ? (
        <section className="project-detail-section">
          <h2>사진 / 영상</h2>
          <div className="detail-media-grid">
            {project.detail.media.map((media) => (
              <figure className="detail-media-item" key={media.src}>
                <img src={media.src} alt={media.alt} />
                {media.caption ? <figcaption>{media.caption}</figcaption> : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  )
}
