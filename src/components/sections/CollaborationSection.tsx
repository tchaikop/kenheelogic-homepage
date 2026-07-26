import { collaboration } from '../../data/collaboration';

const collaborationMailUrl =
  'https://mail.google.com/mail/?view=cm&fs=1&to=kenheelogic%40gmail.com&su=%EC%BA%94%ED%9E%88%EB%A1%9C%EC%A7%81%20%ED%98%91%EC%97%85%20%EB%AC%B8%EC%9D%98';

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
          <a
            className="collaboration-main-cta"
            href={collaborationMailUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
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
