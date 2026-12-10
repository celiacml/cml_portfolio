import { profile } from '../data'

const links = [
  ['apropos', 'À propos'],
  ['projets', 'Projets'],
  ['competences', 'Compétences'],
  ['parcours', 'Parcours'],
  ['contact', 'Contact'],
]

export default function Header({ onToggleTheme }) {
  return (
    <header>
      <div className="wrap">
        <nav>
          <a className="logo" href="#top">{profile.shortName}</a>
          <ul>
            {links.map(([id, label]) => (
              <li key={id}><a href={`#${id}`}>{label}</a></li>
            ))}
          </ul>
          <button id="theme" onClick={onToggleTheme} aria-label="Changer de thème">◐</button>
        </nav>
      </div>
    </header>
  )
}
