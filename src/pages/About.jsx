import { site, about } from '../data/content.js'
import { getPhotos } from '../data/photos.js'
import PhotoSlot from '../components/PhotoSlot.jsx'

export default function About() {
  return (
    <main className="about-page">
      <h1>About me</h1>
      <div className="two-columns about">
        <PhotoSlot className="portrait" url={getPhotos('me')[0]} name="me" alt={site.name} />
        <div>
          <p className="about-intro">{about.intro}</p>
          <ul className="facts">
            {about.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <details className="music">
            <summary>{about.musicButton}</summary>
            <ul className="facts">
              {about.music.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </details>
          <a className="text-link about-link" href={site.linkedin} target="_blank" rel="noreferrer">See my LinkedIn</a>
        </div>
      </div>
    </main>
  )
}
