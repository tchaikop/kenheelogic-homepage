import { patents } from '../../data/patents';
import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';
import { PremiumPreviewFrame } from '../premium/PremiumPreviewFrame';

export function PremiumPatentPortfolioPage() {
  return (
    <div className="page-shell premium-ip-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero">
          <a className="premium-ip-back-link" href="/">
            ← 랜딩페이지로 돌아가기
          </a>
          <p className="eyebrow">Premium IP Portfolio Preview</p>
          <h1>캔히로직 보유 특허출원 포트폴리오</h1>
          <p className="premium-ip-lead">
            캔히로직이 축적하는 보유출원내역을 프리미엄 회원 전용 자산으로 정리하는 공간입니다.
            현재는 구조와 윤곽만 확인할 수 있는 시연 화면입니다.
          </p>
          <div className="premium-ip-metrics" aria-label="특허출원 포트폴리오 요약">
            <span><strong>{patents.length}</strong>건 출원 자산</span>
            <span>특허 자동화 · 피지컬 AI · 보안 · 분석 장치 등</span>
            <span>연계 출간물 · 홍보영상 · 라이선싱 검토</span>
          </div>
        </section>

        <section className="section" aria-labelledby="premium-list-title">
          <PremiumPreviewFrame previewKey="patentPortfolio">
            <div className="section-heading">
              <p className="eyebrow">Current Applications</p>
              <h2 id="premium-list-title">현재 정리된 특허출원 내역</h2>
              <p>
                아래 내역은 초기 포트폴리오 기준이며, 신규 출원과 연계 콘텐츠가 추가될 때마다 계속 갱신됩니다.
              </p>
            </div>

            <div className="premium-patent-grid">
              {patents.map((patent, index) => (
                <article className="premium-patent-card" key={patent.id}>
                  <div className="premium-patent-topline">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{patent.category}</strong>
                  </div>
                  <h3>{patent.title}</h3>
                  <p className="premium-patent-info">{patent.applicationInfo}</p>
                  <p>{patent.summary}</p>
                </article>
              ))}
            </div>
          </PremiumPreviewFrame>
        </section>
      </main>
      <Footer />
    </div>
  );
}
