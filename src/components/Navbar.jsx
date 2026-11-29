import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Navbar({ links }) {
  const [open, setOpen] = useState(false)
  const [activeHref, setActiveHref] = useState(links[0]?.href || '#hero')

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-active', open)
    return () => document.body.classList.remove('mobile-nav-active')
  }, [open])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1200) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)
    if (!sections.length || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [links])

  const closeMenu = () => setOpen(false)

  return (
    <header id="header" className="header sticky-top d-flex align-items-center">
      <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <a href="#hero" className="logo d-flex align-items-center">
          <span className="sitename">{profile.name || 'Portfolio'}</span>
        </a>

        <nav id="navmenu" className="navmenu" aria-label="Main navigation">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={activeHref === link.href ? 'active' : undefined}
                  onClick={() => {
                    setActiveHref(link.href)
                    closeMenu()
                  }}
                >
                  {link.name}
                </a>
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
