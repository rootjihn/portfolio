import { profile } from '../../data/profile'
import { Section } from '../layout/Section'

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="연락처"
      description="지원 서류에 맞춰 이메일, GitHub, 이력서 링크를 실제 정보로 교체하세요."
    >
      <div className="contact-panel">
        <a href={profile.githubUrl} target="_blank" rel="noreferrer">
          GitHub
          <span>{profile.githubUrl}</span>
        </a>
        <div>
          Email
          <span>{profile.email}</span>
        </div>
        <div>
          Resume
          <span>TODO: 이력서 링크 또는 파일 경로</span>
        </div>
      </div>
    </Section>
  )
}
