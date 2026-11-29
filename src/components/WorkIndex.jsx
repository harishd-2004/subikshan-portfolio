import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data'
import { Reveal, SplitChars, SplitWords } from './motion'

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function WorkIndex() {
  const [active, setActive] = useState(null)
  const preview = useRef(null)
  const target = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })

  // smooth-follow preview card
  useEffect(() => {
    let raf
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.14
      pos.current.y += (target.current.y - pos.current.y) * 0.14
      if (preview.current) {
        preview.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onMove = (e) => {
    target.current = { x: e.clientX, y: e.clientY }
    if (active === null) pos.current = { ...target.current }
  }

  return (
    <section className="section work" id="work">
      <div className="container">
        <SplitChars text="( Latest Work )" className="eyebrow-title" />
        <SplitWords
          text="A curated selection of the films I've written, directed and produced, from Prime Video releases to theatrical premieres."
          className="sub narrow"
          delay={200}
        />

        <div className="work-index" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
          <Reveal className="work-head">
            <span>Index</span>
            <span>Film</span>
            <span>Category</span>
            <span />
          </Reveal>
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 70}>
              <Link
                to={`/work/${p.slug}`}
                className={`work-row ${active === i ? 'is-active' : ''}`}
                onMouseEnter={() => setActive(i)}
              >
                <span className="wr-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="wr-title">
                  <i className="dot" />
                  {p.title}
                </span>
                <span className="wr-cat">
                  {p.category}
                  <em className="tag">{p.tag}</em>
                </span>
                <span className="wr-arrow">
                  <Arrow />
                </span>
                <img className="wr-thumb" src={p.poster} alt="" loading="lazy" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <div ref={preview} className={`work-preview ${active !== null ? 'is-visible' : ''}`} aria-hidden="true">
        <div className="wp-inner">
          {projects.map((p, i) => (
            <img key={p.slug} src={p.poster} alt="" className={active === i ? 'on' : ''} />
          ))}
        </div>
      </div>
    </section>
  )
}
