import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

const education = [
  {
    degree: 'B.Tech, Artificial Intelligence & Data Science',
    school: 'Dr. M.G.R. Educational and Research Institute, Chennai · CGPA: 7.41',
    period: '2022 - 2026'
  },
  {
    degree: 'Higher Secondary (12th) & Secondary (10th)',
    school: 'Velammal Matric Higher Secondary School · 12th: 64% | 10th: 51.2%',
    period: 'Schooling'
  }
]

const experiences = [
  {
    role: 'Java Full Stack Developer Intern',
    org: 'Blue Ball Technologies, Chennai',
    period: '01/2026 - 06/2026',
    detail: 'Built and maintained full-stack modules using Java, Spring Boot, and REST APIs, covering backend services and frontend integration.'
  },
  {
    role: 'Machine Learning Intern',
    org: 'Thirumoolar IT Solutions Pvt Ltd',
    period: '03/2025 - 04/2025',
    detail: 'Built ML models and data-driven pipelines using Python, Pandas, and Scikit-Learn.'
  },
  {
    role: 'Full Stack Web Developer Intern',
    org: '8Queens Software Technologies Pvt Ltd, Chennai',
    period: '04/2024 - 10/2025',
    detail: 'Developed responsive web applications using HTML, CSS, and JavaScript, and evaluated UI technologies.'
  }
]

const skillItems = [
  { name: 'JAVA', level: '92%' },
  { name: 'SPRING BOOT', level: '88%' },
  { name: 'SPRING MVC', level: '84%' },
  { name: 'HIBERNATE / JPA', level: '84%' },
  { name: 'RESTFUL APIS', level: '88%' },
  { name: 'REACT.JS', level: '85%' },
  { name: 'ANGULAR / JS', level: '78%' },
  { name: 'TYPESCRIPT', level: '82%' },
  { name: 'JAVASCRIPT', level: '86%' },
  { name: 'HTML5 / CSS3', level: '90%' },
  { name: 'MYSQL / SQL', level: '86%' },
  { name: 'POSTGRESQL', level: '80%' },
  { name: 'ORACLE', level: '76%' },
  { name: 'MONGODB', level: '78%' },
  { name: 'PYTHON', level: '80%' },
  { name: 'DOCKER / GIT', level: '84%' }
]

const languages = [
  { name: 'Tamil', level: 'Fluent' },
  { name: 'English', level: 'Fluent' },
  { name: 'French', level: 'Intermediate' }
]

const processSteps = [
  {
    num: '01',
    title: 'DISCOVER',
    desc: 'Understanding goals, user needs, and backend requirements.',
    icon: (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
    )
  },
  {
    num: '02',
    title: 'ARCHITECT',
    desc: 'Planning REST endpoints, database schemas, and UI structure.',
    icon: (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.3 1 2.3h6c0-1 .3-1.7 1-2.3A7 7 0 0 0 12 2Z" />
      </svg>
    )
  },
  {
    num: '03',
    title: 'DESIGN & BUILD',
    desc: 'Crafting Spring Boot services and responsive React interfaces.',
    icon: (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      </svg>
    )
  },
  {
    num: '04',
    title: 'DEVELOP & TEST',
    desc: 'Validating APIs with Postman, JUnit tests, and edge-case checks.',
    icon: (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  },
  {
    num: '05',
    title: 'DELIVER',
    desc: 'Containerizing with Docker and shipping fast, reliable builds.',
    icon: (
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </svg>
    )
  }
]

export default function EditorialBento() {
  const [ref, isVisible] = useScrollReveal(0.08)
  const [activeSkill, setActiveSkill] = useState(null)
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="editorial-bento" className="bento-section" ref={ref}>
      <div className="bento-grid">
        {/* Column 1: Education, Experience, Skills & Languages */}
        <div className={`bento-col bento-col-left reveal ${isVisible ? 'visible' : ''}`}>
          <h2 className="bento-heading">EDUCATION &amp; SKILLS</h2>

          <div className="bento-subblock">
            <span className="bento-sublabel">EDUCATION</span>
            <div className="exp-list">
              {education.map((edu) => (
                <div className="exp-row" key={edu.degree}>
                  <div className="exp-main">
                    <h3>{edu.degree}</h3>
                    <p>{edu.school}</p>
                  </div>
                  <span className="exp-period">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bento-subblock">
            <span className="bento-sublabel">EXPERIENCE</span>
            <div className="exp-list">
              {experiences.map((item) => (
                <div className="exp-row" key={item.role} title={item.detail}>
                  <div className="exp-main">
                    <h3>{item.role}</h3>
                    <p>{item.org}</p>
                  </div>
                  <span className="exp-period">{item.period}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bento-subblock">
            <div className="skills-header-row">
              <span className="bento-sublabel">SKILLS</span>
              {activeSkill && (
                <span className="skill-proficiency-tag">
                  {activeSkill.name} &middot; {activeSkill.level}
                </span>
              )}
            </div>

            <div className="boxed-skills-grid">
              {skillItems.map((skill, idx) => (
                <button
                  key={skill.name}
                  type="button"
                  className={`boxed-skill-pill ${activeSkill?.name === skill.name ? 'active' : ''}`}
                  style={{ transitionDelay: `${idx * 0.02}s` }}
                  onMouseEnter={() => setActiveSkill(skill)}
                  onClick={() => setActiveSkill(activeSkill?.name === skill.name ? null : skill)}
                >
                  <span>{skill.name}</span>
                  <i className="skill-fill" style={{ width: activeSkill?.name === skill.name ? skill.level : '0%' }} />
                </button>
              ))}
            </div>
          </div>

          <div className="bento-subblock">
            <span className="bento-sublabel">LANGUAGES</span>
            <div className="languages-row">
              {languages.map((lang) => (
                <span className="language-chip" key={lang.name}>
                  <strong>{lang.name}</strong>
                  <span>{lang.level}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Work Process */}
        <div
          id="work-process"
          className={`bento-col bento-col-mid reveal ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.12s' }}
        >
          <h2 className="bento-heading">WORK PROCESS</h2>

          <div className={`process-timeline ${isVisible ? 'animate-line' : ''}`}>
            <div className="process-track-line" aria-hidden="true">
              <div className="process-track-fill" />
            </div>

            {processSteps.map((step, idx) => (
              <div
                key={step.num}
                className={`process-step ${activeStep === idx ? 'is-active' : ''}`}
                style={{ transitionDelay: `${0.15 + idx * 0.08}s` }}
                onMouseEnter={() => setActiveStep(idx)}
              >
                <span className="step-num">{step.num}</span>
                <span className="step-icon-circle" aria-hidden="true">
                  {step.icon}
                </span>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: Crimson Quote Card */}
        <div
          className={`bento-col bento-col-quote reveal ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.24s' }}
        >
          <div className="quote-wave-bg" aria-hidden="true">
            <svg viewBox="0 0 400 600" preserveAspectRatio="none">
              <path d="M-40,180 C90,110 220,270 440,140" />
              <path d="M-40,260 C110,190 250,350 440,220" />
              <path d="M-40,340 C130,270 260,430 440,300" />
            </svg>
          </div>

          <div className="quote-top">
            <span className="quote-mark" aria-hidden="true">&ldquo;</span>
            <blockquote className="editorial-quote">
              Good software is not just how it looks, but how reliably it works.
            </blockquote>
            <p className="quote-signature">Ashvanth</p>
          </div>

          <div className="quote-bottom">
            <p>
              LET&apos;S CREATE<br />
              SOMETHING GREAT<br />
              TOGETHER.
            </p>
            <span className="quote-star" aria-hidden="true">&#10022;</span>
          </div>
        </div>
      </div>
    </section>
  )
}
