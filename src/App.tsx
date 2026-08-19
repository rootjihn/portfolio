import { useEffect, useMemo, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { IntroCover } from './components/layout/IntroCover'
import { ProjectDetailPage } from './components/pages/ProjectDetailPage'
import { About } from './components/sections/About'
import { Awards } from './components/sections/Awards'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Publications } from './components/sections/Publications'
import { Skills } from './components/sections/Skills'
import { projects } from './data/projects'
import './App.css'

function getCurrentPath() {
  return window.location.pathname
}

function getProjectIdFromPath(path: string) {
  const match = path.match(/^\/projects\/([^/]+)$/)

  return match?.[1] ?? null
}

function App() {
  const [path, setPath] = useState(getCurrentPath)
  const [showIntro, setShowIntro] = useState(() => getCurrentPath() === '/')

  const project = useMemo(() => {
    const projectId = getProjectIdFromPath(path)

    return projects.find((item) => item.id === projectId) ?? null
  }, [path])

  const isUnknownProjectPath = Boolean(getProjectIdFromPath(path) && !project)

  useEffect(() => {
    if (project) {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [project])

  useEffect(() => {
    const handlePopState = () => {
      setPath(getCurrentPath())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const openProject = (projectId: string) => {
    const targetProject = projects.find((item) => item.id === projectId)

    if (!targetProject) {
      return
    }

    window.history.pushState({}, '', targetProject.detailPath)
    setPath(targetProject.detailPath)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const backToProjects = () => {
    window.history.pushState({}, '', '/')
    setPath('/')

    window.setTimeout(() => {
      document.getElementById('projects')?.scrollIntoView({ block: 'start' })
    }, 0)
  }

  const backToHome = () => {
    window.history.replaceState({}, '', '/')
    setPath('/')
  }

  if (project) {
    return (
      <div className="app-shell">
        <ProjectDetailPage
          onBackToProjects={backToProjects}
          project={project}
        />
        <Footer />
      </div>
    )
  }

  if (isUnknownProjectPath) {
    return (
      <div className="app-shell">
        <main className="route-fallback">
          <p className="project-period">프로젝트를 찾을 수 없습니다</p>
          <h1>잘못된 프로젝트 주소입니다.</h1>
          <p>프로젝트 목록으로 돌아가 다시 선택해주세요.</p>
          <button className="button button-primary" onClick={backToHome} type="button">
            프로젝트 목록으로 돌아가기
          </button>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <>
      {showIntro ? <IntroCover onComplete={() => setShowIntro(false)} /> : null}
      <div className="app-shell">
        <Header />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects onOpenProject={openProject} />
          <Experience />
          <Awards />
          <Publications />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default App
