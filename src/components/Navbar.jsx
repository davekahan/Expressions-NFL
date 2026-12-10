import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Registrations', 'registrations'],
  ['Event Details', 'event-details'],
  ['Rules', 'rules'],
  ['Contact', 'contact'],
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false)
    }

    document.body.classList.add('menu-open')
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.body.classList.remove('menu-open')
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const goTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} aria-label="Primary navigation">
      <button className="brand" type="button" onClick={() => goTo('home')} aria-label="Go to home">
        <img className="brand-logo" src="/images/expressions-logo.png" alt="Expressions – The Fun Club logo" />
        <span className="brand-text"><strong>Expressions</strong><small>The Fun Club</small></span>
      </button>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <div id="mobile-navigation" className={`nav-links ${open ? 'nav-links--open' : ''}`}>
        {links.map(([label, id]) => (
          <button type="button" key={id} onClick={() => goTo(id)}>{label}</button>
        ))}
      </div>
    </nav>
  )
}
