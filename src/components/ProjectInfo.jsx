import { getPhotos } from '../data/photos.js'
import PhotoSlot from './PhotoSlot.jsx'

// Everything about one project. Used in the pop-up and on the project's own page.
export default function ProjectInfo({ project, titleId }) {
  const [first, ...more] = getPhotos(project.photo)

  return (
    <>
      <div>
        <h2 id={titleId} className="info-title">{project.title}</h2>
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
    </>
  )
}
