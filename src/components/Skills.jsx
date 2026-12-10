import { skills } from '../data'

export default function Skills() {
  return (
    <section id="competences" className="reveal">
      <h2>Compétences</h2>
      <div className="skills">
        {skills.map(({ title, items }) => (
          <div key={title}>
            <h3>{title}</h3>
            <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  )
}
