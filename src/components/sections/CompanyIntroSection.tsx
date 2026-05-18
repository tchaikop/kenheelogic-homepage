import { companyIntro } from '../../data/companyIntro';

export function CompanyIntroSection() {
  return (
    <section className="section split-section" id={companyIntro.sectionId} aria-labelledby="company-title">
      <div>
        <p className="eyebrow">{companyIntro.eyebrow}</p>
        <h2 id="company-title">{companyIntro.title}</h2>
      </div>
      <div>
        <p className="section-description">{companyIntro.description}</p>
        <ul className="check-list">
          {companyIntro.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
