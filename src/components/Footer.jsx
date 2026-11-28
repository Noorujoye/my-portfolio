import { profile, socials } from '../data/portfolio'

const links = [
  { label: 'GitHub', href: socials.github, icon: 'bi-github' },
  { label: 'LinkedIn', href: socials.linkedin, icon: 'bi-linkedin' },
  { label: 'X', href: socials.twitter, icon: 'bi-twitter-x' },
  { label: 'Email', href: socials.email ? `mailto:${socials.email}` : '', icon: 'bi-envelope' },
].filter((link) => link.href)

export default function Footer() {
  return (
    <footer id="footer" className="footer accent-background">
      <div className="container">
        <div className="copyright text-center">
          <p>© <span>Copyright</span> <strong className="px-1">{profile.name || 'Portfolio'}</strong> <span>All Rights Reserved</span></p>
        </div>
        {links.length > 0 && (
          <div className="social-links d-flex justify-content-center">
            {links.map((link) => (
              <a key={link.label} href={link.href} aria-label={link.label} target={link.label === 'Email' ? undefined : '_blank'} rel={link.label === 'Email' ? undefined : 'noreferrer'}>
                <i className={`bi ${link.icon}`} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </footer>
  )
}
