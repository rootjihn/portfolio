import { profile } from '../../data/profile'
import { projects } from '../../data/projects'

export function Hero() {
  const featuredProjects = projects.slice(0, 2)

  return (
    <section className="hero-section reveal" id="hero">
      <div className="hero-copy">
        <p className="hero-kicker">포트폴리오 / 2026</p>
        <h1>{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions" aria-label="Primary actions">
          <a className="button button-primary" href="#projects">
            프로젝트 보기
          </a>
          <a
            className="button button-secondary"
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a className="button button-ghost" href="#contact">
            연락처
          </a>
        </div>
      </div>
      <div className="hero-panel" aria-label="주요 프로젝트">
        <p className="hero-panel-label">주요 프로젝트</p>
        <div className="hero-project-list">
          {featuredProjects.map((project, index) => (
            <a className="hero-project-item" href="#projects" key={project.id}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{project.title}</strong>
                <p>{project.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
