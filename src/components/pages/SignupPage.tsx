import { useState, type FormEvent } from "react";
import { getAuthErrorMessage, useAuth } from "../../auth/AuthProvider";

export function SignupPage() {
  const {
    user,
    loading,
    signUpWithEmail,
    signInWithGoogle,
    signInWithKakao,
    signInWithNaver,
  } = useAuth();
  const [username, setUsername] = useState("");
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [codeSent, setCodeSent] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  function startSocialSignup(action: () => void) {
    setError("");
    setBusy(true);
    action();
  }

  async function handleSendCode() {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("올바른 이메일 주소를 입력해 주세요.");
      return;
    }

    setError("");
    setInfo("");
    setSendingCode(true);

    try {
      const response = await fetch("/api/auth/send-code", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email: trimmedEmail, type: "SIGNUP" }),
      });
      const data = (await response.json().catch(() => ({}))) as Record<
        string,
        unknown
      >;
      if (!response.ok) {
        setError(String(data.message ?? "인증번호 발송에 실패했습니다."));
        return;
      }
      setCodeSent(true);
      setInfo("입력하신 이메일로 6자리 인증번호를 발송했습니다.");
    } catch {
      setError("서버와 통신할 수 없습니다. 백엔드 실행 상태를 확인해 주세요.");
    } finally {
      setSendingCode(false);
    }
  }

  async function handleSignup(e: FormEvent) {
    e.preventDefault();
    if (
      !username.trim() ||
      !nickname.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      setError("모든 필수 항목을 입력해 주세요.");
      return;
    }
    if (password.length < 8) {
      setError("비밀번호는 8자 이상으로 설정해 주세요.");
      return;
    }
    if (password !== confirmPassword) {
      setError("비밀번호 확인이 일치하지 않습니다.");
      return;
    }
    if (!code.trim()) {
      setError("이메일로 받은 6자리 인증번호를 입력해 주세요.");
      return;
    }

    setError("");
    setInfo("");
    setBusy(true);

    try {
      await signUpWithEmail(nickname, email, password, { username, code });
      window.location.assign("/login");
    } catch (err) {
      setError(
        getAuthErrorMessage(err, "회원가입 처리 중 오류가 발생했습니다."),
      );
      setBusy(false);
    }
  }

  return (
    <main className="auth-compact-page auth-signup-page">
      <a className="auth-home-link" href="/" aria-label="캔히로직 홈으로">
        <span className="auth-home-mark">KL</span>
        <span>
          <strong>캔히로직</strong>
          <small>KenheeLogic</small>
        </span>
      </a>

      <section className="auth-compact-card" aria-labelledby="signup-title">
        <div className="auth-card-heading">
          <span className="auth-card-kicker">CREATE ACCOUNT</span>
          <h1 id="signup-title">회원가입</h1>
          <p>SNS 간편 가입 또는 이메일 인증으로 캔히로직 회원이 되세요.</p>
        </div>

        {!loading && user ? (
          <div className="auth-success-box">
            <span className="auth-success-dot" aria-hidden="true" />
            <strong>
              {user.name || user.email} 님으로 이미 로그인되어 있습니다.
            </strong>
            <a className="auth-link-button" href="/">
              캔히로직 홈으로 이동
            </a>
          </div>
        ) : (
          <>
            <div className="auth-social-stack" aria-label="SNS 간편 가입">
              <button
                className="auth-social-button google"
                type="button"
                onClick={() => startSocialSignup(signInWithGoogle)}
                disabled={busy || loading}
              >
                <span
                  className="auth-provider-icon google-icon"
                  aria-hidden="true"
                >
                  G
                </span>
                <span>Google 계정으로 간편 가입</span>
              </button>
              <button
                className="auth-social-button naver"
                type="button"
                onClick={() => startSocialSignup(signInWithNaver)}
                disabled={busy || loading}
              >
                <span
                  className="auth-provider-icon naver-icon"
                  aria-hidden="true"
                >
                  N
                </span>
                <span>네이버 계정으로 간편 가입</span>
              </button>
              <button
                className="auth-social-button kakao"
                type="button"
                onClick={() => startSocialSignup(signInWithKakao)}
                disabled={busy || loading}
              >
                <span
                  className="auth-provider-icon kakao-icon"
                  aria-hidden="true"
                >
                  <span />
                </span>
                <span>카카오 계정으로 간편 가입</span>
              </button>
            </div>

            <div className="auth-divider" role="separator">
              <span>또는 이메일 인증으로 일반 가입</span>
            </div>

            <form
              className="auth-local-form"
              onSubmit={handleSignup}
              noValidate
            >
              <div className="auth-field-group">
                <input
                  className="auth-text-input"
                  type="text"
                  autoComplete="username"
                  placeholder="아이디 (영문, 숫자)"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={busy || loading}
                />
              </div>

              <div className="auth-field-group">
                <input
                  className="auth-text-input"
                  type="text"
                  autoComplete="nickname"
                  placeholder="이름 또는 닉네임"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  disabled={busy || loading}
                />
              </div>

              <div className="auth-field-group">
                <div className="auth-code-row">
                  <input
                    className="auth-text-input"
                    type="email"
                    autoComplete="email"
                    placeholder="이메일 주소"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={busy || loading || sendingCode}
                  />
                  <button
                    className="auth-secondary-button"
                    type="button"
                    onClick={handleSendCode}
                    disabled={busy || loading || sendingCode || !email.trim()}
                  >
                    {sendingCode
                      ? "발송 중..."
                      : codeSent
                        ? "재발송"
                        : "인증번호 발송"}
                  </button>
                </div>
              </div>

              {codeSent && (
                <div className="auth-field-group">
                  <input
                    className="auth-text-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="이메일로 받은 6자리 인증번호"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    disabled={busy || loading}
                  />
                </div>
              )}

              <div className="auth-field-group">
                <input
                  className="auth-text-input"
                  type="password"
                  autoComplete="new-password"
                  placeholder="비밀번호 (8자 이상)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={busy || loading}
                />
              </div>

              <div className="auth-field-group">
                <input
                  className="auth-text-input"
                  type="password"
                  autoComplete="new-password"
                  placeholder="비밀번호 확인"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={busy || loading}
                />
              </div>

              {info && (
                <p className="auth-info-banner" role="status">
                  {info}
                </p>
              )}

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
                {busy ? "가입 처리 중..." : "회원가입 완료"}
              </button>
            </form>

            <div className="auth-card-footer">
              <span>이미 계정이 있으신가요?</span>
              <a href="/login">로그인</a>
            </div>
          </>
        )}
      </section>

      <p className="auth-page-note">
        가입 시 캔히로직 회원 전용 서비스 이용약관 및 개인정보 처리방침에
        동의하게 됩니다.
      </p>
    </main>
  );
}
