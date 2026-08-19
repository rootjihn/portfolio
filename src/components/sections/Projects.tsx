import { projects } from '../../data/projects'
import { Section } from '../layout/Section'
import { ProjectCard } from '../ui/ProjectCard'

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="프로젝트"
      description="세부 내용은 추후 실제 데이터로 교체할 수 있도록 placeholder 중심으로 구성했습니다."
    >
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  )
}
