import { membershipBenefits, membershipCheckoutPath, membershipIntro } from '../../data/membership';

export function MembershipPreviewSection() {
  return (
    <section className="section membership-compact-section" id={membershipIntro.sectionId} aria-labelledby="membership-title">
      <div className="membership-compact-shell">
        <div className="membership-compact-copy">
          <p className="eyebrow">{membershipIntro.eyebrow}</p>
          <h2 id="membership-title">{membershipIntro.title}</h2>
          <p className="membership-compact-lead">{membershipIntro.description}</p>

          <div className="membership-compact-benefits">
            {membershipBenefits.map((benefit) => (
              <article className="membership-compact-benefit" key={benefit.id}>
                <span>{benefit.label}</span>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            ))}
          </div>

          <a className="membership-main-cta membership-red-cta" href={membershipCheckoutPath}>
            {membershipIntro.cta} →
          </a>
        </div>

        <div className="membership-compact-visual" aria-hidden="true">
          <div className="membership-ip-emblem">
            <span className="emblem-doc" />
            <span className="emblem-core">IP</span>
            <span className="emblem-rise" />
          </div>
          <strong>IP 후보 → 자동화 → 수익화</strong>
        </div>
      </div>
    </section>
  );
}
