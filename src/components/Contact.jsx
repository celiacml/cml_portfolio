import { profile } from '../data'
import { asset } from '../hooks'

export default function Contact() {
  return (
    <section id="contact" className="contact reveal">
      <h2>I'm interested in how things work and how to secure them.
        Let's talk !</h2>
      <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="socials">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </section>
  )
}
