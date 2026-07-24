import { useAuth } from '../../auth/AuthProvider';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';
import { BackToPreviousLink } from '../navigation/BackToPreviousLink';

export function PlatformDemoPreviewPage() {
  const { canAccessPremium } = useAuth();

  return (
    <div className="page-shell premium-ip-page platform-demo-preview-page" id="top">
      <Header />
      <main>
        <section className="platform-demo-stage-section" aria-label="캔히로직 IP 전략 플랫폼 화면">
          <div className="platform-live-preview">
            <iframe
              src="https://kenheelogic-ip-platform.netlify.app/"
              title="캔히로직 IP 전략 플랫폼"
              loading="eager"
            />
            {!canAccessPremium && (
              <>
                <div className="platform-interaction-shield" aria-hidden="true" />
                <div className="platform-center-lock" role="note">
                  <h1>프리미엄 전용</h1>
                  <BackToPreviousLink fallbackHref="/#ip-engine-core" className="platform-center-home-link" />
                </div>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
