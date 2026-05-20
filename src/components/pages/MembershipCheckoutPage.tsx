import { membershipPlans } from '../../data/membership';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function MembershipCheckoutPage() {
  const params = new URLSearchParams(window.location.search);
  const selectedPlanId = params.get('plan') === 'yearly' ? 'yearly' : 'monthly';
  const selectedPlan = membershipPlans.find((plan) => plan.id === selectedPlanId) ?? membershipPlans[0];

  return (
    <div className="page-shell premium-ip-page membership-checkout-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero membership-checkout-hero">
          <a className="premium-ip-back-link" href="/">
            ← 홈으로 돌아가기
          </a>
          <p className="eyebrow">Membership Checkout Preview</p>
          <h1>프리미엄 멤버십 결제 안내</h1>
          <p className="premium-ip-lead">
            현재 화면은 실제 결제가 아닌 결제 구조 시연용 페이지입니다. 향후 회원가입, 로그인, 결제, 구독 관리, 탈퇴 및 환불 안내를 연결해 프리미엄 회원 전용 콘텐츠 접근 권한을 부여할 예정입니다.
          </p>
        </section>

        <section className="section membership-checkout-layout" aria-labelledby="checkout-plan-title">
          <div className="membership-checkout-main">
            <p className="eyebrow">Selected Plan</p>
            <h2 id="checkout-plan-title">{selectedPlan.name}</h2>
            <p>{selectedPlan.description}</p>
            <div className="membership-checkout-price">{selectedPlan.price}</div>
            <p className="membership-checkout-period">{selectedPlan.period}</p>
            <ul className="check-list compact">
              {selectedPlan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <button className="membership-disabled-button" type="button" disabled>
              결제 기능 준비 중
            </button>
          </div>

          <aside className="membership-account-preview" aria-label="회원 계정 상태 미리보기">
            <div className="membership-user-pill">
              <span className="membership-avatar">K</span>
              <div>
                <strong>회원 계정</strong>
                <p>Google 또는 이메일 계정 연동 예정</p>
              </div>
            </div>
            <div className="membership-status-box">
              <span>현재 상태</span>
              <strong>프리미엄 회원 예정</strong>
              <p>결제 완료 후 계정 메뉴에서 구독 상태, 결제 수단, 영수증, 해지 안내를 확인할 수 있도록 설계합니다.</p>
            </div>
          </aside>
        </section>

        <section className="section membership-policy-preview" aria-labelledby="membership-policy-title">
          <div className="section-heading">
            <p className="eyebrow">Customer Guide</p>
            <h2 id="membership-policy-title">고객 안내 구조</h2>
            <p>
              정식 운영 단계에서는 로그인한 회원의 계정 영역에 멤버십 상태, 결제 내역, 구독 변경, 해지, 문의 접수, 환불 안내를 제공할 예정입니다.
            </p>
          </div>
          <div className="membership-guide-grid">
            <article><strong>구독 관리</strong><span>월간·연간 요금제 변경</span></article>
            <article><strong>결제 내역</strong><span>영수증·결제수단 확인</span></article>
            <article><strong>해지 안내</strong><span>다음 결제 전 구독 해지</span></article>
            <article><strong>회원 문의</strong><span>계정 기반 1:1 상담 접수</span></article>
          </div>
          <a className="premium-ip-bottom-link" href="/">
            홈으로 돌아가기 →
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
