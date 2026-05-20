import { collaboration } from '../../data/collaboration';

export function CollaborationSection() {
  return (
    <section className="section collaboration-journey-section" id={collaboration.sectionId} aria-labelledby="collaboration-title">
      <div className="collaboration-hero-copy">
        <p className="eyebrow">{collaboration.eyebrow}</p>
        <h2 id="collaboration-title">{collaboration.title}</h2>
        <p className="section-description">{collaboration.description}</p>
        <a className="collaboration-main-cta" href="#contact">
          {collaboration.cta} →
        </a>
      </div>

      <div className="collaboration-flow" aria-label="캔히로직 협업 흐름">
        {collaboration.flow.map((item) => (
          <article className="collaboration-flow-card" key={item.step}>
            <span>{item.step}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>

      <div className="collaboration-partner-strip" aria-label="협업 가능 영역">
        {collaboration.partners.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </section>
  );
}
