import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Blogs from './pages/Blogs'
import Contact from './pages/Contact'
import StyleGuide from './pages/StyleGuide'

gsap.registerPlugin(ScrollTrigger, useGSAP)

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    ScrollTrigger.getAll().forEach((t) => t.kill())
    const t = setTimeout(() => ScrollTrigger.refresh(), 150)
    return () => clearTimeout(t)
  }, [pathname])
  return null
}

function App() {
  useEffect(() => {
    const markReady = () => document.documentElement.classList.add('gsap-ready')
    // Always reveal content quickly — do not block on fonts forever
    markReady()
    if (document.fonts?.ready) {
      document.fonts.ready.then(markReady).catch(markReady)
    }
    const t = setTimeout(markReady, 50)
    return () => clearTimeout(t)
  }, [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="page-wraper">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/style-guide" element={<StyleGuide />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
