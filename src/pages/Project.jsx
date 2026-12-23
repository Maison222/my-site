import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/content.js'
import ProjectInfo from '../components/ProjectInfo.jsx'

export default function Project() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  return (
    <main className="page">
      {project ? <ProjectInfo project={project} /> : <h1>Project not found</h1>}
      <Link to="/#projects" className="text-link">See all projects</Link>
    </main>
  )
}
