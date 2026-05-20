import { adminAccounts } from '../../data/admin';
import { authCopy } from '../../data/auth';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function LoginPage() {
  return (
    <div className="page-shell premium-ip-page auth-page" id="top">
      <Header />
      <main>
        <section className="section auth-layout" aria-labelledby="login-title">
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
            <p className="auth-note">{authCopy.login.note}</p>
          </div>

          <aside className="auth-panel auth-side-panel" aria-label="관리자 계정 구조">
            <p className="eyebrow">Admin Preview</p>
            <h2>관리자 권한 구조</h2>
            <p>정식 인증 연동 후 아래 계정은 로그인 이메일 기준으로 관리자 권한을 부여합니다.</p>
            <div className="admin-account-list">
              {adminAccounts.map((account) => (
                <article key={account.email}>
                  <strong>{account.label}</strong>
                  <span>{account.role}</span>
                  <small>{account.email}</small>
                </article>
              ))}
            </div>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  );
}
