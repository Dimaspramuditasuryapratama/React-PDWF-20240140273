import { useState, useEffect } from 'react'
import { navItems, profile } from '../data'

export default function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNav = (item) => {
    setActive(item)
    setMenuOpen(false)
    const el = document.getElementById(item.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-dark/90 backdrop-blur-xl border-b border-primary/10 shadow-lg shadow-black/20 py-3'
        : 'py-5'
    }`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="font-mono font-bold text-lg">
          <span className="text-primary">&lt;</span>
          {profile.name.split(' ')[0]}
          <span className="text-primary">/&gt;</span>
        </div>

        {/* Desktop nav */}
        <ul className="hidden md:flex gap-1">
          {navItems.map((item) => (
            <li key={item}>
              <button
                onClick={() => handleNav(item)}
                className={`nav-link ${active === item ? 'nav-link-active' : ''}`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => handleNav('Kontak')}
          className="hidden md:block btn-primary text-sm px-5 py-2"
        >
          Hire Me
        </button>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`w-5 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-80' : 'max-h-0'}`}>
        <div className="bg-dark-2/95 backdrop-blur-xl border-t border-primary/10 px-6 py-4 flex flex-col gap-1">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleNav(item)}
              className={`nav-link text-left ${active === item ? 'nav-link-active' : ''}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
