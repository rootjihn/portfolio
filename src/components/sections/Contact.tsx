import { FiMail, FiPhone } from 'react-icons/fi'
import { SiGithub } from 'react-icons/si'
import { profile } from '../../data/profile'
import { Section } from '../layout/Section'

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="연락처"
      title="연락처"
      description={profile.contactMessage}
    >
      <div className="contact-panel">
        <a href={`mailto:${profile.email}`}>
          <FiMail aria-hidden="true" />
          <span className="contact-label">Email</span>
          <span>{profile.email}</span>
        </a>
        <a href={profile.phoneHref}>
          <FiPhone aria-hidden="true" />
          <span className="contact-label">Phone</span>
          <span>{profile.phone}</span>
        </a>
        <a href={profile.githubUrl} target="_blank" rel="noreferrer">
          <SiGithub aria-hidden="true" />
          <span className="contact-label">GitHub</span>
          <span>github.com/rootjihn</span>
        </a>
      </div>
    </Section>
  )
}
