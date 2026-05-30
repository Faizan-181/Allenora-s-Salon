import { useState, useEffect } from 'react'
import { useMenu } from '../context/MenuContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { openMenu } = useMenu()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollTo('home') }}>
          Alle<span>'nora</span> Annie's
        </a>

        <ul className="nav-links">
          {[['services','Services'],['about','About'],['gallery','Gallery'],['branches','Branches'],['reviews','Reviews']].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollTo(id) }}>{label}</a>
            </li>
          ))}
          <li>
            <a href="#booking" className="nav-cta" onClick={(e) => { e.preventDefault(); scrollTo('booking') }}>
              Book Now
            </a>
          </li>
        </ul>

        <button className="hamburger" onClick={openMenu} aria-label="Open menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
