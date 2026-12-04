import { useState, type FormEvent } from "react";
import { getAuthErrorMessage, useAuth } from "../../auth/AuthProvider";

export function LoginPage() {
  const {
    user,
    loading,
    signInWithEmail,
    signInWithGoogle,
    signInWithKakao,
    signInWithNaver,
  } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function startSocialLogin(action: () => void) {
    setError("");
    setBusy(true);
    action();
  }

  async function handleLocalLogin(e: FormEvent) {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError("아이디와 비밀번호를 모두 입력해 주세요.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await signInWithEmail(username, password);
      window.location.assign("/");
    } catch (err) {
      setError(
        getAuthErrorMessage(err, "아이디 또는 비밀번호가 일치하지 않습니다."),
      );
      setBusy(false);
    }
  }

  return (
    <main className="auth-compact-page auth-login-page">
      <a className="auth-home-link" href="/" aria-label="캔히로직 홈으로">
        <span className="auth-home-mark">KL</span>
        <span>
          <strong>캔히로직</strong>
          <small>KenheeLogic</small>
        </span>
      </a>

      <section className="auth-compact-card" aria-labelledby="login-title">
        <div className="auth-card-heading">
          <span className="auth-card-kicker">MEMBER ACCESS</span>
          <h1 id="login-title">로그인</h1>
          <p>SNS 간편 인증 또는 일반 계정으로 한 번에 로그인하세요.</p>
        </div>

        {!loading && user ? (
          <div className="auth-success-box">
            <span className="auth-success-dot" aria-hidden="true" />
            <strong>
              {user.name || user.email} 님으로 로그인되어 있습니다.
            </strong>
            <a className="auth-link-button" href="/">
              캔히로직 홈으로 이동
            </a>
          </div>
        ) : (
          <>
            <div className="auth-social-stack" aria-label="SNS 통합 로그인">
              <button
                className="auth-social-button google"
                type="button"
                onClick={() => startSocialLogin(signInWithGoogle)}
                disabled={busy || loading}
              >
                <span
                  className="auth-provider-icon google-icon"
                  aria-hidden="true"
                >
                  G
                </span>
                <span>Google 계정으로 로그인</span>
              </button>
              <button
                className="auth-social-button naver"
                type="button"
                onClick={() => startSocialLogin(signInWithNaver)}
                disabled={busy || loading}
              >
                <span
                  className="auth-provider-icon naver-icon"
                  aria-hidden="true"
                >
                  N
                </span>
                <span>네이버 계정으로 로그인</span>
              </button>
              <button
                className="auth-social-button kakao"
                type="button"
                onClick={() => startSocialLogin(signInWithKakao)}
                disabled={busy || loading}
              >
                <span
                  className="auth-provider-icon kakao-icon"
                  aria-hidden="true"
                >
                  <span />
                </span>
                <span>카카오 계정으로 로그인</span>
              </button>
            </div>

            <div className="auth-divider" role="separator">
              <span>또는 일반 아이디로 로그인</span>
            </div>

            <form
              className="auth-local-form"
              onSubmit={handleLocalLogin}
              noValidate
            >
              <div className="auth-field-group">
                <input
                  id="login-username"
                  className="auth-text-input"
                  type="text"
                  autoComplete="username"
                  placeholder="아이디"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={busy || loading}
                />
              </div>

              <div className="auth-field-group">
                <input
                  id="login-password"
                  className="auth-text-input"
                  type="password"
                  autoComplete="current-password"
                  placeholder="비밀번호"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={busy || loading}
                />
              </div>

              {error && (
                <p className="auth-error-banner" role="alert">
                  {error}
                </p>
              )}

              <button
                className="auth-primary-submit"
                type="submit"
                disabled={busy || loading}
              >
                {busy ? "로그인 확인 중..." : "일반 로그인"}
              </button>
            </form>

            <div className="auth-card-footer">
              <a href="/signup">회원가입</a>
              <span> · </span>
              <a href="/reset-password">비밀번호 찾기</a>
            </div>
          </>
        )}
      </section>

      <p className="auth-page-note">
        로그인 시 캔히로직 회원 전용 서비스 이용약관 및 개인정보 처리방침에
        동의하게 됩니다.
      </p>
    </main>
  );
}
