import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Loader from './components/Loader'
import { ReadyContext } from './components/motion'
import Home from './pages/Home'
import About from './pages/About'
import Project from './pages/Project'

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (hash) {
      // wait a frame so the target section exists after route change
      const t = setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}

export default function App() {
  const firstVisit = !sessionStorage.getItem('intro-seen')
  const [ready, setReady] = useState(!firstVisit)

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !ready)
  }, [ready])

  const done = () => {
    sessionStorage.setItem('intro-seen', '1')
    setReady(true)
  }

  return (
    <ReadyContext.Provider value={ready}>
      {!ready && <Loader onDone={done} />}
      <ScrollManager />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work/:slug" element={<Project />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </ReadyContext.Provider>
  )
}
