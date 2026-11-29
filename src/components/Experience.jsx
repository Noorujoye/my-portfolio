import { certifications, education, experience } from '../data/portfolio'

const educationItems = education && Object.values(education).some(Boolean) ? [education] : []
const workItems = Array.isArray(experience) ? experience.filter(Boolean) : []
const certificationItems = Array.isArray(certifications)
  ? certifications.filter((item) => typeof item === 'string' ? item : item && item.title)
  : []
const columnClass = educationItems.length && workItems.length ? 'col-lg-6' : 'col-12'

export default function Experience() {
  return (
    <section id="experience" className="resume section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Experience</h2>
        <p>A snapshot of my education, internships, and certifications.</p>
      </div>

      <div className="container">
        <div className="row">
          {educationItems.length > 0 && (
            <div className={columnClass} data-aos="fade-up">
              <h3 className="resume-title">Education</h3>
              {educationItems.map((item, index) => (
                <article className="resume-item" key={`${item.degree || 'education'}-${index}`}>
                  {item.degree && <h4>{item.degree}</h4>}
                  {item.period && <h5>{item.period}</h5>}
                  {(item.college || item.university) && (
                    <p><em>{[item.college, item.university].filter(Boolean).join(' · ')}</em></p>
                  )}
                  {item.cgpa && <p>CGPA: {item.cgpa}</p>}
                </article>
              ))}
            </div>
          )}

          {workItems.length > 0 && (
            <div className={columnClass} data-aos="fade-up" data-aos-delay="100">
              <h3 className="resume-title">Professional Experience</h3>
              {workItems.map((item, index) => (
                <article className="resume-item" key={`${item.role || 'experience'}-${item.company || index}`}>
                  {item.role && <h4>{item.role}</h4>}
                  {item.period && <h5>{item.period}</h5>}
                  {(item.company || item.location || item.type) && (
                    <p><em>{[item.company, item.location, item.type].filter(Boolean).join(' · ')}</em></p>
                  )}
                  {Array.isArray(item.points) && item.points.length > 0 && (
                    <ul>
                      {item.points.filter(Boolean).map((point, pointIndex) => (
                        <li key={`${pointIndex}-${point}`}>{point}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        {certificationItems.length > 0 && (
          <div className="row mt-4">
            <div className="col-12">
              <h3 className="resume-title">Certifications</h3>
            </div>
            {certificationItems.map((item, index) => {
              const title = typeof item === 'string' ? item : item.title
              const url = typeof item === 'string' ? '' : item.url
              return (
                <div className="col-lg-6 col-md-6 mb-3" key={`${title}-${index}`}>
                  <article className="certificate-item h-100">
                    {url ? (
                      <a href={url} target="_blank" rel="noreferrer">
                        <span>{title}</span>
                        <span className="certificate-action">View certificate <i className="bi bi-box-arrow-up-right" aria-hidden="true" /></span>
                      </a>
                    ) : <span>{title}</span>}
                  </article>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
