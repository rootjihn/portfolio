import { Section } from '../layout/Section'

const interests = [
  'Embedded Software',
  'Robotics',
  'Digital Twin',
  'Computer Vision',
  'AI Control System',
]

export function About() {
  return (
    <Section
      id="about"
      eyebrow="소개"
      title="소개"
      description="임베디드·로봇 소프트웨어와 AI 기반 제어 시스템을 중심으로 성장하고 있습니다."
    >
      <div className="text-panel">
        <p>
          임베디드·로봇 소프트웨어와 AI 기반 제어 시스템에 관심을 가지고 개발
          역량을 쌓고 있습니다.
        </p>
        <p>
          C/C++, Python, Linux, ROS2 기반의 개발 경험을 바탕으로 실제
          하드웨어와 소프트웨어가 연결되는 시스템을 구현해 왔습니다.
        </p>
        <p>
          단순히 AI 모델을 실행하는 것에 그치지 않고, AI 인식 결과를 로봇
          제어, 임베디드 통신, 디지털 트윈, 웹 기반 관제 시스템으로 연결하는
          과정에 관심이 있습니다.
        </p>
        <div className="tag-list about-tags" aria-label="관심 분야">
          {interests.map((interest) => (
            <span key={interest}>{interest}</span>
          ))}
        </div>
      </div>
    </Section>
  )
}
