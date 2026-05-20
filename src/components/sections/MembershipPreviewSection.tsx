import { membershipBenefits, membershipCheckoutPath, membershipIntro } from '../../data/membership';

export function MembershipPreviewSection() {
  return (
    <section className="section" id={membershipIntro.sectionId} aria-labelledby="membership-title">
      <div className="section-heading membership-heading-row">
        <div>
          <p className="eyebrow">{membershipIntro.eyebrow}</p>
          <h2 id="membership-title">{membershipIntro.title}</h2>
          <p>{membershipIntro.description}</p>
        </div>
        <a className="membership-main-cta" href={membershipCheckoutPath}>
          {membershipIntro.cta} →
        </a>
      </div>
      <div className="membership-benefit-grid">
        {membershipBenefits.map((benefit) => (
          <article className="membership-benefit-card" key={benefit.id}>
            <span>{benefit.label}</span>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
