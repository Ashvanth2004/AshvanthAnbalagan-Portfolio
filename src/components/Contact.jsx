import { useRef, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

export default function Contact() {
  const [ref, isVisible] = useScrollReveal(0.1)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const laptopRef = useRef(null)
  const [laptopTilt, setLaptopTilt] = useState({ rx: 4, ry: -10 })

  function handleCopyEmail(e) {
    e.preventDefault()
    navigator.clipboard?.writeText('ashvantha76@gmail.com')
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 1800)
  }

  function handleLaptopMove(e) {
    const el = laptopRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setLaptopTilt({
      rx: 4 - y * 14,
      ry: -10 + x * 18
    })
  }

  function handleLaptopLeave() {
    setLaptopTilt({ rx: 4, ry: -10 })
  }

  return (
    <section id="contact" className="contact-footer-section" ref={ref}>
      <div className="contact-footer-grid">
        {/* Left CTA Column */}
        <div className={`contact-cta-col reveal ${isVisible ? 'visible' : ''}`}>
          <h2 className="contact-mega-title">
            LET&apos;S WORK<br />
            TOGETHER <span className="inline-star" aria-hidden="true">&#10022;</span>
          </h2>

          <p className="contact-lead">
            I&apos;m currently open for Java full-stack roles, internships, and collaborative web projects. Let&apos;s build something reliable that drives results.
          </p>

          <a href="mailto:ashvantha76@gmail.com" className="contact-arrow-cta">
            <span className="cta-circle-arrow" aria-hidden="true">&rarr;</span>
            <span className="cta-label">AVAILABLE FOR WORK &amp; FREELANCE</span>
          </a>
        </div>

        {/* Middle Contact Rows */}
        <div
          className={`contact-links-col reveal ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.12s' }}
        >
          <a
            href="mailto:ashvantha76@gmail.com"
            className="contact-info-row"
            onClick={handleCopyEmail}
            title="Click to copy email address"
          >
            <span className="contact-icon-ring" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            </span>
            <span className="contact-info-text">
              {copiedEmail ? 'Copied: ashvantha76@gmail.com ✓' : 'ashvantha76@gmail.com'}
            </span>
          </a>

          <a
            href="https://ashvanthanbalagan.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-info-row"
          >
            <span className="contact-icon-ring" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="9" />
                <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
              </svg>
            </span>
            <span className="contact-info-text">ashvanthanbalagan.vercel.app</span>
          </a>

          <a
            href="tel:+918248029356"
            className="contact-info-row"
          >
            <span className="contact-icon-ring" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
              </svg>
            </span>
            <span className="contact-info-text">+91 82480 29356</span>
          </a>

          <a
            href="https://github.com/Ashvanth2004"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-info-row"
          >
            <span className="contact-icon-ring" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </span>
            <span className="contact-info-text">github.com/Ashvanth2004</span>
          </a>

          <a
            href="https://www.linkedin.com/in/ashvanthanbalagan/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-info-row"
          >
            <span className="contact-icon-ring" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </span>
            <span className="contact-info-text">linkedin.com/in/ashvanthanbalagan</span>
          </a>

          <div className="contact-info-row static-row">
            <span className="contact-icon-ring" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </span>
            <span className="contact-info-text">Chennai, India</span>
          </div>
        </div>

        {/* Right Interactive 3D Workstation Mockup */}
        <div
          className={`contact-visual-col reveal ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.24s' }}
          ref={laptopRef}
          onMouseMove={handleLaptopMove}
          onMouseLeave={handleLaptopLeave}
        >
          <div className="desk-glow" aria-hidden="true" />
          <div
            className="desk-scene"
            style={{
              transform: `perspective(900px) rotateX(${laptopTilt.rx}deg) rotateY(${laptopTilt.ry}deg)`
            }}
          >
            {/* Dark Ceramic Mug with Initial */}
            <div className="desk-mug" aria-hidden="true">
              <div className="mug-handle" />
              <div className="mug-body">
                <span>A</span>
              </div>
              <div className="mug-steam">
                <i /><i />
              </div>
            </div>

            {/* Laptop */}
            <div className="desk-laptop">
              <div className="laptop-lid">
                <div className="laptop-screen">
                  <div className="screen-topbar">
                    <span>ASHVANTH // JAVA</span>
                    <span className="screen-status">ONLINE</span>
                  </div>
                  <div className="screen-body">
                    <div className="screen-hero-copy">
                      <strong>
                        WE<br />
                        BUILD<br />
                        SCALABLE<br />
                        SYSTEMS
                      </strong>
                      <small>Spring Boot &middot; React &middot; SQL</small>
                    </div>
                    <div className="screen-crimson-card">
                      <span className="card-code">@RestController</span>
                      <span className="card-path">/api/v1/ashvanth</span>
                      <div className="card-bars">
                        <i style={{ width: '82%' }} />
                        <i style={{ width: '64%' }} />
                        <i style={{ width: '92%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="laptop-base">
                <div className="laptop-notch" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="editorial-footer">
        <span>&copy; 2026 ASHVANTH ANBALAGAN</span>
        <span>JAVA FULL STACK DEVELOPER &middot; CHENNAI, INDIA</span>
      </footer>
    </section>
  )
}
