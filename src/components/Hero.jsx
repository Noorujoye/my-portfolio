import { profile, socials } from '../data/portfolio'

const socialLinks = [
  { label: 'GitHub', href: socials.github, icon: 'bi-github' },
  { label: 'LinkedIn', href: socials.linkedin, icon: 'bi-linkedin' },
  { label: 'X', href: socials.twitter, icon: 'bi-twitter-x' },
  { label: 'Email', href: socials.email ? `mailto:${socials.email}` : '', icon: 'bi-envelope' },
].filter((link) => link.href)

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
        <h2>{profile.name || 'Your Name'}</h2>
        {profile.title && <p><span>{profile.title}</span></p>}
        {profile.tagline && <p className="hero-tagline">{profile.tagline}</p>}
        <div className="hero-actions d-flex flex-wrap justify-content-center gap-3 mt-4">
          {hasProjects && <a className="btn btn-primary" href="#portfolio">View my work</a>}
          {profile.resumeLink && profile.resumeLink !== '#' && (
            <a className="btn btn-outline-light" href={profile.resumeLink} target="_blank" rel="noreferrer">
              View resume
            </a>
          )}
        </div>
        {socialLinks.length > 0 && (
          <div className="hero-socials d-flex justify-content-center gap-3 mt-4">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label} target={link.label === 'Email' ? undefined : '_blank'} rel={link.label === 'Email' ? undefined : 'noreferrer'}>
                <i className={`bi ${link.icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
