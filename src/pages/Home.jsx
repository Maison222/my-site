import { Link } from 'react-router-dom'
import { site, projects } from '../data/content.js'
import { getPhotos } from '../data/photos.js'
import Logo from '../components/Logo.jsx'
import PhotoSlot from '../components/PhotoSlot.jsx'

export default function Home() {
  return (
    <main>
      <section className="hero" id="about">
        <Logo className="hero-logo" />
        <div className="hero-row">
          <h1 className="intro">{site.intro}</h1>
          <div className="portrait-box">
            <PhotoSlot className="portrait" url={getPhotos('me')[0]} name="me" alt={site.name} />
          </div>
        </div>
      </section>

      <section id="projects">
        <h2 className="projects-title">Projects</h2>
        {projects.map((p) => (
          <article key={p.slug} className="project-row">
            <PhotoSlot className="row-photo" url={getPhotos(p.photo)[0]} name={p.photo} alt={p.title} position={p.photoPosition} />
            <div className="row-head">
              <h3>
                <Link to={`/project/${p.slug}`}>{p.title}</Link>
              </h3>
              <p className="status">{p.status}</p>
            </div>
            <div className="row-text">
              <p>{p.summary}</p>
              {p.link && (
                <a className="text-link" href={p.link} target="_blank" rel="noreferrer">{p.linkText}</a>
              )}
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
