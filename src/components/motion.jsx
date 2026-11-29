import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'

/* ── App-ready context (flips true when the preloader finishes) ── */
export const ReadyContext = createContext(true)
export const useReady = () => useContext(ReadyContext)

/* ── Fires once when the element scrolls into view ── */
export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const { threshold = 0.2, rootMargin = '0px 0px -8% 0px' } = options
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) return setInView(true)
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold, rootMargin }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin])
  return [ref, inView]
}

/* ── Generic fade / blur / rise reveal wrapper ── */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, inView] = useInView()
  const ready = useReady()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView && ready ? 'is-in' : ''} ${className}`}
      style={{ '--d': `${delay}ms`, ...rest.style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* ── Word-by-word reveal (body copy, sub headings) ── */
export function SplitWords({ text, as: Tag = 'p', className = '', step = 22, delay = 0 }) {
  const [ref, inView] = useInView()
  const ready = useReady()
  const words = text.split(' ')
  return (
    <Tag ref={ref} className={`split-words ${inView && ready ? 'is-in' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="w" aria-hidden="true" style={{ '--d': `${delay + i * step}ms` }}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}

/* ── Character rise reveal (big serif headings) ── */
export function SplitChars({ text, as: Tag = 'h2', className = '', step = 28, delay = 0 }) {
  const [ref, inView] = useInView()
  const ready = useReady()
  let n = 0
  // Group words so a lone "(" sticks to the next word and ")" to the previous one —
  // on narrow screens the brackets never wrap onto a line by themselves.
  const groups = []
  for (const word of text.split(' ')) {
    const last = groups[groups.length - 1]
    if (word === ')' && last) last.push(word)
    else if (last && last[last.length - 1] === '(') last.push(word)
    else groups.push([word])
  }
  return (
    <Tag ref={ref} className={`split-chars ${inView && ready ? 'is-in' : ''} ${className}`} aria-label={text}>
      {groups.map((group, gi) => (
        <span key={gi} className="word" aria-hidden="true">
          {group.map((word, wi) => (
            <span key={wi}>
              {[...word].map((c, ci) => (
                <span key={ci} className="c" style={{ '--d': `${delay + n++ * step}ms` }}>
                  {c}
                </span>
              ))}
              {wi < group.length - 1 ? <span className="sp">&nbsp;</span> : null}
            </span>
          ))}
          {gi < groups.length - 1 ? <span className="sp">&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  )
}

/* ── Scales a single line of text so it fills its container width ── */
export function FitText({ text, className = '', children }) {
  const wrap = useRef(null)
  const inner = useRef(null)
  const [size, setSize] = useState(null)
  useLayoutEffect(() => {
    const fit = () => {
      if (!wrap.current || !inner.current) return
      const el = inner.current
      el.style.fontSize = '100px'
      const w = el.getBoundingClientRect().width
      const target = wrap.current.clientWidth
      if (w > 0) {
        // 0.99: text width doesn't scale perfectly linearly with font size, so leave a hair of room
        const next = Math.floor((target / w) * 99 * 100) / 100
        el.style.fontSize = `${next}px` // apply directly; state may not change on re-measure
        el.style.visibility = 'visible'
        setSize(next)
      }
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(wrap.current)
    return () => ro.disconnect()
  }, [text])
  return (
    <div ref={wrap} className={`fit ${className}`}>
      <span ref={inner} className="fit-inner" style={size ? { fontSize: `${size}px` } : { visibility: 'hidden' }}>
        {children || text}
      </span>
    </div>
  )
}

/* ── Rolling label: text slides up and a copy rolls in on hover ── */
export function Roll({ children }) {
  return (
    <span className="roll">
      <span className="roll-a">{children}</span>
      <span className="roll-b" aria-hidden="true">
        {children}
      </span>
    </span>
  )
}
