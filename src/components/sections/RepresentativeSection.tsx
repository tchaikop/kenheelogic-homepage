import { representativeGreeting } from '../../data/greeting';

export function RepresentativeSection() {
  return (
    <section className="section representative-section" id={representativeGreeting.sectionId} aria-labelledby="representative-title">
      <div className="representative-video-wrap">
        <video
          aria-label={representativeGreeting.videoAlt}
          autoPlay
          loop
          muted
          playsInline
          src={representativeGreeting.video}
        />
        <a className="representative-listen-button" href={representativeGreeting.video} target="_blank" rel="noreferrer">
          {representativeGreeting.listenLabel} ↗
        </a>
      </div>
      <div className="representative-copy">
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
