export type Award = {
  id: string
  title: string
  organization: string
  issuer: string
  date: string
  tags: string[]
  description: string
}

export const awards: Award[] = [
  {
    id: 'ssafy-common-project-excellence',
    title: '공통프로젝트 우수상',
    organization: 'Samsung Software AI Academy (SSAFY)',
    issuer: '삼성전자 주식회사',
    date: '2026.08.14',
    tags: ['AIoT Track', 'LUMI', '삼성전자 주식회사'],
    description:
      '2학기 공통프로젝트 광주 2반 1위로 선정되어 SSAFY 공통 프로젝트 우수팀에게 수여되는 공통프로젝트 우수상을 수상했습니다.',
  },
  {
    id: 'kics-undergraduate-paper-encouragement',
    title: '학술대회 학부 우수논문 · 장려상',
    organization: '한국통신학회',
    issuer: '한국통신학회',
    date: '2022.11.17',
    tags: ['Undergraduate Research', 'YOLOv5', '한국통신학회'],
    description:
      'YOLOv5 기반의 딥러닝 성능 개선 연구로 학술대회 학부 우수논문 장려상을 수상했습니다.',
  },
]
