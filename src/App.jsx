import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Stats from './components/Stats'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { certifications, experience, profile, projects, skills, education, socials } from './data/portfolio'

const hasItems = (value) => Array.isArray(value) && value.length > 0
const hasProfileDetails = hasItems(profile.about) || Boolean(profile.name || profile.title)
const hasExperience = Boolean(education && Object.values(education).some(Boolean)) || hasItems(experience) || hasItems(certifications)
const hasStats = profile.stats && Object.values(profile.stats).some((value) => value !== null && value !== undefined && value !== '')
const hasContact = Boolean(profile.contactMessage || socials.email || socials.github || socials.linkedin || socials.twitter)

const navigation = [
  { name: 'Home', href: '#hero', visible: true },
  { name: 'About', href: '#about', visible: hasProfileDetails },
  { name: 'Experience', href: '#experience', visible: hasExperience },
  { name: 'Skills', href: '#skills', visible: hasItems(skills) },
  { name: 'Projects', href: '#projects', visible: hasItems(projects) },
  { name: 'Contact', href: '#contact', visible: hasContact },
].filter((item) => item.visible)

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll('[data-aos]')
    if (!elements.length) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('aos-animate'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.getAttribute('data-aos-delay') || 0)
            if (delay > 0) {
              entry.target.style.transitionDelay = `${delay}ms`
            }
            entry.target.classList.add('aos-animate')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      document.body.classList.toggle('scrolled', y > 40)
      setShowScrollTop(y > 320)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <Navbar links={navigation} />
      <main>
        <Hero hasProjects={hasItems(projects)} />
        {hasProfileDetails && <About />}
        {hasExperience && <Experience />}
        {hasItems(skills) && <Skills />}
        {hasStats && <Stats />}
        {hasItems(projects) && <Projects />}
        {hasContact && <Contact />}
      </main>
      <Footer />
      <a
        href="#hero"
        className={`scroll-top d-flex align-items-center justify-content-center${showScrollTop ? ' active' : ''}`}
        aria-label="Scroll to top"
      >
        <i className="bi bi-arrow-up-short" aria-hidden="true" />
      </a>
    </>
  )
}

export default App
