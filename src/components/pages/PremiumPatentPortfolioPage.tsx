import { patents } from '../../data/patents';
import { Header } from '../layout/Header';
import { Footer } from '../layout/Footer';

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
            이 페이지는 향후 프리미엄 지식재산 멤버십 전용으로 운영될 출원 현황 미리보기입니다.
            현재는 초기 구축 단계의 공개 시연 페이지이며, 출원 자산은 계속 추가·갱신됩니다.
          </p>
          <div className="premium-ip-metrics" aria-label="특허출원 포트폴리오 요약">
            <span><strong>{patents.length}</strong>건 출원 자산</span>
            <span>특허 자동화 · 피지컬 AI · 보안 · 분석 장치 등</span>
            <span>연계 출간물 · 홍보영상 · 라이선싱 검토</span>
          </div>
        </section>

        <section className="section premium-ip-strategy" aria-labelledby="premium-strategy-title">
          <div className="section-heading">
            <p className="eyebrow">Ongoing Strategy</p>
            <h2 id="premium-strategy-title">골목 특허를 축적하는 진행형 IP 전략</h2>
            <p>
              캔히로직은 거대 기술 담론만이 아니라 생활·산업 현장의 작은 기술 공백을 찾아 출원 자산으로 축적합니다.
              각 출원은 기술 해설, 전자책, 영상, 사업화 검토 자료로 확장되며 향후 프리미엄 회원에게 단계적으로 공개됩니다.
            </p>
          </div>
        </section>

        <section className="section" aria-labelledby="premium-list-title">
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

          <a className="premium-ip-bottom-link" href="/">
            랜딩페이지로 돌아가기 →
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
