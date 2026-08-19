import { experiences } from '../../data/experience'
import { Section } from '../layout/Section'
import { TimelineItem } from '../ui/TimelineItem'

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="경험"
      description="확인된 경험을 입력하기 전까지는 TODO 항목으로 유지합니다."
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
          />
        ))}
      </div>
    </Section>
  )
}
