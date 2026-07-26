import { useState } from 'react';
import { useAuth } from '../../auth/AuthProvider';

export function LoginPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const [busy, setBusy] = useState(false);

  function start(action: () => void) {
    setBusy(true);
    action();
  }

  return (
    <main className="auth-compact-page auth-login-page">
      <a className="auth-home-link" href="/" aria-label="캔히로직 홈으로">
        <span className="auth-home-mark">KL</span>
        <span><strong>캔히로직</strong><small>KenheeLogic</small></span>
      </a>

      <section className="auth-compact-card" aria-labelledby="login-title">
        <div className="auth-card-heading">
          <span className="auth-card-kicker">MEMBER ACCESS</span>
          <h1 id="login-title">로그인</h1>
          <p>캔히로직 회원 서비스를 이용하려면 계정을 선택해 주세요.</p>
        </div>

        {!loading && user ? (
          <div className="auth-success-box">
            <span className="auth-success-dot" aria-hidden="true" />
            <strong>{user.name || user.email} 님으로 로그인되어 있습니다.</strong>
            <a className="auth-link-button" href="/">캔히로직 홈으로 이동</a>
          </div>
        ) : (
          <>
            <div className="auth-social-stack" aria-label="소셜 로그인">
              <button className="auth-social-button google" type="button" onClick={() => start(signInWithGoogle)} disabled={busy || loading}>
                <span className="auth-provider-icon google-icon" aria-hidden="true">G</span><span>Google 계정으로 로그인</span>
              </button>
              <button className="auth-social-button kakao" type="button" onClick={() => start(() => window.location.assign('/api/auth/kakao/start'))} disabled={busy || loading}>
                <span className="auth-provider-icon kakao-icon" aria-hidden="true"><span /></span><span>카카오 로그인</span>
              </button>
              <button className="auth-social-button naver" type="button" onClick={() => start(() => window.location.assign('/api/auth/naver/start'))} disabled={busy || loading}>
                <span className="auth-provider-icon naver-icon" aria-hidden="true">N</span><span>네이버 로그인</span>
              </button>
            </div>

            <div className="auth-card-footer">
              <span>처음 방문하셨나요?</span>
              <a href="/signup">회원가입</a>
            </div>
          </>
        )}
      </section>

      <p className="auth-page-note">로그인하면 캔히로직의 회원 전용 서비스 이용약관과 개인정보 처리방침에 동의하게 됩니다.</p>
    </main>
  );
}
