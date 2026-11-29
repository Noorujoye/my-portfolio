import { profile } from '../data/portfolio'

export default function Hero({ hasProjects }) {
  return (
    <section id="hero" className="hero dark-background">
      <img
        src="/images/hero-img.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
      />
      <div className="container d-flex flex-column align-items-center justify-content-center text-center">
        <h1 className="hero-title">{profile.name || 'Your Name'}</h1>
        {profile.title && <p className="hero-subtitle"><span>{profile.title}</span></p>}
        {profile.tagline && <p className="hero-tagline">{profile.tagline}</p>}
        <div className="hero-actions d-flex flex-wrap justify-content-center gap-3 mt-4">
          {hasProjects && <a className="btn btn-primary" href="#projects">View my work</a>}
          {profile.resumeLink && profile.resumeLink !== '#' && (
            <a className="btn btn-outline-light" href={profile.resumeLink} target="_blank" rel="noreferrer">
              View resume
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
