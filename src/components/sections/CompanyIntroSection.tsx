import { companyIntro } from '../../data/companyIntro';

export function CompanyIntroSection() {
  return (
    <section className="section company-intro-section" id={companyIntro.sectionId} aria-labelledby="company-title">
      <div className="section-heading company-intro-heading">
        <p className="eyebrow">{companyIntro.eyebrow}</p>
        <h2 id="company-title">{companyIntro.title}</h2>
        <p>{companyIntro.description}</p>
      </div>

      <div className="company-card-grid" aria-label="캔히로직 주요 운영 영역">
        {companyIntro.cards.map((card) => (
          <article className={`company-card${card.featured ? ' featured' : ''}`} key={card.title}>
            <div className="company-card-topline">
              <span className="company-card-number">{card.number}</span>
              <span className="company-card-icon" aria-hidden="true">{card.icon}</span>
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
