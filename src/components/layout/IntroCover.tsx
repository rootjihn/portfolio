import type { CSSProperties } from 'react'
import { useEffect, useState } from 'react'
import { TbCamera, TbCode, TbCpu, TbRobot, TbServer, TbTerminal2 } from 'react-icons/tb'

type IntroCoverProps = {
  onComplete: () => void
}

type FloatingItem = {
  label: string
  direction: 'left' | 'right'
  lane: number
  delay: number
  duration: number
  icon?: 'code' | 'cpu' | 'robot' | 'server' | 'terminal' | 'camera'
}

const INTRO_EXIT_DURATION = 600

const iconMap = {
  camera: TbCamera,
  code: TbCode,
  cpu: TbCpu,
  robot: TbRobot,
  server: TbServer,
  terminal: TbTerminal2,
}

const floatingItems: FloatingItem[] = [
  { label: 'ROS2', direction: 'right', lane: 8, delay: -2, duration: 22, icon: 'robot' },
  { label: '문제 해결', direction: 'left', lane: 16, delay: -8, duration: 24, icon: 'code' },
  { label: 'Python', direction: 'right', lane: 24, delay: -12, duration: 20, icon: 'terminal' },
  { label: '시스템 통합', direction: 'left', lane: 32, delay: -4, duration: 26, icon: 'server' },
  { label: 'C++', direction: 'right', lane: 41, delay: -15, duration: 18, icon: 'code' },
  { label: '센서 연동', direction: 'left', lane: 50, delay: -10, duration: 23, icon: 'camera' },
  { label: 'Raspberry Pi', direction: 'right', lane: 59, delay: -6, duration: 27, icon: 'cpu' },
  { label: '로봇 제어', direction: 'left', lane: 68, delay: -17, duration: 21, icon: 'robot' },
  { label: 'RoboDK', direction: 'right', lane: 77, delay: -9, duration: 25, icon: 'robot' },
  { label: '협업', direction: 'left', lane: 86, delay: -3, duration: 19, icon: 'code' },
  { label: 'YOLOv5', direction: 'right', lane: 14, delay: -18, duration: 28, icon: 'camera' },
  { label: '프로젝트 리딩', direction: 'left', lane: 63, delay: -20, duration: 29, icon: 'server' },
  { label: 'Digital Twin', direction: 'right', lane: 36, delay: -22, duration: 31, icon: 'cpu' },
  { label: '관제 시스템', direction: 'left', lane: 74, delay: -14, duration: 26, icon: 'terminal' },
]

function FloatingKeyword({ item }: { item: FloatingItem }) {
  const Icon = item.icon ? iconMap[item.icon] : null

  return (
    <span
      className={`floating-keyword is-${item.direction}`}
      style={
        {
          '--delay': `${item.delay}s`,
          '--duration': `${item.duration}s`,
          '--lane': `${item.lane}%`,
        } as CSSProperties
      }
    >
      {Icon ? <Icon aria-hidden="true" /> : null}
      {item.label}
    </span>
  )
}

export function IntroCover({ onComplete }: IntroCoverProps) {
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const handleEnter = () => {
    if (isClosing) {
      return
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
    setIsClosing(true)
    window.setTimeout(onComplete, INTRO_EXIT_DURATION)
  }

  return (
    <div className={`intro-cover${isClosing ? ' is-closing' : ''}`} role="dialog" aria-modal="true">
      <div className="intro-floating" aria-hidden="true">
        {floatingItems.map((item) => (
          <FloatingKeyword item={item} key={`${item.label}-${item.lane}`} />
        ))}
      </div>

      <div className="intro-content">
        <div className="intro-copy">
          <p className="intro-title">임베디드 · 로보틱스 · AI 소프트웨어 개발자</p>
          <h1>박진원</h1>
          <button className="intro-button" onClick={handleEnter} type="button">
            포트폴리오 보기 ↗
          </button>
        </div>
      </div>
    </div>
  )
}
