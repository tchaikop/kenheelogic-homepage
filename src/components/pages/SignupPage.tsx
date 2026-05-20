import { authCopy } from '../../data/auth';
import { Footer } from '../layout/Footer';
import { Header } from '../layout/Header';

export function SignupPage() {
  return (
    <div className="page-shell premium-ip-page auth-page" id="top">
      <Header />
      <main>
        <section className="section auth-layout" aria-labelledby="signup-title">
          <div className="auth-panel auth-primary-panel">
            <a className="premium-ip-back-link" href="/">
              ← 홈으로 돌아가기
            </a>
            <p className="eyebrow">{authCopy.signup.eyebrow}</p>
            <h1 id="signup-title">{authCopy.signup.title}</h1>
            <p className="premium-ip-lead">{authCopy.signup.description}</p>

            <div className="auth-button-stack">
              <button className="auth-action-button primary" type="button" disabled>
                {authCopy.signup.freeLabel}
              </button>
              <a className="auth-action-link" href="/membership/checkout">
                {authCopy.signup.premiumLabel} →
              </a>
            </div>
            <p className="auth-note">{authCopy.signup.note}</p>
          </div>

          <aside className="auth-panel auth-side-panel" aria-label="회원 등급 구조">
            <p className="eyebrow">Member Role</p>
            <h2>회원 등급 구조</h2>
            <div className="auth-role-list">
              {authCopy.roles.map((role) => (
                <article key={role.name}>
                  <strong>{role.name}</strong>
                  <span>{role.description}</span>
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
