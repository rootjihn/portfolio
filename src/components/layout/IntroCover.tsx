import { useEffect, useState } from 'react'

type IntroCoverProps = {
  onComplete: () => void
}

const INTRO_EXIT_DURATION = 600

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
      <div className="intro-content">
        <p className="intro-kicker">포트폴리오 / 2026</p>
        <h1>박진원</h1>
        <p className="intro-title">임베디드 · 로보틱스 · AI 소프트웨어 개발자</p>
        <button className="intro-button" onClick={handleEnter} type="button">
          포트폴리오 보기 ↗
        </button>
      </div>
    </div>
  )
}
