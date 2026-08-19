import { awards } from '../../data/awards'
import { Section } from '../layout/Section'

export function Awards() {
  return (
    <Section
      id="awards"
      eyebrow="수상"
      title="수상"
      description="프로젝트와 연구 성과를 공식 증빙 기준에 맞춰 정리했습니다."
    >
      <div className="awards-list">
        {awards.map((award) => (
          <article className="award-card" key={award.id}>
            <p className="timeline-period">{award.date}</p>
            <div className="award-body">
              <h3>{award.title}</h3>
              <p className="timeline-subtitle">{award.organization}</p>
              <p>{award.description}</p>
              <div className="award-meta" aria-label={`${award.title} 세부 정보`}>
                {award.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
