import { profile, socials } from "../data/portfolio";

const profileFacts = [
  { label: "Name", value: profile.name },
  { label: "Profile", value: profile.title },
  { label: "Email", value: socials.email },
  { label: "Phone", value: profile.phone },
].filter((fact) => fact.value);

export default function About() {
  const paragraphs = Array.isArray(profile.about)
    ? profile.about.filter(Boolean)
    : [];
  const profileColumnClass = paragraphs.length > 0 ? "col-md-6" : "col-12";
  const aboutColumnClass = profileFacts.length > 0 ? "col-md-6" : "col-12";

  return (
    <section id="about" className="about section">
      <div className="container" data-aos="fade-up">
        <div className="row gy-4">
          <div className={profileColumnClass}>
            <div className="row justify-content-between gy-4">
              <div className="col-lg-5">
                <img
                  src={
                    profile.image || "/images/blazzer-passport.jpeg"
                  }
                  className="img-fluid profile-image"
                  alt={
                    profile.name
                      ? `${profile.name} portrait`
                      : "Profile portrait"
                  }
                  loading="lazy"
                />
              </div>
              {profileFacts.length > 0 && (
                <div className="col-lg-7 about-info">
                  {profileFacts.map(({ label, value }) => (
                    <p key={label}>
                      <strong>{label}: </strong>
                      {label === "Email" ? (
                        <a href={`mailto:${value}`}>{value}</a>
                      ) : (
                        <span>{value}</span>
                      )}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {paragraphs.length > 0 && (
            <div className={`${aboutColumnClass} about-me`}>
              <h4>About me</h4>
              {paragraphs.map((paragraph, index) => (
                <p key={`${index}-${paragraph}`}>{paragraph}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
