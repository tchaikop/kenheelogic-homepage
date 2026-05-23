import { contactInfo } from '../../data/contact';

export function ContactSection() {
  return (
    <section className="section contact-section" id={contactInfo.sectionId} aria-labelledby="contact-title">
      <h2 className="contact-heading" id="contact-title">CONTACT</h2>
      <div className="contact-card">
        <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
      </div>
    </section>
  );
}
