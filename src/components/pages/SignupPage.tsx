import { authCopy } from '../../data/auth';
import { setMemberSession } from '../../lib/memberSession';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function SignupPage() {
  return (
    <div className="page-shell premium-ip-page auth-page" id="top">
      <Header />
      <main>
        <section className="section auth-single-layout" aria-labelledby="signup-title">
          <div className="auth-panel auth-primary-panel">
            <a className="premium-ip-back-link" href="/">
              ← 홈으로 돌아가기
            </a>
            <p className="eyebrow">{authCopy.signup.eyebrow}</p>
            <h1 id="signup-title">{authCopy.signup.title}</h1>
            <p className="premium-ip-lead">{authCopy.signup.description}</p>

            <div className="auth-button-stack">
              <button className="auth-action-button primary" type="button" disabled>
                {authCopy.signup.googleLabel}
              </button>
              <button className="auth-action-button" type="button" disabled>
                {authCopy.signup.emailLabel}
              </button>
              <button className="auth-action-button demo-active" type="button" onClick={() => setMemberSession('free')}>
                임시 무료회원으로 가입하기
              </button>
              <a className="auth-action-link secondary" href="/login">
                {authCopy.signup.loginLabel} →
              </a>
            </div>
            <p className="auth-note">{authCopy.signup.note}</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
