import { extra } from '../data/content.js'

export default function Extra() {
  return (
    <main className="page">
      <h1>{extra.title}</h1>
      <div className="page-text">
        {extra.text.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </main>
  )
}
