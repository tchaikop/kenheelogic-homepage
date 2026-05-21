import { authCopy } from '../../data/auth';
import { clearMemberSession, setMemberSession } from '../../lib/memberSession';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function LoginPage() {
  return (
    <div className="page-shell premium-ip-page auth-page" id="top">
      <Header />
      <main>
        <section className="section auth-single-layout" aria-labelledby="login-title">
          <div className="auth-panel auth-primary-panel">
            <a className="premium-ip-back-link" href="/">
              ← 홈으로 돌아가기
            </a>
            <p className="eyebrow">{authCopy.login.eyebrow}</p>
            <h1 id="login-title">{authCopy.login.title}</h1>
            <p className="premium-ip-lead">{authCopy.login.description}</p>

            <div className="auth-button-stack">
              <button className="auth-action-button primary" type="button" disabled>
                {authCopy.login.googleLabel}
              </button>
              <button className="auth-action-button" type="button" disabled>
                {authCopy.login.emailLabel}
              </button>
            </div>

            <div className="auth-demo-panel" aria-label="임시 권한 테스트">
              <strong>임시 권한 테스트</strong>
              <p>실제 인증 연결 전까지 권한별 잠금 화면을 확인하기 위한 버튼입니다.</p>
              <div className="auth-demo-actions">
                <button type="button" onClick={() => setMemberSession('free')}>무료회원으로 보기</button>
                <button type="button" onClick={() => setMemberSession('premium')}>유료회원으로 보기</button>
                <button type="button" onClick={() => setMemberSession('admin')}>관리자로 보기</button>
                <button type="button" onClick={clearMemberSession}>로그아웃 상태로 보기</button>
              </div>
            </div>

            <p className="auth-note">{authCopy.login.note}</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
