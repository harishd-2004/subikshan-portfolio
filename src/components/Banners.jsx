import { useState } from 'react'
import { banners, mentors } from '../data'
import { SplitChars, SplitWords, useInView, useReady } from './motion'

// resting pose for each card once the stack fans out (desktop)
const POSES = [
  { x: -400, y: 14, r: -8 },
  { x: -205, y: -6, r: 5 },
  { x: -10, y: 8, r: -3 },
  { x: 180, y: -10, r: 6 },
  { x: 370, y: 4, r: -4 },
]

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')

export default function Banners() {
  const [ref, inView] = useInView({ threshold: 0.25 })
  const ready = useReady()
  const [hover, setHover] = useState(null)
  const open = inView && ready

  return (
    <section className="section brands">
      <div className="container">
        <SplitChars text="( Banners & Mentors )" className="eyebrow-title" />
        <SplitWords
          text="The production houses and platforms I've made films with, and the masterclasses that shaped my craft."
          className="sub narrow"
          delay={200}
        />
      </div>

      <div className="ticker" aria-label="Banners and platforms">
        <div className="ticker-track">
          {[...banners, ...banners].map((b, i) => (
            <span key={i} className="ticker-item" aria-hidden={i >= banners.length}>
              {b}
            </span>
          ))}
        </div>
      </div>

      <div ref={ref} className={`stack ${open ? 'is-open' : ''}`}>
        {mentors.map((m, i) => {
          const p = POSES[i % POSES.length]
          const lifted = hover === i
          return (
            <article
              key={m.name}
              className={`review-card ${lifted ? 'is-lifted' : ''}`}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              style={{
                '--x': `${open ? p.x : -10}px`,
                '--y': `${open ? (lifted ? p.y - 26 : p.y) : 40}px`,
                '--r': `${open ? (lifted ? 0 : p.r) : i * 2 - 4}deg`,
                '--d': `${i * 90}ms`,
                zIndex: lifted ? 20 : i + 1,
              }}
            >
              <div className="rc-quote">
                <span className="rc-title">{m.title}</span>
                <p>{m.text}</p>
              </div>
              <hr />
              <div className="rc-person">
                <span className="rc-avatar">{initials(m.name)}</span>
                <span>
                  <strong>{m.name}</strong>
                  <small>{m.role}</small>
                </span>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
