import { useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Project from './pages/Project.jsx'
import Extra from './pages/Extra.jsx'
import './App.css'

// Scrolls to #projects / #contact, or to the top on a new page.
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function NotFound() {
  return (
    <main className="page">
      <h1>Page not found</h1>
      <Link to="/" className="text-link">Go home</Link>
    </main>
  )
}

export default function App() {
  return (
    <div className="shell">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project/:slug" element={<Project />} />
        <Route path="/extra" element={<Extra />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <ScrollManager />
    </div>
  )
}
