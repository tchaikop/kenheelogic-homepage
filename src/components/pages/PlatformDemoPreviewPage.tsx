import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function PlatformDemoPreviewPage() {
  return (
    <div className="page-shell premium-ip-page platform-demo-preview-page" id="top">
      <Header />
      <main>
        <section className="platform-demo-stage-section" aria-labelledby="platform-preview-title">
          <div className="platform-demo-stage-heading">
            <a className="premium-ip-back-link" href="/">
              ← 홈으로 돌아가기
            </a>
            <div>
              <p className="eyebrow">Patent Automation Platform</p>
              <h1 id="platform-preview-title">특허 자동화 플랫폼 시연페이지</h1>
              <p>
                실제 구축된 플랫폼 화면을 보여주되, 입력·버튼 실행·결과 생성은 프리미엄 전용으로 비활성화합니다.
              </p>
            </div>
          </div>

          <div className="platform-live-preview">
            <div className="platform-live-address-mask">
              <span>Premium Protected Preview</span>
              <strong>프리미엄 회원 전용 시연 화면</strong>
            </div>
            <iframe
              src="https://tchaikop-aipatent.netlify.app/"
              title="캔히로직 특허 자동화 플랫폼 시연 화면"
              loading="eager"
            />
            <div className="platform-interaction-shield" aria-hidden="true" />
            <div className="platform-center-lock" role="note">
              <p className="eyebrow">Premium Demo</p>
              <h2>프리미엄 회원 전용 코너</h2>
              <p>
                실제 플랫폼은 확인할 수 있습니다. 입력, 버튼 클릭, 결과 생성은 비활성화되어 있습니다.
              </p>
              <a href="/" className="platform-center-home-link">
                홈으로 돌아가기
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}