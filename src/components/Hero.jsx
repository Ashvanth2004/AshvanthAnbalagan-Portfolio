import { useEffect, useRef, useState } from 'react'
import photoSrc from '../profilepic/imageformyprofile-removebg-preview.png'

function AnimatedNumber({ target, suffix = '+', duration = 1400 }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    let startTime = null
    let frameId = null

    function tick(now) {
      if (!startTime) startTime = now
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    const timer = setTimeout(() => {
      frameId = requestAnimationFrame(tick)
    }, 350)

    return () => {
      clearTimeout(timer)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [target, duration])

  return (
    <>
      {value}
      {suffix}
    </>
  )
}

const portfolioLetters = 'PORTFOLIO'.split('')

export default function Hero() {
  const heroRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    function onScroll() {
      setScrollY(Math.min(window.scrollY, 600))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleMouseMove(e) {
    const el = heroRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: nx, y: ny })
  }

  function handleMouseLeave() {
    setTilt({ x: 0, y: 0 })
  }

  return (
    <section
      id="hero"
      className="hero-poster"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Giant Crimson PORTFOLIO Watermark Behind Portrait */}
      <div
        className="hero-watermark"
        aria-hidden="true"
        style={{
          transform: `translate3d(${tilt.x * -18}px, ${scrollY * 0.14 + tilt.y * -10}px, 0)`,
        }}
      >
        {portfolioLetters.map((char, idx) => (
          <span
            key={idx}
            className="watermark-letter"
            style={{ animationDelay: `${idx * 0.055}s` }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Crimson Radial Aura Behind Portrait */}
      <div
        className="hero-crimson-aura"
        aria-hidden="true"
        style={{
          transform: `translate(-50%, -50%) translate3d(${tilt.x * 22}px, ${tilt.y * 14}px, 0)`,
        }}
      />

      {/* Centered Monochrome Portrait Cutout */}
      <div className="hero-portrait-wrap">
        <div
          className="hero-portrait-parallax"
          style={{
            transform: `translate3d(${tilt.x * 12}px, ${scrollY * 0.05 + tilt.y * 8}px, 0)`,
          }}
        >
          <img
            src={photoSrc}
            alt="Ashvanth - Java Full Stack Developer"
            className="hero-portrait-img"
          />
          <div className="hero-portrait-fade" aria-hidden="true" />
        </div>
      </div>

      {/* Foreground Poster Grid */}
      <div className="hero-foreground">
        {/* Left Identity Block */}
        <div className="hero-left-col">
          <p className="hero-script-intro">Hello, I&apos;m</p>

          <h1 className="hero-mega-name">
            <span className="name-line">ASHVANTH</span>
            <span className="name-line accent-line">ANBALAGAN</span>
          </h1>

          <div className="hero-role-stack">
            <span>JAVA FULL STACK</span>
            <span>DEVELOPER &amp; ENGINEER</span>
          </div>

          <p className="hero-bio">
            Java Full Stack Developer with a B.Tech in AI &amp; Data Science, building scalable Spring Boot APIs, responsive web interfaces, and live client solutions.
          </p>

          <div className="hero-meta-actions">
            <div className="hero-location-badge">
              <span className="circle-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                </svg>
              </span>
              <span>CHENNAI, INDIA &middot; AVAILABLE WORLDWIDE</span>
            </div>

            <div className="hero-cta-row">
              <a
                href="https://drive.google.com/file/d/1Ydw7FL_4PPEvHnkqvAp26veOzWjZzSKi/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-crimson"
              >
                <span>Download Resume</span>
                <span className="btn-arrow">&rarr;</span>
              </a>
              <a href="#projects" className="btn-outline">
                Explore Work
              </a>
            </div>
          </div>
        </div>

        {/* Right Floating Tag + Vertical Stats */}
        <div className="hero-right-col">
          <div className="hero-floating-note">
            <span className="sparkle-ring" aria-hidden="true">
              <span className="sparkle-star">&#10022;</span>
            </span>
            <p>
              Turning complex ideas into dependable digital experiences.
            </p>
          </div>

          <div className="hero-vertical-stats">
            <div className="v-stat">
              <strong className="v-stat-num">
                <AnimatedNumber target={3} suffix="+" />
              </strong>
              <span className="v-stat-label">
                YEARS<br />CODING
              </span>
            </div>

            <div className="v-stat">
              <strong className="v-stat-num">
                <AnimatedNumber target={15} suffix="+" />
              </strong>
              <span className="v-stat-label">
                PROJECTS<br />COMPLETED
              </span>
            </div>

            <div className="v-stat">
              <strong className="v-stat-num">
                <AnimatedNumber target={30} suffix="+" />
              </strong>
              <span className="v-stat-label">
                CERTIFICATES<br />EARNED
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <a href="#projects" className="hero-scroll-cue" aria-label="Scroll to projects">
        <span className="scroll-line" />
        <span className="scroll-text">SCROLL</span>
      </a>
    </section>
  )
}
