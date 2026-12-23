import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/content.js'
import { getPhotos } from '../data/photos.js'
import PhotoSlot from '../components/PhotoSlot.jsx'

export default function Project() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <main className="page">
        <h1>Project not found</h1>
        <Link to="/#projects" className="text-link">See all projects</Link>
      </main>
    )
  }

  const [first, ...more] = getPhotos(project.photo)

  return (
    <main className="page">
      <div>
        <h1>{project.title}</h1>
        <p className="status">{project.status}</p>
      </div>

      <PhotoSlot className="page-photo" url={first} name={project.photo} alt={project.title} />

      <div className="page-text">
        {project.description.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
        {project.link && (
          <a className="text-link" href={project.link} target="_blank" rel="noreferrer">{project.linkText}</a>
        )}
      </div>

      {more.length > 0 && (
        <div className="more-photos">
          {more.map((url, i) => (
            <img key={url} src={url} alt={`${project.title}, photo ${i + 2}`} />
          ))}
        </div>
      )}

      <Link to="/#projects" className="text-link">See all projects</Link>
    </main>
  )
}
