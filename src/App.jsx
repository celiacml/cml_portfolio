import { profile } from './data'
import { useTheme, useReveal } from './hooks'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Timeline from './components/Timeline'
import Contact from './components/Contact'

const year = new Date().getFullYear()

export default function App() {
  const [, toggleTheme] = useTheme()
  useReveal()

  return (
    <>
      <Header onToggleTheme={toggleTheme} />
      <main id="top">
        <div className="wrap">
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Timeline />
          <Contact />
        </div>
      </main>
      <footer>© {year} {profile.name} · Marseille</footer>
    </>
  )
}
