import { profile, socials } from '../data/portfolio'

const contactLinks = [
  { label: 'Email', value: socials.email, href: socials.email ? `mailto:${socials.email}` : '', icon: 'bi-envelope' },
  { label: 'GitHub', value: socials.github, href: socials.github, icon: 'bi-github' },
  { label: 'LinkedIn', value: socials.linkedin, href: socials.linkedin, icon: 'bi-linkedin' },
  { label: 'X', value: socials.twitter, href: socials.twitter, icon: 'bi-twitter-x' },
].filter((item) => item.value && item.href)

export default function Contact() {
  if (!profile.contactMessage && contactLinks.length === 0) return null

  const columnClass = contactLinks.length === 1 ? 'col-12' : contactLinks.length === 2 ? 'col-lg-6 col-md-6' : contactLinks.length === 4 ? 'col-lg-3 col-md-6' : 'col-lg-4 col-md-6'

  return (
    <section id="contact" className="contact section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Contact</h2>
        {profile.contactMessage && <p>{profile.contactMessage}</p>}
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        {contactLinks.length > 0 && (
          <div className="info-wrap">
            <div className="row gy-4">
              {contactLinks.map((item) => (
                <div className={columnClass} key={item.label}>
                  <a className="info-item d-flex align-items-center" href={item.href} target={item.label === 'Email' ? undefined : '_blank'} rel={item.label === 'Email' ? undefined : 'noreferrer'}>
                    <i className={`bi ${item.icon}`} aria-hidden="true" />
                    <div>
                      <h3>{item.label}</h3>
                      <p>{item.value}</p>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
