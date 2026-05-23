import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

export function PlatformDemoPreviewPage() {
  return (
    <div className="page-shell premium-ip-page platform-demo-preview-page" id="top">
      <Header />
      <main>
        <section className="platform-demo-stage-section" aria-label="특허 자동화 플랫폼 시연 화면">
          <div className="platform-live-preview">
            <iframe
              src="https://tchaikop-aipatent.netlify.app/"
              title="캔히로직 특허 자동화 플랫폼 시연 화면"
              loading="eager"
            />
            <div className="platform-interaction-shield" aria-hidden="true" />
            <div className="platform-center-lock" role="note">
              <h1>프리미엄 회원 전용 코너</h1>
              <BackToPreviousLink fallbackHref="/#ip-engine-core" className="platform-center-home-link" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
