import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function PlatformDemoPreviewPage() {
  return (
    <div className="page-shell premium-ip-page platform-demo-preview-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero">
          <a className="premium-ip-back-link" href="/">
            ← 홈으로 돌아가기
          </a>
          <p className="eyebrow">Patent Automation Platform</p>
          <h1>특허 자동화 플랫폼 시연페이지</h1>
          <p className="premium-ip-lead">
            캔히로직이 실제로 구축한 특허 자동화 플랫폼 화면을 프리미엄 전용 시연 형태로 보여주는 공간입니다. 화면은 확인할 수 있지만 입력·버튼 실행·결과 생성은 비활성화되어 있습니다.
          </p>
        </section>

        <section className="section" aria-labelledby="platform-preview-title">
          <PremiumPreviewFrame previewKey="platformDemo" clearPreview>
            <div className="platform-live-preview" id="platform-preview-title">
              <div className="platform-live-address-mask">
                <span>Premium Protected Preview</span>
                <strong>플랫폼 원본 주소는 프리미엄 회원 전용으로 보호됩니다</strong>
              </div>
              <iframe
                src="https://tchaikop-aipatent.netlify.app/"
                title="캔히로직 특허 자동화 플랫폼 시연 화면"
                loading="lazy"
              />
              <div className="platform-interaction-shield" aria-hidden="true" />
              <div className="platform-center-lock" role="note">
                <p className="eyebrow">Premium Demo</p>
                <h2>프리미엄 회원 전용 시연 화면</h2>
                <p>
                  실제 플랫폼 화면은 공개하되, 입력·버튼 클릭·결과 생성은 비활성화되어 있습니다.
                </p>
              </div>
            </div>
          </PremiumPreviewFrame>
        </section>
      </main>
      <Footer />
    </div>
  );
}