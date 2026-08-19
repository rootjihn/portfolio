export type ProjectImage = {
  src: string
  alt: string
  caption?: string
  fit?: 'cover' | 'contain'
  variant?: 'default' | 'wide'
}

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
  imageAlt: string
  detailImage: string
  imageFolder: string
  awardBadge?: string
  detailPath: string
  detail: {
    architecture: string[]
    roleDetails: string[]
    problemSolving: string[]
    images: ProjectImage[]
  }
}

export const projects: Project[] = [
  {
    id: 'lumi',
    title: 'LUMI',
    subtitle: '저시력자를 위한 AI 기반 실내 안전 동행 로봇',
    summary:
      '저시력 사용자의 실내 이동을 지원하기 위해 ROS2 기반 이동 로봇과 센서, 위치 인식 및 주행 기능을 통합한 프로젝트입니다.',
    role: 'Team Leader / ROS',
    period: '2026.07.06 – 2026.08.14',
    techStack: ['C++', 'Python', 'ROS2', 'Nav2', 'SLAM', 'YDLIDAR', 'BLE Beacon'],
    highlights: [
      'SSAFY 15기 공통프로젝트 광주 2반 1위',
      '공통프로젝트 우수상 수상',
      '팀장으로 프로젝트 일정 및 역할 관리',
      'ROS2 기반 핵심 기능 개발 및 시스템 통합',
      'SLAM 및 Nav2 기반 실내 지도·주행 환경 구성',
      'LiDAR, BLE Beacon, 모터 제어 등 로봇 기능 연동',
    ],
    githubUrl: 'https://github.com/rootjihn/LUMI',
    demoUrl: '',
    image: '/images/projects/lumi/cover.jpg',
    imageAlt: 'LUMI 프로젝트 대표 이미지',
    detailImage: '/images/projects/lumi/lumi-robot.jpg',
    imageFolder: '/images/projects/lumi/',
    awardBadge: 'SSAFY 공통프로젝트 우수상',
    detailPath: '/projects/lumi',
    detail: {
      architecture: [],
      roleDetails: [],
      problemSolving: [],
      images: [
        {
          src: '/images/projects/lumi/system-architecture.png',
          alt: 'LUMI 시스템 아키텍처',
          caption: 'LUMI 시스템 아키텍처',
          fit: 'contain',
        },
        {
          src: '/images/projects/lumi/web-monitoring.png',
          alt: '전 과정 관리자 웹 관제',
          caption: '전 과정 관리자 웹 관제',
          fit: 'contain',
        },
        {
          src: '/images/projects/lumi/hardware-lower.png',
          alt: 'LUMI 1층 하부 하드웨어 구성',
          caption: 'LUMI 1층 하부 하드웨어 구성',
          fit: 'contain',
        },
        {
          src: '/images/projects/lumi/hardware-upper.png',
          alt: 'LUMI 2층 상부 하드웨어 구성',
          caption: 'LUMI 2층 상부 하드웨어 구성',
          fit: 'contain',
        },
        {
          src: '/images/projects/lumi/lumi-presentation.png',
          alt: 'SSAFY 15기 공통프로젝트 발표회',
          caption: 'SSAFY 15기 공통프로젝트 발표회',
          fit: 'contain',
          variant: 'wide',
        },
      ],
    },
  },
  {
    id: 'semiconductor-digital-twin',
    title: 'Semiconductor Digital Twin',
    subtitle: '반도체 후공정 디지털 트윈 통합 관제 시스템',
    summary:
      'Dobot Magician, TurtleBot3 Waffle Pi, Raspberry Pi 기반 컨베이어, Intel RealSense와 RoboDK를 연동하여 반도체 후공정의 물류 이송, 로봇 작업, 공정 시뮬레이션과 상태 관제를 구현한 프로젝트입니다.',
    role: 'Team Leader / RoboDK Digital Twin / Waffle Pi',
    period: '2026',
    techStack: [
      'Python',
      'ROS2',
      'RoboDK',
      'TurtleBot3 Waffle Pi',
      'Dobot Magician',
      'Raspberry Pi',
      'Intel RealSense',
      'YOLOv5',
      'Modbus',
      'WebSocket',
      'Vue.js',
    ],
    highlights: [
      '팀장으로 프로젝트 일정 및 역할 분담 관리',
      'RoboDK 기반 반도체 후공정 디지털 트윈 설계 및 구현',
      '웨이퍼 이송, DIE 생성, 트레이 적재 및 후속 공정 시나리오 구현',
      'TurtleBot3 Waffle Pi 기반 SLAM 및 자율주행 물류 이송 구현',
      '실제 장비와 디지털 트윈 및 관제 시스템을 하나의 공정 흐름으로 구성',
    ],
    githubUrl: 'https://github.com/rootjihn/semiconductor-digital-twin',
    demoUrl: '',
    image: '/images/projects/semiconductor/cover.png',
    imageAlt: 'Semiconductor Digital Twin 프로젝트 대표 이미지',
    detailImage: '/images/projects/semiconductor/dashboard-overview.png',
    imageFolder: '/images/projects/semiconductor/',
    detailPath: '/projects/semiconductor-digital-twin',
    detail: {
      architecture: [],
      roleDetails: [],
      problemSolving: [],
      images: [
        {
          src: '/images/projects/semiconductor/dashboard-overview.png',
          alt: '반도체 후공정 통합 관제 대시보드',
          caption: '반도체 후공정 통합 관제 대시보드',
        },
        {
          src: '/images/projects/semiconductor/dobot-digital-twin.png',
          alt: 'Dobot Magician 디지털 트윈',
          caption: 'Dobot Magician 디지털 트윈',
        },
        {
          src: '/images/projects/semiconductor/robodk-delta-process.png',
          alt: 'RoboDK 기반 공정 시뮬레이션',
          caption: 'RoboDK 기반 공정 시뮬레이션',
        },
        {
          src: '/images/projects/semiconductor/robodk-process-line.png',
          alt: 'RoboDK 기반 반도체 후공정 공정 구성',
          caption: 'RoboDK 기반 반도체 후공정 공정 구성',
        },
        {
          src: '/images/projects/semiconductor/vision-wafer-detection.png',
          alt: 'RealSense · YOLOv5 기반 Wafer 인식',
          caption: 'RealSense · YOLOv5 기반 Wafer 인식',
        },
        {
          src: '/images/projects/semiconductor/waffle-pi-autonomous-driving.png',
          alt: 'TurtleBot3 Waffle Pi 자율주행 물류 이송',
          caption: 'TurtleBot3 Waffle Pi 자율주행 물류 이송',
        },
        {
          src: '/images/projects/semiconductor/waffle-pi-slam-map.png',
          alt: 'Waffle Pi SLAM 기반 맵 생성',
          caption: 'Waffle Pi SLAM 기반 맵 생성',
        },
      ],
    },
  },
]
