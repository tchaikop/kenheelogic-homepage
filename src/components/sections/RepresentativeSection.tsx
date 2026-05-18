import { representativeGreeting } from '../../data/greeting';

export function RepresentativeSection() {
  return (
    <section className="section representative-section" id={representativeGreeting.sectionId} aria-labelledby="representative-title">
      <div className="representative-photo-wrap">
        <img src={representativeGreeting.image} alt={representativeGreeting.imageAlt} />
      </div>
      <div>
        <p className="eyebrow">{representativeGreeting.eyebrow}</p>
        <h2 id="representative-title">{representativeGreeting.title}</h2>
        <p className="representative-name">
          {representativeGreeting.representativeName} {representativeGreeting.representativeTitle}
        </p>
        {representativeGreeting.message.map((paragraph) => (
          <p className="section-description" key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
