import { useMenu } from '../context/MenuContext'

const navItems = [
  ['services', 'Services'], ['about', 'About'], ['offers', 'Offers'],
  ['gallery', 'Gallery'], ['branches', 'Branches'], ['reviews', 'Reviews'], ['booking', 'Book Now'],
]

export default function MobileMenu() {
  const { isOpen, closeMenu } = useMenu()

  const handleNav = (id) => {
    closeMenu()
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300)
  }

  return (
    <div className={`mob-overlay${isOpen ? ' open' : ''}`} aria-hidden={!isOpen}>
      <button className="mob-close" onClick={closeMenu} aria-label="Close menu">&#x2715;</button>
      <ul className="mob-links">
        {navItems.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} onClick={(e) => { e.preventDefault(); handleNav(id) }}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <div className="mob-phones">
        <a href="tel:03018666055">0301 8666055 — D Ground</a>
        <a href="tel:03068666055">0306 8666055 — Canal</a>
      </div>
    </div>
  )
}
