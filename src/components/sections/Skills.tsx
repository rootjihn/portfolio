import { skillGroups } from '../../data/skills'
import { Section } from '../layout/Section'

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="기술 스택"
      description="기술 목록은 src/data/skills.ts에서 실제 사용 경험이 확인된 항목만 추가하도록 구성했습니다."
    >
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.id}>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <div className="tag-list">
              {group.items.length > 0 ? (
                group.items.map((item) => <span key={item}>{item}</span>)
              ) : (
                <span>TODO: Add skills</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
