import { membershipPlans } from '../../data/membership';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

const packageInquiryGmailUrl =
  'https://mail.google.com/mail/?view=cm&fs=1&to=kenheelogic@gmail.com&su=AI%20%EA%B3%A8%EB%AA%A9%ED%8A%B9%ED%97%88%20%ED%8C%A8%ED%82%A4%EC%A7%80%20%EC%83%81%EB%8B%B4%20%EB%AC%B8%EC%9D%98';

export function MembershipCheckoutPage() {
  return (
    <div className="page-shell premium-ip-page membership-checkout-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero membership-checkout-hero">
          <BackToPreviousLink fallbackHref="/#membership" className="premium-ip-back-link" />
          <p className="eyebrow">Premium IP Package</p>
          <h1>AI 골목특허 출원·매각 준비 패키지</h1>
          <p className="premium-ip-lead">
            AI로 돈 되는 골목특허 후보를 찾고, 명세서 자동화로 출원 준비자료를 만들며, 출원번호를 기반으로 기업 제안과 매각 준비까지 연결하는 실전형 IP 패키지입니다.
          </p>
        </section>

        <section className="section membership-package-section" aria-labelledby="checkout-plan-title">
          <div className="section-heading checkout-heading">
            <p className="eyebrow">Choose Your Package</p>
            <h2 id="checkout-plan-title">패키지 선택</h2>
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
                <a className="membership-inquiry-button" href={packageInquiryGmailUrl} target="_blank" rel="noreferrer">
                  상담 문의하기
                </a>
              </article>
            ))}
          </div>

          <div className="premium-package-notice">
            <strong>안내</strong>
            <p>
              특허 등록, 매각, 라이선싱 수익을 보장하지 않습니다. 캔히로직은 AI 기반 IP 후보 발굴, 명세서 초안, 출원 준비자료, 매각 제안자료 구성을 지원합니다. 관납료, 변리사 검토, 도면 제작, 번역, 외부 전문가 비용은 별도입니다.
            </p>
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
