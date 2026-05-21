import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

export function AlleyPatentStrategyPage() {
  return (
    <div className="page-shell premium-ip-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero alley-strategy-hero">
          <a className="premium-ip-back-link" href="/">
            ← 홈으로 돌아가기
          </a>
          <p className="eyebrow">Alley Patent Strategy</p>
          <h1>미래 골목특허 공략</h1>
          <p className="premium-ip-lead">
            선진국의 등록 특허와 기술 문헌을 분석해 아직 국내에서 권리화되지 않았거나, 생활·산업 현장에서 작게 비어 있는 기술 공백을 찾아 출원 후보로 구조화하는 프리미엄 전략 공간입니다.
          </p>
          <div className="premium-ip-metrics" aria-label="골목특허 전략 요약">
            <span><strong>01</strong> 해외 등록특허 분석</span>
            <span><strong>02</strong> 국내 권리화 공백 탐색</span>
            <span><strong>03</strong> AI 기반 출원 후보 구조화</span>
          </div>
        </section>

        <section className="section" aria-labelledby="alley-strategy-title">
          <PremiumPreviewFrame previewKey="alleyPatentStrategy">
            <div className="section-heading">
              <p className="eyebrow">Strategy Concept</p>
              <h2 id="alley-strategy-title">느린 특허 생태계를 역이용하는 틈새 공략</h2>
              <p>
                한국은 일부 기술 분야에서 선진국보다 특허 축적 속도가 느릴 수 있습니다. 그러나 이 차이는 약점만이 아니라 기회가 될 수 있습니다. 이미 공개된 해외 특허와 시장 변화를 AI로 분석하면, 국내에서 아직 충분히 권리화되지 않은 응용 영역과 세부 구현 방식을 찾아낼 수 있습니다.
              </p>
              <p>
                캔히로직은 이런 작은 공백을 “골목특허”로 보고, 특허망 분석·명세서 자동화·콘텐츠화를 결합해 지속적으로 출원 자산을 축적하는 방향을 지향합니다.
              </p>
            </div>

            <div className="alley-step-grid">
              <article className="premium-patent-card">
                <div className="premium-patent-topline"><span>STEP 01</span><strong>분석</strong></div>
                <h3>선진국 등록특허와 기술 흐름 분석</h3>
                <p>공개 특허와 기술 문헌을 바탕으로 기술 지형과 반복되는 문제 구조를 파악합니다.</p>
              </article>
              <article className="premium-patent-card">
                <div className="premium-patent-topline"><span>STEP 02</span><strong>탐색</strong></div>
                <h3>국내 권리화 공백과 생활형 응용영역 탐색</h3>
                <p>이미 알려진 기술이라도 국내 시장, 사용자 환경, 장치 구조에서 비어 있는 구현 영역을 찾습니다.</p>
              </article>
              <article className="premium-patent-card">
                <div className="premium-patent-topline"><span>STEP 03</span><strong>출원</strong></div>
                <h3>출원 후보와 명세서 초안으로 구조화</h3>
                <p>AI 기반 정리와 사람의 판단을 결합해 청구항 방향, 명세서 초안, 콘텐츠화 가능성을 검토합니다.</p>
              </article>
            </div>
          </PremiumPreviewFrame>
        </section>
      </main>
      <Footer />
    </div>
  );
}
