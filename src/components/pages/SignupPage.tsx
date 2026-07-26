import { useState } from 'react';
import { useAuth } from '../../auth/AuthProvider';

export function SignupPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const [busy, setBusy] = useState(false);

  function start(action: () => void) {
    setBusy(true);
    action();
  }

  return (
    <main className="auth-compact-page auth-signup-page">
      <a className="auth-home-link" href="/" aria-label="캔히로직 홈으로">
        <span className="auth-home-mark">KL</span>
        <span><strong>캔히로직</strong><small>KenheeLogic</small></span>
      </a>

      <section className="auth-compact-card" aria-labelledby="signup-title">
        <div className="auth-card-heading">
          <span className="auth-card-kicker">JOIN KENHEELOGIC</span>
          <h1 id="signup-title">회원가입</h1>
          <p>별도 비밀번호 없이 자주 사용하는 계정으로 간편하게 시작하세요.</p>
        </div>

        {!loading && user ? (
          <div className="auth-success-box">
            <span className="auth-success-dot" aria-hidden="true" />
            <strong>{user.name || user.email} 님의 회원 계정이 연결되어 있습니다.</strong>
            <a className="auth-link-button" href="/">캔히로직 홈으로 이동</a>
          </div>
        ) : (
          <>
            <div className="auth-social-stack" aria-label="소셜 회원가입">
              <button className="auth-social-button google" type="button" onClick={() => start(signInWithGoogle)} disabled={busy || loading}>
                <span className="auth-provider-icon google-icon" aria-hidden="true">G</span><span>Google 계정으로 가입</span>
              </button>
              <button className="auth-social-button kakao" type="button" onClick={() => start(() => window.location.assign('/api/auth/kakao/start'))} disabled={busy || loading}>
                <span className="auth-provider-icon kakao-icon" aria-hidden="true"><span /></span><span>카카오로 가입</span>
              </button>
              <button className="auth-social-button naver" type="button" onClick={() => start(() => window.location.assign('/api/auth/naver/start'))} disabled={busy || loading}>
                <span className="auth-provider-icon naver-icon" aria-hidden="true">N</span><span>네이버로 가입</span>
              </button>
            </div>

            <p className="auth-consent-copy">계정을 선택하면 회원가입 및 개인정보 처리 안내에 동의하고 가입이 진행됩니다.</p>
            <div className="auth-card-footer">
              <span>이미 회원이신가요?</span>
              <a href="/login">로그인</a>
            </div>
          </>
        )}
      </section>

      <p className="auth-page-note">가입한 회원은 일반회원으로 시작하며, 프리미엄 권한은 관리자의 확인 후 별도로 부여됩니다.</p>
    </main>
  );
}
