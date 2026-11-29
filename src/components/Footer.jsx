import { useState } from 'react'
import { site } from '../data'
import { FitText, Reveal, Roll, useInView, useReady } from './motion'

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const [markRef, markIn] = useInView({ threshold: 0.1 })
  const ready = useReady()
  const [user, domain] = site.email.split('@')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
    } catch {
      window.location.href = `mailto:${site.email}`
      return
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <footer className="footer" id="contact">
      <div className="footer-glow" aria-hidden="true" />
      <div className="container">
        <div className="connect">
          <div className={`connect-eyebrow ${copied ? 'is-copied' : ''}`}>
            <span className="ce-a">Let’s connect</span>
            <span className="ce-b">Copied to clipboard</span>
          </div>
          <Reveal>
            <button className="email" onClick={copy} title="Click to copy">
              <span className="email-part">{user}</span>
              <span className="email-at">@</span>
              <span className="email-part">{domain}</span>
            </button>
          </Reveal>
          <Reveal delay={120} as="p" className="connect-body">
            Whether it’s a script, a collaboration or a story that needs telling, my inbox is always open.
          </Reveal>
        </div>

        <div className="footer-meta">
          <span>©{new Date().getFullYear()} {site.name}</span>
          <div className="socials">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social">
                <Roll>{s.label}</Roll>
              </a>
            ))}
          </div>
          <span className="footer-right">Film Director & Screenwriter</span>
        </div>
      </div>

      <div ref={markRef} className={`footer-mark container ${markIn && ready ? 'is-in' : ''}`} aria-hidden="true">
        <FitText text={site.wordmark}>
          {[...site.wordmark].map((ch, i) => (
            <span key={i} className="fm-l" style={{ '--d': `${i * 60}ms` }}>
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </FitText>
      </div>
    </footer>
  )
}
