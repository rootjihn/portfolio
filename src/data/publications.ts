export type Publication = {
  id: string
  title: string
  venue: string
  period: string
  summary: string
  links: {
    label: string
    url: string
  }[]
}

export const publications: Publication[] = [
  {
    id: 'yolov5-improvement-research',
    title: 'YOLOv5 기반의 딥러닝 성능 개선 연구',
    venue: 'TODO: 학회/저널/기관 정보를 입력하세요.',
    period: 'TODO: 연구 기간 또는 발표 연도를 입력하세요.',
    summary:
      'TODO: 연구 목적, 방법, 결과를 실제 확인 가능한 내용으로 입력하세요.',
    links: [],
  },
]
