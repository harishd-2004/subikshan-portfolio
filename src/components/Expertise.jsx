import { expertise } from '../data'
import { SplitChars, SplitWords, useInView, useReady } from './motion'

export default function Expertise() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const ready = useReady()
  let n = 0
  return (
    <section className="section expertise" id="expertise">
      <div className="container center">
        <SplitChars text="( Expertise )" className="eyebrow-title" />
        <SplitWords text={expertise.intro} className="sub center-sub" delay={200} />
        <div ref={ref} className={`service-list ${inView && ready ? 'is-in' : ''}`}>
          {expertise.items.map((item) => (
            <span key={item} className="service">
              {[...item].map((c, i) => (
                <span key={i} className="c" style={{ '--d': `${n++ * 22}ms` }}>
                  {c === ' ' ? ' ' : c}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
