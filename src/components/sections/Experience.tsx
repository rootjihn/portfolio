import { experiences } from '../../data/experience'
import { Section } from '../layout/Section'
import { TimelineItem } from '../ui/TimelineItem'

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="경험"
      title="경험"
      description="교육, 군 복무, 학력 이력을 실제 제공 데이터 기반으로 정리했습니다."
    >
      <div className="timeline">
        {experiences.map((experience) => (
          <TimelineItem
            key={experience.id}
            period={experience.period}
            title={experience.organization}
            subtitle={experience.role}
            description={experience.description}
            details={experience.details}
            note={experience.note}
          />
        ))}
      </div>
    </Section>
  )
}
