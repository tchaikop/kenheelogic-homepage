import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function AdminPage() {
  return (
    <div className="page-shell premium-ip-page admin-page" id="top">
      <Header />
      <main>
        <section className="section premium-ip-hero">
          <a className="premium-ip-back-link" href="/">
            ← 홈으로 돌아가기
          </a>
          <p className="eyebrow">Admin Console</p>
          <h1>캔히로직 관리자 화면</h1>
          <p className="premium-ip-lead">
            이 화면은 향후 출간 도서, 오디오 브리핑, 회원 권한, 게시판 답변, 연락처 설정을 관리하는 내부 운영 화면으로 확장됩니다.
          </p>
        </section>

        <section className="section" aria-labelledby="admin-roadmap-title">
          <div className="section-heading">
            <p className="eyebrow">Admin Roadmap</p>
            <h2 id="admin-roadmap-title">관리자 기능 예정 항목</h2>
            <p>현재는 권한 잠금 구조를 검증하기 위한 관리자 전용 페이지입니다.</p>
          </div>
          <div className="alley-step-grid">
            <article className="premium-patent-card">
              <div className="premium-patent-topline"><span>01</span><strong>콘텐츠</strong></div>
              <h3>출간 도서와 오디오 브리핑 관리</h3>
              <p>최신 출간 도서, 추천 도서, 오디오 샘플, 프리미엄 콘텐츠를 등록·수정하는 기능으로 확장합니다.</p>
            </article>
            <article className="premium-patent-card">
              <div className="premium-patent-topline"><span>02</span><strong>회원</strong></div>
              <h3>무료회원·유료회원 권한 관리</h3>
              <p>회원 등급, 구독 상태, 프리미엄 접근 권한을 확인하고 운영하는 기능으로 확장합니다.</p>
            </article>
            <article className="premium-patent-card">
              <div className="premium-patent-topline"><span>03</span><strong>운영</strong></div>
              <h3>게시판 답변과 회사 설정 관리</h3>
              <p>회원 문의 답변, 공지, 회사 연락처, 관리자 계정 설정을 한 곳에서 관리하는 구조로 확장합니다.</p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
