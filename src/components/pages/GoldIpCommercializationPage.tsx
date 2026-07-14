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
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
