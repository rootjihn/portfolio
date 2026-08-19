import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
}

export function Section({
  id,
  title,
  children,
}: SectionProps) {
  return (
    <section className="section reveal" id={id}>
      <div className="section-heading">
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}
