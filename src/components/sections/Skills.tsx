import { createElement } from 'react'
import { skillGroups } from '../../data/skills'
import { getSkillIcon } from '../../utils/skillIcons'
import { Section } from '../layout/Section'

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="기술"
      title="기술 스택"
    >
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.id}>
            <h3>{group.title}</h3>
            <div className="skill-chip-list">
              {group.items.map((item) => {
                const Icon = getSkillIcon(item)

                return (
                  <span className="skill-chip" key={item}>
                    {Icon ? createElement(Icon, { 'aria-hidden': true }) : null}
                    {item}
                  </span>
                )
              })}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
