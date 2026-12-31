import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import { useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { lang, onLang } from './lib/lang'
import Motion from './lib/Motion'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Blogs from './pages/Blogs'
import BlogDetails from './pages/BlogDetails'
import Contact from './pages/Contact'
import Services from './pages/Services'
import StyleGuide from './pages/StyleGuide'

function ScrollToTop() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Entrance animations play on the first view only, so later page and language
// changes show at once.
function Site() {
  const language = useSyncExternalStore(onLang, () => lang)
  const { pathname } = useLocation()
  const [start] = useState(`${language}${pathname}`)
  const [moved, setMoved] = useState(false)
  if (!moved && start !== `${language}${pathname}`) setMoved(true)

  return (
    <div className="page-wraper" key={language}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:slug" element={<BlogDetails />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/style-guide" element={<StyleGuide />} />
      </Routes>
      <Footer />
      {!moved && <Motion />}
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Site />
    </BrowserRouter>
  )
}

export default App
