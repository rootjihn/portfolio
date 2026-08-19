import { profile } from '../../data/profile'

export function Hero() {
  return (
    <section className="hero-section reveal" id="hero">
      <div className="hero-copy">
        <p className="hero-kicker">Portfolio / Engineering</p>
        <h1>{profile.name}</h1>
        <p className="hero-title">{profile.title}</p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions" aria-label="Primary actions">
          <a className="button button-primary" href="#projects">
            View Projects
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
            Contact
          </a>
        </div>
      </div>
      <div className="hero-panel" aria-hidden="true">
        <div className="signal-grid">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="system-card">
          <span className="status-dot" />
          <p>Embedded</p>
          <strong>Robotics</strong>
          <small>AI Software Developer</small>
        </div>
      </div>
    </section>
  )
}
