import { useState, useEffect } from 'react'
import profilePic from '../profilepic/imageformyprofile-removebg-preview.png'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'React', href: '#react-lab' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.mobile-nav-wrapper')) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const handleNavClick = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <div className="mobile-nav-wrapper">
      <button
        className="mobile-avatar-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
      >
        <img src={profilePic} alt="Ashvanth" className="mobile-avatar-img" />
        <span className="avatar-menu-indicator" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isOpen
              ? <path d="M18 6L6 18M6 6l12 12" />
              : <path d="M3 12h18M3 6h18M3 18h18" />}
          </svg>
        </span>
      </button>
      {isOpen && (
        <nav className="mobile-nav-dropdown" role="menu" aria-label="Mobile navigation">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <button role="menuitem" onClick={() => handleNavClick(item.href)} className="mobile-nav-item">
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}

export default MobileNav