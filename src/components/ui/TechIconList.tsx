import { createElement } from 'react'
import { getSkillIcon } from '../../utils/skillIcons'

type TechIconListProps = {
  items: string[]
  label: string
}

export function TechIconList({ items, label }: TechIconListProps) {
  if (items.length === 0) {
    return null
  }

  return (
    <div className="tech-icon-list" aria-label={label}>
      {items.map((name) => {
        const Icon = getSkillIcon(name)

        return (
          <span className="tech-chip" key={name}>
            {Icon ? createElement(Icon, { 'aria-hidden': true }) : null}
            {name}
          </span>
        )
      })}
    </div>
  )
}
