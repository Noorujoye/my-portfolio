import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Navbar({ links }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-active', open)
    return () => document.body.classList.remove('mobile-nav-active')
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header id="header" className="header sticky-top d-flex align-items-center">
      <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <a href="#hero" className="logo d-flex align-items-center">
          <h1 className="sitename">{profile.name || 'Portfolio'}</h1>
        </a>

        <nav id="navmenu" className="navmenu" aria-label="Main navigation">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu}>{link.name}</a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mobile-nav-toggle d-xl-none btn btn-link"
            onClick={() => setOpen((isOpen) => !isOpen)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="navmenu"
          >
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
        </nav>
      </div>
    </header>
  )
}
