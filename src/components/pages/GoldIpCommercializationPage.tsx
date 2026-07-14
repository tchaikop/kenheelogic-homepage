import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

export function GoldIpCommercializationPage() {
  return (
    <div className="page-shell gold-case-page" id="top">
      <Header />
      <main>
        <section className="gold-case-frame-section" aria-label="캔히로직 첫 사업화 사례">
          <div className="gold-case-frame-header">
            <div>
              <p className="eyebrow">KenheeLogic Commercialization Case</p>
              <h1>첫 사업화 사례</h1>
              <p>캔히로직의 가짜금 감별 관련 특허출원 기반 공개 사업화 사례입니다.</p>
            </div>
            <BackToPreviousLink fallbackHref="/#company" className="gold-case-back-link" />
          </div>

          <div className="gold-case-live-frame">
            <iframe
              src="https://kenheelogic-gold.tchaikop.chatgpt.site/"
              title="캔히로직 첫 사업화 사례"
              loading="eager"
              allow="fullscreen"
            />
          </div>

          <div className="gold-case-bottom-return-box">
            <div>
              <p>가짜금 감별 기술 사업화 플랫폼을 확인했습니다.</p>
              <strong>이전 화면으로 돌아가 캔히로직 홈페이지를 계속 볼 수 있습니다.</strong>
            </div>
            <BackToPreviousLink fallbackHref="/#company" className="gold-case-bottom-return-link" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
