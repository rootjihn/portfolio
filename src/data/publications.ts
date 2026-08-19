export type Publication = {
  id: string
  title: string
  englishTitle: string
  authors: string
  affiliation: string
  year: string
  summary: string
  result: string
  award: string
  badges: string[]
  links: {
    label: string
    url: string
  }[]
}

export const publications: Publication[] = [
  {
    id: 'yolov5-improvement-research',
    title: 'YOLOv5 기반의 딥러닝 성능 개선 연구',
    englishTitle: 'A Study on Deep Learning Performance Improvement Based on YOLOv5',
    authors: '박진원, 김영진',
    affiliation: 'Ajou University',
    year: '2022',
    summary:
      'YOLOv5 구조를 분석하고 depth_multiple과 width_multiple 조정을 통해 모델 구조를 경량화하여 객체 탐지의 추론 성능을 개선한 연구입니다.',
    result:
      'YOLOv5n 대비 inference time을 약 13% 개선했으며, mAP가 약 3.4% 감소하는 속도와 정확도 간 trade-off를 분석했습니다.',
    award: '한국통신학회 장려상 · 2022.11.17',
    badges: ['13% Faster Inference', 'YOLOv5', '수상'],
    links: [],
  },
]
