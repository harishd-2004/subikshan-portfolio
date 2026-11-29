import { useState } from 'react'
import { aboutChips, career, site, stack } from '../data'
import { FitText, Reveal, SplitChars, SplitWords, useReady } from '../components/motion'

const CHIP_POS = [
  { left: '25%', top: '35%', r: -8 },
  { left: '73%', top: '30%', r: 6 },
  { left: '21%', top: '53%', r: -5 },
  { left: '77%', top: '56%', r: 7 },
  { left: '26%', top: '71%', r: -6 },
  { left: '73%', top: '70%', r: 4 },
]

export default function About() {
  const ready = useReady()
  const [portrait, setPortrait] = useState(site.portrait)

  return (
    <main>
      <section className="about-hero">
        <div className="hero-glow tall" aria-hidden="true" />
        <div className="container about-mark">
          <FitText text={`MEET ${site.wordmark}`} />
        </div>

        <div className={`polaroids ${ready ? 'is-in' : ''}`}>
          <figure className="polaroid p-left">
            <img src="/images/ticket-to-kadhal.jpg" alt="" />
          </figure>
          <figure className="polaroid p-right">
            <img src="/images/why-same-blood.jpg" alt="" />
          </figure>
          <figure className="polaroid p-main">
            <img src={portrait} alt={`Portrait of ${site.name}`} onError={() => setPortrait(site.portraitFallback)} />
            <figcaption>
              <span>Fig. 01 — Portrait</span>
              <span>
                {site.name} J, {new Date().getFullYear()}
              </span>
            </figcaption>
          </figure>
        </div>

        {aboutChips.map((c, i) => {
          const p = CHIP_POS[i % CHIP_POS.length]
          return (
            <span
              key={c}
              className={`chip ${ready ? 'is-in' : ''}`}
              style={{ left: p.left, top: p.top, '--r': `${p.r}deg`, '--d': `${600 + i * 110}ms`, '--f': `${i * 0.7}s` }}
            >
              {c}
            </span>
          )
        })}
      </section>

      <section className="section intro">
        <div className="container center">
          <SplitChars text="( Introduction )" className="eyebrow-title" />
          <SplitWords
            className="intro-copy"
            delay={200}
            step={14}
            text="Subikshan is a Tamil film director and screenwriter who has been making short films since June 2023. He writes, directs, edits and grades his own work. His film Panivizhum Iravu was released worldwide on Amazon Prime Video, and his films Stick and Ticket to Kadhal premiered on YouTube."
          />
          <Reveal as="p" className="intro-quote" delay={300}>
            “{site.tagline}”
          </Reveal>
        </div>
      </section>

      <section className="section experience">
        <div className="container">
          <SplitChars text="( Experience )" className="eyebrow-title" />
          <SplitWords text="The track record, and the tools behind the work." className="sub" delay={200} />

          <div className="exp-grid">
            <div>
              <Reveal className="exp-label">Filmography</Reveal>
              {career.map(([title, role], i) => (
                <Reveal key={title} className="exp-item" delay={i * 70}>
                  <span className="exp-left">
                    <em>{String(i + 1).padStart(2, '0')}</em>
                    {title}
                  </span>
                  <span className="exp-right">{role}</span>
                </Reveal>
              ))}
            </div>
            <div>
              <Reveal className="exp-label">Toolkit</Reveal>
              {stack.map((s, i) => (
                <Reveal key={s.name} className="exp-item" delay={i * 70}>
                  <span className="exp-left">
                    <b className="tool-mark" style={{ '--c': s.color }}>
                      {s.mark}
                    </b>
                    {s.name}
                  </span>
                  <span className="exp-right">{s.use}</span>
                </Reveal>
              ))}
              <Reveal className="exp-label second">Training</Reveal>
              {['Nelson Dilipkumar', 'DRK Kiran', 'Lokesh Kanagaraj', 'Karthik Subbaraj'].map((m, i) => (
                <Reveal key={m} className="exp-item" delay={i * 70}>
                  <span className="exp-left">
                    <em>{String(i + 1).padStart(2, '0')}</em>
                    {m}
                  </span>
                  <span className="exp-right">LevelUp Masterclass</span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
