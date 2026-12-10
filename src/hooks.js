import { useEffect, useState } from 'react'

const read = () => {
  try { return localStorage.getItem('theme') } catch { return null }
}

export function useTheme() {
  const [theme, setTheme] = useState(read)

  useEffect(() => {
    const root = document.documentElement
    if (theme) root.dataset.theme = theme
    else delete root.dataset.theme
  }, [theme])

  const toggle = () => {
    const dark = theme
      ? theme === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches
    const next = dark ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch { /* stockage indisponible */ }
  }
  return [theme, toggle]
}

// Ajoute la classe "in" quand l'élément entre dans l'écran (animation d'apparition)
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export const asset = (name) => `${import.meta.env.BASE_URL}${name}`
