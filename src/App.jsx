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
const hasResume = Boolean(education && Object.values(education).some(Boolean)) || hasItems(experience) || hasItems(certifications)
const hasStats = profile.stats && Object.values(profile.stats).some((value) => value !== null && value !== undefined && value !== '')
const hasContact = Boolean(profile.contactMessage || socials.email || socials.github || socials.linkedin || socials.twitter)

const navigation = [
  { name: 'Home', href: '#hero', visible: true },
  { name: 'About', href: '#about', visible: hasProfileDetails },
  { name: 'Resume', href: '#resume', visible: hasResume },
  { name: 'Skills', href: '#services', visible: hasItems(skills) },
  { name: 'Portfolio', href: '#portfolio', visible: hasItems(projects) },
  { name: 'Contact', href: '#contact', visible: hasContact },
].filter((item) => item.visible)

function App() {
  return (
    <>
      <Navbar links={navigation} />
      <main>
        <Hero hasProjects={hasItems(projects)} />
        {hasProfileDetails && <About />}
        {hasResume && <Experience />}
        {hasItems(skills) && <Skills />}
        {hasStats && <Stats />}
        {hasItems(projects) && <Projects />}
        {hasContact && <Contact />}
      </main>
      <Footer />
    </>
  )
}

export default App
