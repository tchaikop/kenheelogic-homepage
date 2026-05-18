import { membershipIntro, membershipPlans } from '../../data/membership';

export function MembershipPreviewSection() {
  return (
    <section className="section" id={membershipIntro.sectionId} aria-labelledby="membership-title">
      <div className="section-heading">
        <p className="eyebrow">{membershipIntro.eyebrow}</p>
        <h2 id="membership-title">{membershipIntro.title}</h2>
        <p>{membershipIntro.description}</p>
      </div>
      <div className="card-grid two-column">
        {membershipPlans.map((plan) => (
          <article className="card membership-card" key={plan.id}>
            <div className="card-meta">
              <span>{plan.priceLabel}</span>
              <span>{plan.status === 'available' ? '무료회원 이상' : '유료회원 안내'}</span>
            </div>
            <h3>{plan.name}</h3>
            <p>{plan.description}</p>
            <ul className="check-list compact">
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
