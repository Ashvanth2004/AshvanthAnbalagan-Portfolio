import { useEffect, useState } from 'react'
import './App.css'
import './components/Sections.css'
import Header from './components/Header'
import CanvasBackground from './components/CanvasBackground'
import Hero from './components/Hero'
import Projects from './components/Projects'
import EditorialBento from './components/EditorialBento'
import Certificates from './components/Certificates'
import Contact from './components/Contact'

export default function App() {
  const [mousePos, setMousePos] = useState({ x: -300, y: -300 })
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const onMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0
      setScrollProgress(Math.min(100, Math.max(0, pct)))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>
      <div className="noise-overlay" aria-hidden="true" />
      <div className="cursor-glow" style={{ left: mousePos.x, top: mousePos.y }} aria-hidden="true" />
      <CanvasBackground />

      <Header />

      <main className="editorial-main">
        <Hero />
        <Projects />
        <EditorialBento />
        <Certificates />
        <Contact />
      </main>
    </>
  )
}
