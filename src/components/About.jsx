import { about } from '../data'

export default function About() {
  return (
    <section id="apropos" className="reveal">
      <h2>À propos</h2>
      <div className="about">
        <div>
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="info">
          {about.info.map(({ title, text }) => (
            <div key={title}><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}
