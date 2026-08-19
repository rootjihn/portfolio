type TimelineItemProps = {
  period: string
  title: string
  subtitle: string
  description: string
  details: string[]
}

export function TimelineItem({
  period,
  title,
  subtitle,
  description,
  details,
}: TimelineItemProps) {
  return (
    <article className="timeline-item">
      <p className="timeline-period">{period}</p>
      <div>
        <h3>{title}</h3>
        <p className="timeline-subtitle">{subtitle}</p>
        <p>{description}</p>
        <ul className="highlight-list">
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </div>
    </article>
  )
}
