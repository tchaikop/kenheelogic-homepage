import { contactInfo } from '../../data/contact';

export function ContactSection() {
  return (
    <section className="section contact-section" id={contactInfo.sectionId} aria-labelledby="contact-title">
      <p className="eyebrow" id="contact-title">{contactInfo.eyebrow}</p>
      <div className="contact-card">
        <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
      </div>
    </section>
  );
}
