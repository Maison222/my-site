import { site } from '../data/content.js'
import ChatBox from './ChatBox.jsx'

export default function Footer() {
  return (
    <footer className="bottom" id="contact">
      <h2 className="projects-title">Contact</h2>
      <div className="two-columns contact">
        <p className="contact-text">Questions, ideas or a project we could do together? Send me a message.</p>
        <ChatBox />
      </div>
      <div className="bottom-row">
        <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
        <small>© {new Date().getFullYear()} {site.name}</small>
      </div>
    </footer>
  )
}
