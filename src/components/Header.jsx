import { useEffect, useState } from 'react'

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#editorial-bento' },
  { label: 'Process', href: '#work-process' },
  { label: 'Credentials', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 36)

      const sections = ['projects', 'editorial-bento', 'certificates', 'contact']
      let current = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.45) {
            current = `#${id}`
          }
        }
      }
      setActiveId(current)
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return (
    <header className={`editorial-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <a href="#hero" className="header-brand" onClick={() => setMenuOpen(false)}>
          <span className="brand-top">JAVA FULL STACK</span>
          <span className="brand-bottom">DEVELOPER &amp; ENGINEER</span>
        </a>

        <nav className={`header-nav ${menuOpen ? 'open' : ''}`} aria-label="Primary navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={activeId === item.href ? 'active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-right">
          <a href="#contact" className="availability-pill">
            <span className="avail-dot" aria-hidden="true" />
            <span>AVAILABLE FOR WORK</span>
            <span className="star-glyph" aria-hidden="true">&#10022;</span>
          </a>

          <button
            type="button"
            className={`mobile-menu-btn ${menuOpen ? 'open' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
