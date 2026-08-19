import { publications } from '../../data/publications'
import { Section } from '../layout/Section'

export function Publications() {
  return (
    <Section
      id="publications"
      eyebrow="Research"
      title="Publications / Research"
      description="YOLOv5 기반 딥러닝 성능 개선 연구는 프로젝트보다 연구 성격으로 분리했습니다."
    >
      <div className="publication-list">
        {publications.map((publication) => (
          <article className="publication-card" key={publication.id}>
            <p className="timeline-period">{publication.period}</p>
            <h3>{publication.title}</h3>
            <p className="timeline-subtitle">{publication.venue}</p>
            <p>{publication.summary}</p>
            <div className="card-actions">
              {publication.links.length > 0 ? (
                publication.links.map((link) => (
                  <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))
              ) : (
                <span>Links TODO</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
