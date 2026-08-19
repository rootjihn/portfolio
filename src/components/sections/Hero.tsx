import { useState } from 'react'
import { profile } from '../../data/profile'

export function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section className="hero-section reveal" id="hero">
      <div className="hero-copy">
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
      <div className="hero-panel hero-profile-panel" aria-label="프로필 사진">
        {!photoFailed ? (
          <figure className="hero-portrait">
            <img
              src="/images/profile/profile-photo.jpg"
              alt="박진원 증명사진"
              onError={() => setPhotoFailed(true)}
            />
          </figure>
        ) : (
          <div className="hero-portrait-fallback" aria-label="프로필 사진 대체 영역">
            <span>{profile.name}</span>
          </div>
        )}
      </div>
    </section>
  )
}
