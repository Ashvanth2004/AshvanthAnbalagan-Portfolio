import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

const allProjects = [
  {
    index: '01',
    category: 'Freelance',
    type: 'LIVE CLIENT WEBSITE · FREELANCE',
    name: 'BS ENERGY INDIA',
    desc: 'Designed and developed the live company website (www.bsenergyindia.com) as a freelance web developer to present the business online with clear page structure, well-organized information, and a responsive, user-friendly browsing experience.',
    tags: ['Freelance', 'Live Client Site', 'Responsive UI', 'Web Dev'],
    repo: 'https://www.bsenergyindia.com',
    ctaLabel: 'Visit Live Website',
    command: 'https://www.bsenergyindia.com',
    theme: 'crimson-noir',
    mockHeadline: 'BS ENERGY\nINDIA',
    mockSub: 'LIVE CLIENT WEBSITE · ENERGY',
    mockBadge: 'FREELANCE'
  },
  {
    index: '02',
    category: 'Java',
    type: 'JAVA APPLICATION',
    name: 'CURRENCY CONVERTER',
    desc: 'A lightweight Java application that converts amounts between currencies such as USD, EUR, INR, GBP, and JPY. Demonstrates user input handling, decimal calculations, conditionals, loops, and clean modular Java structure.',
    tags: ['Java', 'Console App', 'Currency Logic'],
    repo: 'https://github.com/Ashvanth2004/CurrencyConverter-Java.git',
    command: 'javac CurrencyConverter.java && java CurrencyConverter',
    theme: 'dark-crimson',
    mockHeadline: 'FX ENGINE',
    mockSub: 'USD → INR · 84.50 LIVE',
    mockBadge: 'JAVA 17'
  },
  {
    index: '03',
    category: 'Java',
    type: 'OBJECT-ORIENTED JAVA',
    name: 'BANK SIMULATION',
    desc: 'A Java banking simulation built around account operations and OOP principles. Includes account classes, savings and current account behavior, transaction validation, and clean deposit/withdrawal flows.',
    tags: ['Java', 'OOP', 'Inheritance', 'Exception Handling'],
    repo: 'https://github.com/Ashvanth2004/Bank-Account-Simulation.git',
    command: 'javac Main.java && java Main',
    theme: 'editorial-light',
    mockHeadline: 'Secure Ledger\nArchitecture',
    mockSub: 'SAVINGS · CURRENT · AUDIT',
    mockBadge: 'OOP SYSTEM'
  },
  {
    index: '04',
    category: 'Frontend',
    type: 'TYPESCRIPT API APP',
    name: 'MOVIE INFO FINDER',
    desc: 'A frontend movie discovery project built with TypeScript and CSS. Focuses on fast search experience, rich movie metadata display, reusable UI structure, and environment-based API integration.',
    tags: ['TypeScript', 'CSS', 'REST API', 'Responsive UI'],
    repo: 'https://github.com/Ashvanth2004/Movie-Info-Finder.git',
    command: 'npm install && npm run dev',
    theme: 'crimson-noir',
    mockHeadline: 'CINEMA\nDISCOVERY',
    mockSub: 'SEARCH · RATINGS · CAST',
    mockBadge: 'TYPESCRIPT'
  },
  {
    index: '05',
    category: 'Frontend',
    type: 'AI AGGREGATOR APP',
    name: 'AI NEWS FEEDER',
    desc: 'Developed an application that aggregates AI-related news and presents it in an organized interface with intuitive navigation and curated topic feeds.',
    tags: ['AI News', 'Aggregator', 'Frontend UI', 'API'],
    repo: 'https://github.com/Ashvanth2004',
    command: 'npm install && npm run dev',
    theme: 'dark-crimson',
    mockHeadline: 'AI NEWS\nFEEDER',
    mockSub: 'CURATED AI INTELLIGENCE',
    mockBadge: 'AI FEED'
  },
  {
    index: '06',
    category: 'Frontend',
    type: 'INTERACTIVE WEATHER APP',
    name: 'WEATHER PREDICTION',
    desc: 'Built an interactive, mobile-friendly weather prediction website with clear, easy-to-read forecast information display and responsive layouts.',
    tags: ['JavaScript', 'Weather API', 'Mobile-Friendly', 'UI'],
    repo: 'https://github.com/Ashvanth2004',
    command: 'open index.html',
    theme: 'editorial-light',
    mockHeadline: 'Weather\nForecast UI',
    mockSub: 'INTERACTIVE · MOBILE READY',
    mockBadge: 'FORECAST'
  },
  {
    index: '07',
    category: 'Frontend',
    type: 'FLIGHT BOOKING WEB APP',
    name: 'QATAR AIRWAYS BOOKING',
    desc: 'Built a flight booking web application with flight search, structured booking workflows, and backend integration using responsive interfaces.',
    tags: ['HTML5', 'CSS3', 'Booking Flows', 'Backend Integration'],
    repo: 'https://github.com/Ashvanth2004',
    command: 'open index.html',
    theme: 'crimson-noir',
    mockHeadline: 'GLOBAL\nFLIGHT BOOKING',
    mockSub: 'SEARCH · BOOKING WORKFLOWS',
    mockBadge: 'FULL FLOW'
  },
  {
    index: '08',
    category: 'Frontend',
    type: 'REACT & VITE',
    name: 'DEVELOPER PORTFOLIO',
    desc: 'A personal portfolio built with React, Vite, and custom canvas animations to present Java full-stack engineering skills, projects, and credentials in a responsive editorial interface.',
    tags: ['React.js', 'Vite', 'Canvas', 'CSS3'],
    repo: 'https://github.com/Ashvanth2004',
    command: 'npm install && npm run dev',
    theme: 'dark-crimson',
    mockHeadline: 'ASHVANTH',
    mockSub: 'FULL STACK PORTFOLIO',
    mockBadge: 'REACT 18'
  },
  {
    index: '09',
    category: 'Systems',
    type: 'HARDWARE & EMBEDDED AI',
    name: 'EMERGENCY MESH NODE',
    desc: 'A hardware-based final year project utilizing Embedded C++ and AI to establish a resilient decentralized mesh communication network for critical emergency scenarios.',
    tags: ['Embedded C++', 'Hardware', 'AI Routing'],
    repo: 'https://github.com/Ashvanth2004',
    command: 'pio run --target upload',
    theme: 'crimson-noir',
    mockHeadline: 'RESILIENT\nMESH NET',
    mockSub: 'OFF-GRID EMERGENCY LINK',
    mockBadge: 'EMBEDDED C++'
  },
  {
    index: '10',
    category: 'Frontend',
    type: 'WEB APPLICATION',
    name: 'FLASHCARDS STUDIO',
    desc: 'A web-based flashcards study application designed to help learners organize decks, track active recall progress, and memorize concepts effectively.',
    tags: ['JavaScript', 'Web App', 'UI/UX'],
    repo: 'https://github.com/Ashvanth2004',
    command: 'open index.html',
    theme: 'editorial-light',
    mockHeadline: 'Active Recall\nStudy Decks',
    mockSub: 'CARDS · SPACED PRACTICE',
    mockBadge: 'WEB APP'
  },
  {
    index: '11',
    category: 'Java',
    type: 'JAVA GAME LOGIC',
    name: 'JAVA TIC-TAC-TOE',
    desc: 'A classic Tic-Tac-Toe engine implemented in Java, demonstrating 2D array board state management, win-condition algorithms, and interactive turn validation.',
    tags: ['Java', '2D Arrays', 'Game Logic'],
    repo: 'https://github.com/Ashvanth2004',
    command: 'javac TicTacToe.java && java TicTacToe',
    theme: 'dark-crimson',
    mockHeadline: 'X / O GRID',
    mockSub: '3×3 STATE ENGINE',
    mockBadge: 'CORE JAVA'
  },
  {
    index: '12',
    category: 'Java',
    type: 'JAVA APPLICATION',
    name: 'JAVA CALCULATOR',
    desc: 'A modular calculator application built in Java featuring arithmetic expression handling, divide-by-zero protection, and clean exception management.',
    tags: ['Java', 'Arithmetic', 'Error Handling'],
    repo: 'https://github.com/Ashvanth2004',
    command: 'javac Calculator.java && java Calculator',
    theme: 'editorial-light',
    mockHeadline: 'Precision\nArithmetic',
    mockSub: 'SAFE EVALUATION FLOW',
    mockBadge: 'JAVA'
  }
]

const categories = ['All', 'Freelance', 'Java', 'Frontend', 'Systems']

function ProjectMockup({ project }) {
  return (
    <div className={`project-preview theme-${project.theme}`}>
      <div className="preview-topbar">
        <span className="preview-brand">{project.index} // {project.mockBadge}</span>
        <div className="preview-dots">
          <span /><span /><span />
        </div>
      </div>

      <div className="preview-stage">
        <div className="preview-copy">
          <h4>{project.mockHeadline}</h4>
          <p>{project.mockSub}</p>
        </div>

        <div className="preview-graphic" aria-hidden="true">
          {project.theme === 'dark-crimson' && (
            <div className="graphic-bars">
              <span style={{ height: '42%' }} />
              <span style={{ height: '76%' }} />
              <span style={{ height: '58%' }} />
              <span style={{ height: '94%' }} />
              <span style={{ height: '66%' }} />
            </div>
          )}
          {project.theme === 'editorial-light' && (
            <div className="graphic-card-stack">
              <div className="stack-card top" />
              <div className="stack-card bottom" />
            </div>
          )}
          {project.theme === 'crimson-noir' && (
            <div className="graphic-orb">
              <div className="orb-ring" />
              <div className="orb-core" />
            </div>
          )}
        </div>
      </div>

      <div className="preview-shine" aria-hidden="true" />
    </div>
  )
}

export default function Projects() {
  const [ref, isVisible] = useScrollReveal(0.05)
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [copied, setCopied] = useState(false)

  const visibleProjects = activeCategory === 'All'
    ? allProjects
    : allProjects.filter((p) => p.category === activeCategory)

  function handleCardMove(e) {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`)
    card.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`)
  }

  function handleCardLeave(e) {
    const card = e.currentTarget
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }

  function copyCmd(cmd) {
    navigator.clipboard?.writeText(cmd)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <section id="projects" className="projects-section" ref={ref}>
      <div className={`projects-header reveal ${isVisible ? 'visible' : ''}`}>
        <div className="projects-title-group">
          <h2>SELECTED PROJECTS</h2>
          <div className="project-filter-pills" role="tablist" aria-label="Filter projects">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <a
          href="https://github.com/Ashvanth2004?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="view-all-btn"
        >
          <span>ALL REPOSITORIES ({allProjects.length})</span>
          <span className="btn-arrow-slide">&rarr;</span>
        </a>
      </div>

      <div className="selected-projects-grid">
        {visibleProjects.map((project, i) => (
          <article
            key={project.index}
            className={`project-showcase-card reveal ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: `${Math.min(i * 0.09, 0.45)}s` }}
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            onClick={() => {
              setSelectedProject(project)
              setCopied(false)
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setSelectedProject(project)
                setCopied(false)
              }
            }}
          >
            <ProjectMockup project={project} />

            <div className="project-meta-row">
              <div className="project-meta-left">
                <span className="project-num">{project.index}</span>
                <div className="project-titles">
                  <h3>{project.name}</h3>
                  <p>{project.type}</p>
                </div>
              </div>
              <span className="project-go-arrow" aria-hidden="true">&rarr;</span>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Project Inspector Modal (with Terminal & Copy Command) */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
        >
          <div
            className="project-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-top-bar">
              <span className="modal-index">
                {selectedProject.index} // {selectedProject.type}
              </span>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                &times;
              </button>
            </div>

            <h3 className="modal-title">{selectedProject.name}</h3>
            <p className="modal-desc">{selectedProject.desc}</p>

            <div className="modal-tags">
              {selectedProject.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <div className="modal-terminal">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span /><span /><span />
                </div>
                <span className="terminal-label">RUN COMMAND</span>
                <button
                  type="button"
                  className="terminal-copy-btn"
                  onClick={() => copyCmd(selectedProject.command)}
                >
                  {copied ? 'COPIED ✓' : 'COPY'}
                </button>
              </div>
              <code>$ {selectedProject.command}</code>
            </div>

            <div className="modal-actions">
              <a
                href={selectedProject.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-crimson"
              >
                <span>{selectedProject.ctaLabel || 'Open on GitHub'}</span>
                <span className="btn-arrow">&rarr;</span>
              </a>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setSelectedProject(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
