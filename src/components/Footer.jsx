import { site } from '../data/content.js'
import ChatBox from './ChatBox.jsx'

export default function Footer() {
  return (
    <footer className="bottom" id="contact">
      <h2 className="projects-title">Contact</h2>
      <ChatBox />
      <div className="bottom-row">
        <a href={site.github} target="_blank" rel="noreferrer">GitHub</a>
        <small>© {new Date().getFullYear()} {site.name}</small>
      </div>
    </footer>
  )
}
