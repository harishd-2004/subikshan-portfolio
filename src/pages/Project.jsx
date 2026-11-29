import { Link, Navigate, useParams } from 'react-router-dom'
import { projects } from '../data'
import { Reveal, Roll, SplitChars, SplitWords } from '../components/motion'

function PosterFrame({ src, alt }) {
  return (
    <div className="poster-frame">
      <img className="pf-bg" src={src} alt="" aria-hidden="true" />
      <img className="pf-img" src={src} alt={alt} />
    </div>
  )
}

export default function Project() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) return <Navigate to="/" replace />
  const p = projects[index]
  const next = projects[(index + 1) % projects.length]
  let fig = 1

  return (
    <main className="project">
      <section className="project-hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container center">
          <Reveal>
            <Link to="/#work" className="back-link">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M12 7H2M2 7L6.5 2.5M2 7L6.5 11.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Work
            </Link>
          </Reveal>
          <SplitChars text={p.title} as="h1" className="project-title" step={30} delay={100} />
          {p.tamil && (
            <Reveal className="project-tamil" delay={300}>
              {p.tamil}
            </Reveal>
          )}
          <SplitWords text={p.summary} className="project-sub" delay={350} />
          <Reveal className="meta-card" delay={450}>
            {p.meta.map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="project-body container narrow-body">
        {p.intro.map((t, i) => (
          <SplitWords key={i} text={t} className="body-lg" step={10} />
        ))}

        <Reveal className="figure">
          {p.youtube ? (
            <div className="video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${p.youtube}?rel=0`}
                title={p.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <PosterFrame src={p.poster} alt={`${p.title} poster`} />
          )}
          <figcaption>
            <span>
              Fig. 0{fig++} — {p.youtube ? 'Watch the film' : 'Official poster'}
            </span>
            <span>{p.tag}</span>
          </figcaption>
        </Reveal>

        {p.sections.map(([title, paras], i) => (
          <div className="chapter" key={title}>
            <Reveal className="chapter-head">
              <span className="chapter-num">({String(i + 1).padStart(2, '0')})</span>
              <h3>{title}</h3>
            </Reveal>
            <div className="chapter-copy">
              {paras.map((t, j) => (
                <SplitWords key={j} text={t} className="body-md" step={12} />
              ))}
            </div>
          </div>
        ))}

        {(p.youtube || p.gallery) && (
          <div className={`gallery ${p.youtube && p.gallery ? 'two' : ''}`}>
            {p.youtube && (
              <Reveal className="figure">
                <PosterFrame src={p.poster} alt={`${p.title} poster`} />
                <figcaption>
                  <span>Fig. 0{fig++} — Official poster</span>
                  <span>{p.category}</span>
                </figcaption>
              </Reveal>
            )}
            {p.gallery?.map((g) => (
              <Reveal className="figure" key={g}>
                <PosterFrame src={g} alt={`${p.title} artwork`} />
                <figcaption>
                  <span>Fig. 0{fig++} — Key art</span>
                  <span>{p.category}</span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        )}

        {p.credits?.length > 0 && (
          <div className="chapter credits-block">
            <Reveal className="chapter-head">
              <span className="chapter-num">(Credits)</span>
              <h3>Crew</h3>
            </Reveal>
            <dl className="credits">
              {p.credits.map(([k, v], i) => (
                <Reveal key={k} className="credit" delay={i * 40}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        )}

        {p.watch && (
          <Reveal className="watch-cta">
            <a href={p.watch.href} target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
              <span className="btn-bg" />
              <Roll>{p.watch.label} ↗</Roll>
            </a>
          </Reveal>
        )}
      </section>

      <section className="next-project container center">
        <Reveal className="np-eyebrow">More Films</Reveal>
        <Link to={`/work/${next.slug}`} className="np-link">
          <span className="np-label">Next Film</span>
          <span className="np-title">{next.title}</span>
          <img src={next.poster} alt="" className="np-thumb" />
        </Link>
      </section>
    </main>
  )
}
