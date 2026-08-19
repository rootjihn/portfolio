import { publications } from '../../data/publications'
import { Section } from '../layout/Section'

export function Publications() {
  return (
    <Section
      id="publications"
      eyebrow="연구"
      title="연구 / 논문"
      description="YOLOv5 기반 딥러닝 성능 개선 연구를 프로젝트와 분리해 연구 성과로 정리했습니다."
    >
      <div className="publication-list">
        {publications.map((publication) => (
          <article className="publication-card" key={publication.id}>
            <div className="publication-header">
              <p className="timeline-period">{publication.year}</p>
              <div className="tag-list">
                {publication.badges.map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
              </div>
            </div>
            <h3>{publication.title}</h3>
            <p className="timeline-subtitle">{publication.englishTitle}</p>
            <p className="publication-meta">
              {publication.authors} · {publication.affiliation}
            </p>
            <p>{publication.summary}</p>
            <p>{publication.result}</p>
            <p className="award-text">{publication.award}</p>
            {publication.links.length > 0 ? (
              <div className="card-actions">
                {publication.links.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  )
}
