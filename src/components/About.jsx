import { site, about } from '../data/content.js'
import { getPhotos } from '../data/photos.js'
import PhotoSlot from './PhotoSlot.jsx'

export default function About() {
  return (
    <section id="about">
      <h2 className="projects-title">About me</h2>
      <div className="two-columns about">
        <PhotoSlot className="portrait" url={getPhotos('me')[0]} name="me" alt={site.name} />
        <div>
          <p className="about-intro">{about.intro}</p>
          <ul className="facts">
            {about.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
