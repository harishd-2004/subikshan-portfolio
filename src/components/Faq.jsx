import { useState } from 'react'
import { faqs } from '../data'
import { Reveal, SplitChars, SplitWords } from './motion'

export default function Faq() {
  const [open, setOpen] = useState(null)
  return (
    <section className="section faq">
      <div className="container faq-grid">
        <div className="faq-head">
          <SplitChars text="( FAQs )" className="eyebrow-title" />
          <SplitWords text="Got questions? Here's everything you need to know about working with me." className="sub" delay={200} />
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 80} className={`faq-item ${open === i ? 'is-open' : ''}`}>
              <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <span>{f.q}</span>
                <i className="plus" aria-hidden="true" />
              </button>
              <div className="faq-a">
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
