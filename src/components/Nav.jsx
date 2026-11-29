import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Roll } from './motion'
import { site } from '../data'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/#work' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to) => (to === '/' ? pathname === '/' && hash !== '#work' : to === '/#work' ? hash === '#work' : pathname.startsWith(to))

  return (
    <header className={`topbar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <nav className="pill" aria-label="Main">
        <div className="pill-bar">
          <Link to="/" className="wordmark">
            {site.name}
          </Link>
          <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span />
            <span />
          </button>
        </div>
        <div className="pill-links">
          {LINKS.map((l) => (
            <Link key={l.label} to={l.to} className={`nav-link ${isActive(l.to) ? 'is-active' : ''}`}>
              <Roll>{l.label}</Roll>
            </Link>
          ))}
          <a href="#contact" className="btn btn-primary">
            <span className="btn-bg" />
            <Roll>Get in Touch</Roll>
          </a>
        </div>
      </nav>
    </header>
  )
}
