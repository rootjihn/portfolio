export type Project = {
  id: string
  title: string
  subtitle: string
  summary: string
  role: string
  period: string
  techStack: string[]
  highlights: string[]
  githubUrl: string
  demoUrl: string
  image: string
}

export const projects: Project[] = [
  {
    id: 'lumi',
    title: 'LUMI',
    subtitle: 'TODO: 프로젝트 한 줄 설명을 입력하세요.',
    summary: 'TODO: 실제 프로젝트 개요를 입력하세요.',
    role: 'TODO: 본인의 실제 역할을 입력하세요.',
    period: 'TODO: 진행 기간을 입력하세요.',
    techStack: [],
    highlights: [
      'TODO: 실제 구현 내용 또는 문제 해결 내용을 입력하세요.',
      'TODO: 정량 성과가 있다면 검증 가능한 내용만 입력하세요.',
    ],
    githubUrl: '',
    demoUrl: '',
    image: '',
  },
  {
    id: 'semiconductor-digital-twin',
    title: 'Semiconductor Digital Twin',
    subtitle: 'TODO: 프로젝트 한 줄 설명을 입력하세요.',
    summary: 'TODO: 실제 프로젝트 개요를 입력하세요.',
    role: 'TODO: 본인의 실제 역할을 입력하세요.',
    period: 'TODO: 진행 기간을 입력하세요.',
    techStack: [],
    highlights: [
      'TODO: 실제 구현 내용 또는 문제 해결 내용을 입력하세요.',
      'TODO: 사용 기술은 확인된 항목만 추가하세요.',
    ],
    githubUrl: '',
    demoUrl: '',
    image: '',
  },
  {
    id: 'llm-modbus-control',
    title: 'LLM-Modbus Control',
    subtitle: 'TODO: 프로젝트 한 줄 설명을 입력하세요.',
    summary: 'TODO: 실제 프로젝트 개요를 입력하세요.',
    role: 'TODO: 본인의 실제 역할을 입력하세요.',
    period: 'TODO: 진행 기간을 입력하세요.',
    techStack: [],
    highlights: [
      'TODO: 실제 구현 내용 또는 문제 해결 내용을 입력하세요.',
      'TODO: 시스템 구성과 검증 결과를 실제 데이터 기반으로 작성하세요.',
    ],
    githubUrl: '',
    demoUrl: '',
    image: '',
  },
]
