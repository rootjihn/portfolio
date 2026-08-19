import { Section } from '../layout/Section'

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="실제 이력을 담기 위한 소개 영역"
      description="현재는 구조 설계 단계이므로 검증되지 않은 자기소개를 작성하지 않았습니다."
    >
      <div className="text-panel">
        <p>
          TODO: 본인의 전공, 관심 분야, 지원 직무와 연결되는 실제 경험을
          작성하세요.
        </p>
        <p>
          TODO: Embedded / Robotics / AI Software Developer 방향성과 맞는
          문제 해결 경험을 실제 사례 기반으로 정리하세요.
        </p>
      </div>
    </Section>
  )
}
