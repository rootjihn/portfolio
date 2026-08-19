import type { IconType } from 'react-icons'
import {
  SiC,
  SiChartdotjs,
  SiCss,
  SiEspressif,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPython,
  SiRaspberrypi,
  SiRos,
  SiSocketdotio,
  SiStmicroelectronics,
  SiTypescript,
  SiVite,
  SiVuedotjs,
  SiSocket,
} from 'react-icons/si'
import {
  TbBrain,
  TbCode,
  TbCpu,
  TbHexagonLetterY,
  TbRobot,
  TbRoute,
} from 'react-icons/tb'
import { skillGroups } from '../../data/skills'
import { Section } from '../layout/Section'

const skillIcons: Record<string, IconType> = {
  C: SiC,
  'C++': TbCpu,
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Linux: SiLinux,
  ROS2: SiRos,
  'Raspberry Pi': SiRaspberrypi,
  ESP32: SiEspressif,
  STM32: SiStmicroelectronics,
  'TurtleBot3 Waffle Pi': TbRobot,
  'Dobot Magician': TbRobot,
  SLAM: TbRoute,
  RoboDK: TbRobot,
  'UART Serial': TbCpu,
  Modbus: TbCpu,
  WebSocket: SiSocket,
  YOLOv5: TbHexagonLetterY,
  YOLOv8: TbHexagonLetterY,
  OpenCV: SiOpencv,
  NumPy: SiNumpy,
  'Intel RealSense': TbRobot,
  Ollama: TbBrain,
  'LLM Control': TbBrain,
  HTML: SiHtml5,
  CSS: SiCss,
  'Vue.js': SiVuedotjs,
  Vite: SiVite,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  'Socket.IO': SiSocketdotio,
  'Chart.js': SiChartdotjs,
  'Git / GitHub': SiGit,
}

function SkillIcon({ name }: { name: string }) {
  const Icon = skillIcons[name] ?? TbCode

  return <Icon aria-hidden="true" />
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="기술"
      title="기술 스택"
      description="숙련도를 임의 수치로 표현하지 않고, 실제 사용 기술을 아이콘과 이름 중심으로 정리했습니다."
    >
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.id}>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <div className="skill-chip-list">
              {group.items.map((item) => (
                <span className="skill-chip" key={item}>
                  <SkillIcon name={item} />
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
