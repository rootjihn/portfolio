import type { IconType } from 'react-icons'
import {
  SiC,
  SiChartdotjs,
  SiCplusplus,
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
  SiSocketdotio,
  SiTypescript,
  SiVite,
  SiVuedotjs,
} from 'react-icons/si'

export const skillIcons: Record<string, IconType> = {
  C: SiC,
  'C++': SiCplusplus,
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  Linux: SiLinux,
  'Raspberry Pi': SiRaspberrypi,
  ESP32: SiEspressif,
  OpenCV: SiOpencv,
  NumPy: SiNumpy,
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

export function getSkillIcon(name: string) {
  return skillIcons[name] ?? null
}
