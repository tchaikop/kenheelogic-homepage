import { collaboration } from '../../data/collaboration';

export function CollaborationSection() {
  return (
    <section className="section split-section" id={collaboration.sectionId} aria-labelledby="collaboration-title">
      <div>
        <p className="eyebrow">{collaboration.eyebrow}</p>
        <h2 id="collaboration-title">{collaboration.title}</h2>
        <p className="section-description">{collaboration.description}</p>
      </div>
      <div className="collaboration-list">
        {collaboration.items.map((item) => (
          <article className="mini-card" key={item}>{item}</article>
        ))}
      </div>
    </section>
  );
}
