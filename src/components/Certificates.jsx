import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

const certificates = [
  ['Full Stack Web Development', '8Queens Software'],
  ['Microsoft Security Operations Analyst', 'Microsoft'],
  ['Walmart USA Advanced Software Engineering', 'Job Simulation'],
  ['Scaling Cloud Native Applications with KEDA', 'Cloud Native'],
  ['AI Fundamentals of AI ASCEND', 'AI ASCEND'],
  ['Introduction to Cybersecurity', 'Cisco'],
  ['Frontend Developer (React)', 'HackerRank'],
  ['Java Programming', 'Certificate'],
  ['SQL (Basic)', 'HackerRank'],
  ['Python (Basic)', 'HackerRank'],
  ['Google Cloud Fundamentals', 'Google Cloud'],
  ['Data Science', 'Infosys Springboard'],
  ['Machine Learning', 'Thirumoolar IT Solutions'],
  ['Cybersecurity Essentials', 'Cisco'],
  ['Python Essentials 1', 'Cisco'],
  ['JavaScript Essentials 1', 'Cisco'],
  ['AI for Beginners', 'HP LIFE'],
  ['Data Analysis with Python', 'Cognitive Class'],
  ['IBM Python 101', 'IBM Career Education'],
  ['TruBot 4.0 Designer', 'Datamatics'],
  ['Google Analytics', 'Google'],
  ['Microsoft Learn Achievements', 'Microsoft'],
  ['Digital Marketing', 'HP LIFE'],
  ['Linux Fundamentals', 'Certificate'],
  ['Introduction to Modern AI', 'Certificate'],
  ['Introduction to Data Science', 'Certificate'],
  ['Introduction to IoT', 'Certificate'],
  ['Big Data with Hadoop', 'Certificate'],
  ['HubSpot Social Media', 'HubSpot'],
  ['FutureSkills Data Acquisition', 'FutureSkills'],
  ['HTML5 Mastery', 'Certificate'],
  ['TCS iON Career Edge', 'TCS iON'],
  ['Forage Job Simulation', 'Forage'],
  ['HP LIFE Credential', 'HP LIFE'],
  ['Ashvanth A S1 (P)', 'Verified'],
  ['Cloud & Core Systems', 'Verified']
]

export default function Certificates() {
  const [ref, isVisible] = useScrollReveal(0.1)
  const [expanded, setExpanded] = useState(false)

  const rowOne = certificates.slice(0, 16)
  const rowTwo = certificates.slice(16)

  return (
    <section id="certificates" className="certs-section" ref={ref}>
      <div className={`certs-header reveal ${isVisible ? 'visible' : ''}`}>
        <div className="certs-title-wrap">
          <span className="certs-kicker">VERIFIED CREDENTIALS</span>
          <h2>CERTIFICATES &amp; ACHIEVEMENTS</h2>
        </div>

        <button
          type="button"
          className="view-all-btn"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span>{expanded ? 'COLLAPSE MARQUEE' : `VIEW ALL (${certificates.length})`}</span>
          <span className="btn-arrow-slide">&rarr;</span>
        </button>
      </div>

      {!expanded ? (
        <div className={`certs-marquee-wrap reveal ${isVisible ? 'visible' : ''}`}>
          <div className="marquee-track track-left">
            {[...rowOne, ...rowOne].map(([title, issuer], idx) => (
              <div className="cert-pill" key={`r1-${idx}-${title}`}>
                <span className="cert-dot" aria-hidden="true" />
                <strong>{title}</strong>
                <span className="cert-issuer">{issuer}</span>
              </div>
            ))}
          </div>

          <div className="marquee-track track-right">
            {[...rowTwo, ...rowTwo].map(([title, issuer], idx) => (
              <div className="cert-pill" key={`r2-${idx}-${title}`}>
                <span className="cert-dot" aria-hidden="true" />
                <strong>{title}</strong>
                <span className="cert-issuer">{issuer}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="certs-expanded-grid">
          {certificates.map(([title, issuer], i) => (
            <article
              key={`${title}-${i}`}
              className="cert-card-item"
              style={{ animationDelay: `${Math.min(i * 0.025, 0.45)}s` }}
            >
              <span className="cert-num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{issuer}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
