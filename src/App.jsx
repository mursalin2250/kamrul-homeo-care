import { BrowserRouter, Routes, Route, useLocation } from 'react-router'
import { useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { subscribe, getLang } from './lib/lang'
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

// Set once the visitor has navigated or switched language.
let settled = false

// Keyed by route and language so animations are rebuilt for each.
// After the first view, what is already on screen appears immediately.
function PageMotion({ lang }) {
  const { pathname, key } = useLocation()
  const [initialLang] = useState(lang)
  if (key !== 'default' || lang !== initialLang) settled = true
  return <Motion key={pathname + lang} instant={settled} />
}

function App() {
  const lang = useSyncExternalStore(subscribe, getLang)

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="page-wraper" key={lang}>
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
      </div>
      <PageMotion lang={lang} />
    </BrowserRouter>
  )
}

export default App
