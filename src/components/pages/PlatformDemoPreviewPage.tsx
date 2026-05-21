import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

const demoSteps = [
  '아이디어 입력',
  '기술문제 분해',
  '청구항 방향 생성',
  '명세서 초안 정리',
];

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
            자연어 아이디어를 특허 가능한 권리 구조, 청구항 방향, 명세서 초안, 사업화 자료로 정리하는 프리미엄 플랫폼의 시연 공간입니다.
          </p>
        </section>

        <section className="section" aria-labelledby="platform-preview-title">
          <PremiumPreviewFrame previewKey="platformDemo">
            <div className="platform-console-preview" id="platform-preview-title">
              <div className="platform-console-sidebar">
                {demoSteps.map((step, index) => (
                  <div className="platform-console-step" key={step}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{step}</strong>
                  </div>
                ))}
              </div>
              <div className="platform-console-main">
                <div className="platform-console-input">
                  <span>기술 아이디어 입력</span>
                  <p>예: 생활형 장치, 피지컬 AI, 보안 게이트웨이, 센서 기반 분석 장치...</p>
                </div>
                <div className="platform-console-output-grid">
                  <article>
                    <strong>기술문제</strong>
                    <p>기존 방식의 한계와 해결해야 할 공백을 자동 분해합니다.</p>
                  </article>
                  <article>
                    <strong>해결수단</strong>
                    <p>구성요소, 제어 흐름, 데이터 처리 구조를 정리합니다.</p>
                  </article>
                  <article>
                    <strong>청구항 방향</strong>
                    <p>독립항과 종속항의 권리 범위를 설계합니다.</p>
                  </article>
                  <article>
                    <strong>명세서 초안</strong>
                    <p>발명의 효과, 실시예, 도면 설명 흐름을 생성합니다.</p>
                  </article>
                </div>
              </div>
            </div>
          </PremiumPreviewFrame>
        </section>
      </main>
      <Footer />
    </div>
  );
}
