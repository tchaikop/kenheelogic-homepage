import { ipRoadmap } from '../../data/ipRoadmap';

export function IPRoadmapSection() {
  return (
    <section className="section" id={ipRoadmap.sectionId} aria-labelledby="roadmap-title">
      <p className="eyebrow">{ipRoadmap.eyebrow}</p>
      <h2 id="roadmap-title">{ipRoadmap.title}</h2>
      <div className="roadmap-grid">
        {ipRoadmap.steps.map((step) => (
          <article className="card roadmap-card" key={step.phase}>
            <span className="phase">{step.phase}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
