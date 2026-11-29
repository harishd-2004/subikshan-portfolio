import { useEffect, useRef, useState } from 'react'
import { site } from '../data'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const DURATION = 2600

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [label, setLabel] = useState(site.wordmark.replace(/./g, 'X'))
  const [leaving, setLeaving] = useState(false)
  const finished = useRef(false)

  const finish = () => {
    if (finished.current) return
    finished.current = true
    setPct(100)
    setLabel(site.wordmark)
    setLeaving(true)
    setTimeout(onDone, 900)
  }

  useEffect(() => {
    const start = performance.now()
    const target = site.wordmark
    let raf
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION)
      const eased = 1 - Math.pow(1 - t, 3)
      setPct(Math.round(eased * 100))
      // scramble: letters lock in from left to right as progress climbs
      const locked = Math.floor(eased * target.length)
      setLabel(
        [...target]
          .map((ch, i) => (i < locked || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join('')
      )
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTimeout(finish, 250)
    }
    raf = requestAnimationFrame(tick)
    const onKey = (e) => e.key === 'Escape' && finish()
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={`loader ${leaving ? 'is-leaving' : ''}`} onClick={finish} role="presentation">
      <div className="loader-glow" />
      <div className="loader-center">
        {/* Each letter sits in a fixed-width cell so the scramble doesn't shift the line sideways */}
        <div className="loader-name" aria-label={site.wordmark}>
          {[...label].map((ch, i) => (
            <span key={i} className="loader-cell" aria-hidden="true">
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </div>
        <div className="loader-count">
          <span className="loader-num">{pct}</span>
          <sup>%</sup>
        </div>
        <div className="loader-bar">
          <i style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
      </div>
      <div className="loader-skip">Click or press Esc to skip</div>
    </div>
  )
}
