import { collaboration } from '../../data/collaboration';

export function CollaborationSection() {
  return (
    <section className="section collaboration-journey-section" id={collaboration.sectionId} aria-labelledby="collaboration-title">
      <p className="eyebrow collaboration-eyebrow" id="collaboration-title">{collaboration.eyebrow}</p>

      <div className="collaboration-main-row">
        <div className="collaboration-image-card">
          <img src={collaboration.image.src} alt={collaboration.image.alt} />
        </div>

        <div className="collaboration-hero-copy">
          <span className="collaboration-gold-line" aria-hidden="true" />
          <p className="section-description">{collaboration.description}</p>
          <a className="collaboration-main-cta" href="#contact">
            {collaboration.cta} →
          </a>
        </div>
      </div>

      <div className="collaboration-flow" aria-label="캔히로직 협업 분야">
        {collaboration.flow.map((item) => (
          <article className="collaboration-flow-card" key={item.step}>
            <span>{item.step}</span>
            <h3>{item.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
