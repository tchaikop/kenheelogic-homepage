import { useState, type FormEvent } from "react";
import { getAuthErrorMessage, useAuth } from "../../auth/AuthProvider";

export function ResetPasswordPage() {
  const { sendPasswordRecovery, setNewPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPasswordValue] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [codeSent, setCodeSent] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [busy, setBusy] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  async function handleSendCode() {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("가입하신 이메일 주소를 정확히 입력해 주세요.");
      return;
    }

    setError("");
    setInfo("");
    setSendingCode(true);

    try {
      await sendPasswordRecovery(trimmedEmail);
      setCodeSent(true);
      setInfo("입력하신 이메일로 6자리 인증번호를 발송했습니다.");
    } catch (err) {
      setError(
        getAuthErrorMessage(
          err,
          "인증번호 발송에 실패했습니다. 가입된 이메일인지 확인해 주세요.",
        ),
      );
    } finally {
      setSendingCode(false);
    }
  }

  async function handleResetSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      setError("이메일 주소를 입력해 주세요.");
      return;
    }
    if (!code.trim()) {
      setError("이메일로 받은 6자리 인증번호를 입력해 주세요.");
      return;
    }
    if (newPassword.length < 8) {
      setError("새 비밀번호는 8자 이상으로 입력해 주세요.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("새 비밀번호 확인이 일치하지 않습니다.");
      return;
    }

    setError("");
    setInfo("");
    setBusy(true);

    try {
      await setNewPassword(newPassword, { email, code });
      setCompleted(true);
    } catch (err) {
      setError(
        getAuthErrorMessage(
          err,
          "비밀번호 변경에 실패했습니다. 인증번호를 다시 확인해 주세요.",
        ),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-compact-page auth-reset-page">
      <a className="auth-home-link" href="/" aria-label="캔히로직 홈으로">
        <span className="auth-home-mark">KL</span>
        <span>
          <strong>캔히로직</strong>
          <small>KenheeLogic</small>
        </span>
      </a>

      <section className="auth-compact-card" aria-labelledby="reset-title">
        <div className="auth-card-heading">
          <span className="auth-card-kicker">ACCOUNT RECOVERY</span>
          <h1 id="reset-title">비밀번호 재설정</h1>
          <p>가입된 이메일 인증 후 새로운 비밀번호를 설정할 수 있습니다.</p>
        </div>

        {completed ? (
          <div className="auth-success-box">
            <span className="auth-success-dot" aria-hidden="true" />
            <strong>비밀번호가 성공적으로 변경되었습니다.</strong>
            <a className="auth-link-button" href="/login">
              새 비밀번호로 로그인하기
            </a>
          </div>
        ) : (
          <form
            className="auth-local-form"
            onSubmit={handleResetSubmit}
            noValidate
          >
            <div className="auth-field-group">
              <label className="auth-field-label" htmlFor="reset-email">
                가입 이메일
              </label>
              <div className="auth-code-row">
                <input
                  id="reset-email"
                  className="auth-text-input"
                  type="email"
                  autoComplete="email"
                  placeholder="이메일 주소를 입력하세요"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={busy || sendingCode}
                />
                <button
                  className="auth-secondary-button"
                  type="button"
                  onClick={handleSendCode}
                  disabled={busy || sendingCode || !email.trim()}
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
              <>
                <div className="auth-field-group">
                  <label className="auth-field-label" htmlFor="reset-code">
                    인증번호
                  </label>
                  <input
                    id="reset-code"
                    className="auth-text-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="이메일로 받은 6자리 숫자"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    disabled={busy}
                  />
                </div>

                <div className="auth-field-group">
                  <label
                    className="auth-field-label"
                    htmlFor="reset-new-password"
                  >
                    새 비밀번호
                  </label>
                  <input
                    id="reset-new-password"
                    className="auth-text-input"
                    type="password"
                    autoComplete="new-password"
                    placeholder="8자 이상 새 비밀번호"
                    value={newPassword}
                    onChange={(e) => setNewPasswordValue(e.target.value)}
                    disabled={busy}
                  />
                </div>

                <div className="auth-field-group">
                  <label
                    className="auth-field-label"
                    htmlFor="reset-confirm-password"
                  >
                    새 비밀번호 확인
                  </label>
                  <input
                    id="reset-confirm-password"
                    className="auth-text-input"
                    type="password"
                    autoComplete="new-password"
                    placeholder="새 비밀번호 다시 입력"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    disabled={busy}
                  />
                </div>
              </>
            )}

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

            {codeSent && (
              <button
                className="auth-primary-submit"
                type="submit"
                disabled={busy}
              >
                {busy ? "비밀번호 변경 중..." : "비밀번호 변경 완료"}
              </button>
            )}

            <div className="auth-card-footer">
              <a href="/login">로그인으로 돌아가기</a>
              <span> · </span>
              <a href="/signup">회원가입</a>
            </div>
          </form>
        )}
      </section>

      <p className="auth-page-note">
        인증 메일이 보이지 않으면 스팸함 또는 프로모션함을 확인해 주세요.
      </p>
    </main>
  );
}
