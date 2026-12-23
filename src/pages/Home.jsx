import { useState } from 'react'
import { site, projects } from '../data/content.js'
import { getPhotos } from '../data/photos.js'
import About from '../components/About.jsx'
import Logo from '../components/Logo.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'
import ProjectPopup from '../components/ProjectPopup.jsx'
import VisitCounter from '../components/VisitCounter.jsx'

export default function Home() {
  const [open, setOpen] = useState(null) // the project in the pop-up

  return (
    <main>
      <section className="hero">
        <Logo className="hero-logo" />
        <div className="two-columns hero-row">
          <h1 className="intro">{site.intro}</h1>
          <VisitCounter />
        </div>
      </section>

      <section id="projects">
        <h2 className="projects-title">Projects</h2>
        <div className="project-grid">
          {projects.map((p) => (
            <article key={p.slug} className="project">
              <PhotoSlot className="row-photo" url={getPhotos(p.photo)[0]} name={p.photo} alt="" position={p.photoPosition} />
              <h3>
                <button type="button" className="project-open" onClick={() => setOpen(p)}>{p.title}</button>
              </h3>
              <p className="status">{p.status}</p>
              <p className="summary">{p.summary}</p>
              <span className="text-link" aria-hidden="true">See more</span>
            </article>
          ))}
        </div>
      </section>

      <About />

      {open && <ProjectPopup project={open} onClose={() => setOpen(null)} />}
    </main>
  )
}
