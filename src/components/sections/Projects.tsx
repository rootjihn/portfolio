import { projects } from '../../data/projects'
import { Section } from '../layout/Section'
import { ProjectCard } from '../ui/ProjectCard'

type ProjectsProps = {
  onOpenProject: (projectId: string) => void
}

export function Projects({ onOpenProject }: ProjectsProps) {
  return (
    <Section
      id="projects"
      eyebrow="프로젝트"
      title="프로젝트"
      description="ROS2와 Digital Twin을 중심으로 실제 하드웨어와 소프트웨어를 연결한 프로젝트를 정리했습니다."
    >
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            onOpenProject={onOpenProject}
            project={project}
          />
        ))}
      </div>
    </Section>
  )
}
