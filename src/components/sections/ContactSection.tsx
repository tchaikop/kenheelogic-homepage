import { contactInfo } from '../../data/contact';

export function ContactSection() {
  return (
    <section className="section contact-section" id={contactInfo.sectionId} aria-labelledby="contact-title">
      <p className="eyebrow">{contactInfo.eyebrow}</p>
      <h2 id="contact-title">{contactInfo.title}</h2>
      <div className="contact-card">
        <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
      </div>
    </section>
  );
}
