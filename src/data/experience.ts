export type ExperienceItem = {
  id: string
  organization: string
  role: string
  period: string
  description: string
  details: string[]
  note?: string
}

export const experiences: ExperienceItem[] = [
  {
    id: 'ssafy',
    organization: 'Samsung Software AI Academy (SSAFY)',
    role: '15th · Embedded Robotics',
    period: '2026 – Present',
    description:
      'Embedded Robotics 과정에서 C/C++, Python, Linux, ROS2 기반 소프트웨어 및 로봇 시스템 개발 역량을 강화하고 있습니다.',
    details: [
      'C/C++ 기반 알고리즘 문제 해결',
      'Linux 및 ROS2 기반 로봇 시스템 개발',
      '임베디드 장치와 센서·통신 연동',
      '팀 프로젝트 기반 시스템 설계 및 구현',
    ],
  },
  {
    id: 'rok-army',
    organization: '제7기동군단 직할 정보통신대대',
    role: '통신소대장 / 육군 중위',
    period: '2023.03 – 2025.06',
    description:
      '통신소대장으로 복무하며 부대 통신망 운용 및 통신 지원 임무를 수행했습니다.',
    details: [
      '유·무선 통신장비 운용 상태 점검 및 통신망 운영',
      '훈련 및 작전 상황에서 통신 지원 계획 수립',
      '통신 장애 발생 시 원인 파악 및 복구 조치',
      '소대 병력, 장비, 교육훈련 및 보안 관리',
      'TICN 차량 기반 이동형 통신노드 운용 및 통신 품질 검증',
    ],
    note: 'TICN 실증 수행기간: 2024.07 – 2024.08',
  },
  {
    id: 'ajou-university',
    organization: 'Ajou University',
    role: 'B.S. in Electronic Engineering / 전자공학과',
    period: '2019.03 – 2023.02',
    description: 'GPA 3.73 / 4.5',
    details: [],
  },
]
