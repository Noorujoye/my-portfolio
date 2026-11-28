import { profile } from '../data/portfolio'

const labels = {
  problems: 'Problems solved',
  internships: 'Internships',
  coffees: 'Coffees',
}

export default function Stats() {
  const stats = Object.entries(profile.stats || {}).filter(([, value]) => value !== null && value !== undefined && value !== '')
  const statColumnClass = stats.length === 1 ? 'col-12' : stats.length === 2 ? 'col-lg-6 col-md-6' : stats.length === 3 ? 'col-lg-4 col-md-6' : 'col-lg-3 col-md-6'

  if (!stats.length) return null

  return (
    <section className="stats accent-background">
      <img src="/images/stats-bg.jpg" alt="" aria-hidden="true" loading="lazy" />
      <div className="container position-relative" data-aos="fade-up">
        <div className="row gy-4">
          {stats.map(([key, value]) => (
            <div className={statColumnClass} key={key}>
              <div className="stats-item text-center w-100 h-100">
                <span>{value}</span>
                <p>{labels[key] || key.replace(/([A-Z])/g, ' $1')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
