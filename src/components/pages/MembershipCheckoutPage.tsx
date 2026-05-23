import { membershipPlans } from '../../data/membership';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

export function MembershipCheckoutPage() {
  return (
    <div className="page-shell premium-ip-page membership-checkout-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero membership-checkout-hero">
          <BackToPreviousLink fallbackHref="/#membership" className="premium-ip-back-link" />
          <p className="eyebrow">Membership</p>
          <h1>IP 수익화 동행 멤버십</h1>
          <p className="premium-ip-lead">
            월간 또는 연간 멤버십을 선택하면 캔히로직의 IP 자산, 신규 후보 지형, 명세서 자동화 흐름, 라이선싱·매각 검토 자료를 순차적으로 열람할 수 있습니다.
          </p>
        </section>

        <section className="section" aria-labelledby="checkout-plan-title">
          <div className="section-heading checkout-heading">
            <p className="eyebrow">Choose Your Plan</p>
            <h2 id="checkout-plan-title">요금제 선택</h2>
            <p>현재는 실제 결제 전 단계의 시연 화면입니다. 정식 운영 시 로그인, 결제수단 등록, 영수증, 구독 관리 기능이 연결됩니다.</p>
          </div>

          <div className="membership-pricing-grid checkout-pricing-grid">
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
                <button className="membership-disabled-button" type="button" disabled>
                  결제 준비 중
                </button>
              </article>
            ))}
          </div>

          <BackToPreviousLink fallbackHref="/#membership" className="premium-ip-bottom-link">
            이전 화면으로 돌아가기 →
          </BackToPreviousLink>
        </section>
      </main>
      <Footer />
    </div>
  );
}
