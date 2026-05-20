import { authCopy } from '../../data/auth';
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
            <p className="auth-note">{authCopy.login.note}</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
