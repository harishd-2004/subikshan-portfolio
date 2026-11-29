import { useEffect, useRef } from 'react'
import { carousel } from '../data'
import { Reveal } from './motion'

/*
  Infinite carousel where the cards ride along a gentle sine wave.
  Each card's height and tilt follow the curve, which gives the
  floating, tilted strip of images from the template.
*/
export default function PosterCarousel() {
  const track = useRef(null)
  const cards = useRef([])
  const speed = useRef(1)

  useEffect(() => {
    let raf
    let offset = 0
    let last = performance.now()
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const frame = (now) => {
      const dt = Math.min(64, now - last)
      last = now
      const el = track.current
      if (!el) return
      const vw = el.clientWidth
      const cardW = vw < 640 ? 200 : vw < 1024 ? 250 : 290
      const gap = vw < 640 ? 16 : 26
      const unit = cardW + gap
      const total = unit * cards.current.length
      const amp = vw < 640 ? 26 : 56
      const wave = Math.max(vw * 1.25, 900)

      if (!reduce) offset = (offset + dt * 0.045 * speed.current) % total

      cards.current.forEach((card, i) => {
        if (!card) return
        let x = i * unit - offset
        x = ((x % total) + total) % total - unit // wrap into [-unit, total - unit)
        const cx = x + cardW / 2
        const phase = (cx / wave) * Math.PI * 2
        const y = Math.sin(phase) * amp
        const slope = Math.cos(phase) * amp * ((Math.PI * 2) / wave)
        const rot = (Math.atan(slope) * 180) / Math.PI
        card.style.width = `${cardW}px`
        card.style.transform = `translate3d(${x}px, ${-y}px, 0) rotate(${-rot}deg)`
      })
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="works-carousel">
      <Reveal className="caption">Sneak peek of my works</Reveal>
      <div
        className="wave-track"
        ref={track}
        onMouseEnter={() => (speed.current = 0.25)}
        onMouseLeave={() => (speed.current = 1)}
      >
        {carousel.map((src, i) => (
          <figure key={src} className="wave-card" ref={(el) => (cards.current[i] = el)}>
            <img src={src} alt="" loading={i < 6 ? 'eager' : 'lazy'} draggable="false" />
          </figure>
        ))}
      </div>
    </section>
  )
}
