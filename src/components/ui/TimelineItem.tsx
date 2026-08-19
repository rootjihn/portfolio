type TimelineItemProps = {
  period: string
  title: string
  subtitle: string
  description: string
  details: string[]
  note?: string
}

export function TimelineItem({
  period,
  title,
  subtitle,
  description,
  details,
  note,
}: TimelineItemProps) {
  return (
    <article className="timeline-item">
      <p className="timeline-period">{period}</p>
      <div>
        <h3>{title}</h3>
        <p className="timeline-subtitle">{subtitle}</p>
        <p>{description}</p>
        {details.length > 0 ? (
          <ul className="highlight-list">
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        ) : null}
        {note ? <p className="timeline-note">{note}</p> : null}
      </div>
    </article>
  )
}
