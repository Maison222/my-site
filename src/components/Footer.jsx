import { site } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="bottom" id="contact">
      <div className="contact-links">
        {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
      <small>© {new Date().getFullYear()} {site.name}</small>
    </footer>
  )
}
