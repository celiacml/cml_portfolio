import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projets" className="reveal">
      <h2>Projets</h2>
      <div className="projects">
        {projects.map((p) => (
          <article className="card" key={p.title}>
            <div>
              <p className="num">{p.kind}</p>
              <h3>{p.title}</h3>
              <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              {p.link && (
                <div className="links">
                  <a href={p.link} target="_blank" rel="noopener noreferrer">Code source</a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
