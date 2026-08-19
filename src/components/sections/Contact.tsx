import { profile } from '../../data/profile'
import { Section } from '../layout/Section'

export function Contact() {
  const hasEmail = profile.email.length > 0
  const hasResume = profile.resumeUrl.length > 0

  return (
    <Section
      id="contact"
      eyebrow="연락처"
      title="연락처"
      description={profile.contactMessage}
    >
      <div className="contact-panel">
        <a href={profile.githubUrl} target="_blank" rel="noreferrer">
          GitHub
          <span>{profile.githubUrl}</span>
        </a>
        {hasEmail ? (
          <a href={`mailto:${profile.email}`}>
            이메일
            <span>{profile.email}</span>
          </a>
        ) : null}
        {hasResume ? (
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
            이력서
            <span>PDF</span>
          </a>
        ) : null}
      </div>
    </Section>
  )
}
