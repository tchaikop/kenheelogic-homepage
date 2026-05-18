import { contactInfo } from '../../data/contact';

export function ContactSection() {
  return (
    <section className="section contact-section" id={contactInfo.sectionId} aria-labelledby="contact-title">
      <p className="eyebrow">{contactInfo.eyebrow}</p>
      <h2 id="contact-title">{contactInfo.title}</h2>
      <p className="section-description">{contactInfo.description}</p>
      <div className="contact-card">
        <span>{contactInfo.emailLabel}</span>
        <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
        <p>{contactInfo.notice}</p>
      </div>
    </section>
  );
}
