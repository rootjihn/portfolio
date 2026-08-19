export type SkillGroup = {
  id: string
  title: string
  description: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages-core',
    title: 'Languages / Core',
    description: '개발의 기반이 되는 언어와 핵심 기술입니다.',
    items: ['C', 'C++', 'Python', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'embedded-robotics',
    title: 'Embedded / Robotics',
    description: '하드웨어와 로봇 시스템을 연결하는 개발 경험입니다.',
    items: [
      'Linux',
      'ROS2',
      'Raspberry Pi',
      'ESP32',
      'STM32',
      'TurtleBot3 Waffle Pi',
      'Dobot Magician',
      'SLAM',
      'RoboDK',
    ],
  },
  {
    id: 'communication',
    title: 'Communication',
    description: '장치 간 데이터 흐름과 제어를 위한 통신 기술입니다.',
    items: ['UART Serial', 'Modbus', 'WebSocket'],
  },
  {
    id: 'ai-computer-vision',
    title: 'AI / Computer Vision',
    description: '인식 결과를 시스템 동작으로 연결하기 위한 기술입니다.',
    items: [
      'YOLOv5',
      'YOLOv8',
      'OpenCV',
      'NumPy',
      'Intel RealSense',
      'Ollama',
      'LLM Control',
    ],
  },
  {
    id: 'web-system',
    title: 'Web / System',
    description: '관제 화면과 시스템 연동을 위한 웹 및 개발 도구입니다.',
    items: [
      'HTML',
      'CSS',
      'Vue.js',
      'Vite',
      'Node.js',
      'Express',
      'Socket.IO',
      'Chart.js',
      'Git / GitHub',
    ],
  },
]
