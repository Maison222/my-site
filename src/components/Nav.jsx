import { Link } from 'react-router-dom'
import { site } from '../data/content.js'

export default function Nav() {
  return (
    <header className="top">
      <Link to="/" className="site-name">{site.name}</Link>
      <nav className="top-links">
        <Link to="/#projects">Projects</Link>
        <Link to="/about">About me</Link>
        <Link to="/#contact">Contact</Link>
      </nav>
    </header>
  )
}
