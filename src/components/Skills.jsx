import { skills } from '../data/portfolio'

export default function Skills() {
  const categories = Array.isArray(skills) ? skills.filter((category) => category && (category.title || category.items?.length)) : []
  const categoryColumnClass = categories.length === 4 ? 'col-lg-3 col-md-6' : 'col-lg-4 col-md-6'

  if (!categories.length) return null

  return (
    <section id="services" className="services section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Skills</h2>
        <p>A selection of tools and technologies I work with.</p>
      </div>

      <div className="container">
        <div className="row gy-4">
          {categories.map((category, index) => {
            const items = Array.isArray(category.items) ? category.items.filter(Boolean) : []
            return (
              <div className={categoryColumnClass} data-aos="fade-up" data-aos-delay={Math.min(index * 100, 500)} key={category.title || index}>
                <article className="service-item h-100">
                  {category.icon && <div className="icon" aria-hidden="true">{category.icon}</div>}
                  {category.title && <h3>{category.title}</h3>}
                  {items.length > 0 && <p>{items.join(' · ')}</p>}
                </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
