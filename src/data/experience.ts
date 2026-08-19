export type ExperienceItem = {
  id: string
  organization: string
  role: string
  period: string
  description: string
  details: string[]
}

export const experiences: ExperienceItem[] = [
  {
    id: 'experience-placeholder',
    organization: 'TODO: 회사/기관/팀 이름',
    role: 'TODO: 역할',
    period: 'TODO: 기간',
    description: 'TODO: 실제 경험 요약을 입력하세요.',
    details: [
      'TODO: 확인 가능한 담당 업무를 입력하세요.',
      'TODO: 임의의 성과나 수치를 추가하지 마세요.',
    ],
  },
]
