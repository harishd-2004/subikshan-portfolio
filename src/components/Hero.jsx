import { Link } from 'react-router-dom'
import { FitText, Reveal, Roll, SplitWords, useReady } from './motion'
import { site } from '../data'

export default function Hero() {
  const ready = useReady()
  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <h1 className="hero-name" aria-label={site.wordmark}>
          <FitText text={site.wordmark}>
            {[...site.wordmark].map((ch, i) => (
              <span key={i} className={`hn-l ${ready ? 'is-in' : ''}`} style={{ '--d': `${120 + i * 70}ms` }} aria-hidden="true">
                {ch === ' ' ? ' ' : ch}
              </span>
            ))}
          </FitText>
        </h1>

        <div className="hero-bottom">
          <div className="hero-left">
            <SplitWords text={site.heroIntro} className="hero-intro" delay={500} step={18} />
            <Reveal delay={900}>
              <Link to="/#work" className="btn btn-primary">
                <span className="btn-bg" />
                <Roll>View all films</Roll>
              </Link>
            </Reveal>
          </div>
          <div className="hero-right">
            {site.facts.map((f, i) => (
              <Reveal key={f.label} className="fact" delay={650 + i * 120}>
                <span className="fact-label">{f.label}</span>
                <span className="fact-value">{f.value}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
