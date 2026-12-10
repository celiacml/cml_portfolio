import { profile } from '../data'
import { asset } from '../hooks'

export default function Hero() {
  return (
    <div className="hero reveal">
      <div>
        <p className="eyebrow">{profile.role}</p>
        <h1>Je comprends les attaques pour mieux <em>protéger</em> les systèmes.</h1>
        <p className="lead">
          Étudiante en 2<sup>e</sup> année de Bachelor Informatique à Epitech Marseille,
          spécialité cybersécurité. Curieuse et motivée, j'aime détecter, tester et sécuriser.
        </p>
        <span className="badge"><i />{profile.availability}</span>
        <div className="cta">
          <a className="btn primary" href="#projets">Voir mes projets</a>
          <a className="btn" href="#contact">Me contacter</a>
        </div>
      </div>
    </div>
  )
}
