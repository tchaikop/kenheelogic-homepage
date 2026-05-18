import { PatentCard } from '../cards/PatentCard';
import { patents, patentsIntro } from '../../data/patents';

export function PatentsSection() {
  return (
    <section className="section" id={patentsIntro.sectionId} aria-labelledby="patents-title">
      <div className="section-heading">
        <p className="eyebrow">{patentsIntro.eyebrow}</p>
        <h2 id="patents-title">{patentsIntro.title}</h2>
        <p>{patentsIntro.description}</p>
      </div>
      <div className="card-grid two-column">
        {patents.map((patent) => (
          <PatentCard key={patent.id} patent={patent} />
        ))}
      </div>
    </section>
  );
}
