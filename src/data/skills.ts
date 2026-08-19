export type SkillGroup = {
  id: string
  title: string
  description: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'embedded',
    title: 'Embedded',
    description: 'TODO: 실제 사용한 임베디드 기술만 추가하세요.',
    items: [],
  },
  {
    id: 'robotics',
    title: 'Robotics',
    description: 'TODO: 실제 사용한 로보틱스 기술만 추가하세요.',
    items: [],
  },
  {
    id: 'ai-software',
    title: 'AI Software',
    description: 'TODO: 실제 사용한 AI/소프트웨어 기술만 추가하세요.',
    items: [],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'TODO: 실제 사용한 개발 도구만 추가하세요.',
    items: [],
  },
]
