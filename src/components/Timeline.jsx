import { timeline } from '../data'

export default function Timeline() {
  return (
    <section id="parcours" className="reveal">
      <h2>Parcours</h2>
      <div className="timeline">
        {timeline.map(({ date, title, text }) => (
          <div className="row" key={title}>
            <time>{date}</time>
            <div>
              <h3>{title}</h3>
              {text && <p>{text}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
