import { membershipIntro, membershipPlans } from '../../data/membership';

export function MembershipPreviewSection() {
  return (
    <section className="section" id={membershipIntro.sectionId} aria-labelledby="membership-title">
      <div className="section-heading">
        <p className="eyebrow">{membershipIntro.eyebrow}</p>
        <h2 id="membership-title">{membershipIntro.title}</h2>
        <p>{membershipIntro.description}</p>
      </div>
      <div className="membership-pricing-grid">
        {membershipPlans.map((plan) => (
          <article className={`membership-pricing-card${plan.highlighted ? ' highlighted' : ''}`} key={plan.id}>
            <div className="membership-plan-topline">
              <span>{plan.badge}</span>
              <strong>{plan.period}</strong>
            </div>
            <h3>{plan.name}</h3>
            <p>{plan.description}</p>
            <div className="membership-price">{plan.price}</div>
            <ul className="check-list compact">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a className="membership-plan-cta" href={plan.href}>
              {plan.cta} →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
